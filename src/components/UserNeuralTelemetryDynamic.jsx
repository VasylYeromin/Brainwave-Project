
import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import {
    FiActivity,
    FiAlertCircle,
    FiCheckCircle,
    FiChevronRight,
    FiClock,
    FiCpu,
    FiDatabase,
    FiDownload,
    FiEye,
    FiGlobe,
    FiLayers,
    FiLogIn,
    FiMonitor,
    FiMousePointer,
    FiPause,
    FiPlay,
    FiRefreshCw,
    FiSearch,
    FiShield,
    FiTarget,
    FiWifi,
    FiWifiOff,
    FiZap
} from "react-icons/fi";

const API_URL = "http://localhost:3000/api/telemetry";
const MAX_EVENTS = 150;
const REFRESH_INTERVAL = 15000;

const EVENT_TYPES = [
    "session_start",
    "page_view",
    "click",
    "visibility_change",
    "heartbeat",
    "online",
    "offline"
];

const EVENT_CONFIG = {
    session_start: {
        label: "Session started",
        color: "#4ade80",
        icon: FiLogIn
    },
    page_view: {
        label: "Page visited",
        color: "#22d3ee",
        icon: FiEye
    },
    click: {
        label: "Interface interaction",
        color: "#a78bfa",
        icon: FiMousePointer
    },
    visibility_change: {
        label: "Visibility changed",
        color: "#60a5fa",
        icon: FiMonitor
    },
    heartbeat: {
        label: "Session heartbeat",
        color: "#818cf8",
        icon: FiActivity
    },
    online: {
        label: "Connection restored",
        color: "#4ade80",
        icon: FiWifi
    },
    offline: {
        label: "Connection lost",
        color: "#f87171",
        icon: FiWifiOff
    }
};

const createId = () => {
    return window.crypto?.randomUUID?.() || `session-${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

const getSessionId = () => {
    let id = sessionStorage.getItem("brainwave_telemetry_session");

    if (!id) {
        id = createId();
        sessionStorage.setItem("brainwave_telemetry_session", id);
    }

    return id;
};

const getDeviceType = () => {
    if (window.innerWidth < 768) return "Mobile";
    if (window.innerWidth < 1024) return "Tablet";
    return "Desktop";
};

const formatTime = (value) => {
    if (!value) return "--:--";

    return new Date(value).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });
};

const formatDate = (value) => {
    if (!value) return "Unknown";

    return new Date(value).toLocaleDateString([], {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

const formatDuration = (seconds = 0) => {
    const safe = Math.max(0, Number(seconds) || 0);

    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    const remaining = safe % 60;

    return [
        String(hours).padStart(2, "0"),
        String(minutes).padStart(2, "0"),
        String(remaining).padStart(2, "0")
    ].join(":");
};

const createCsvValue = (value) => {
    return `"${String(value ?? "").replace(/"/g, '""')}"`;
};

const normalizeUser = (user, index) => {
    const sessionId = user.sessionId || user._id || user.id || `unknown-session-${index}`;

    const userId = user.userId || user.user?._id || user.user?.id || sessionId;

    return {
        id: String(userId),
        sessionId: String(sessionId),

        name: user.displayName || user.name || user.username || user.user?.name || user.user?.username || `User ${index + 1}`,

        email: user.email || user.user?.email || "",

        role: user.role || user.user?.role || "User",

        status: user.status || (user.online === false ? "Inactive" : "Active"),

        device: user.deviceType || user.device || user.metadata?.deviceType || "Unknown",

        lastActive: user.lastActive || user.lastActivity || user.updatedAt || user.timestamp || null,

        startedAt: user.startedAt || user.createdAt || null,

        durationSeconds: Number(user.durationSeconds || user.sessionDuration || 0),

        eventCount: Number(user.eventCount || user.totalEvents || 0),

        clicks: Number(user.clicks || user.clickCount || 0),

        pageViews: Number(user.pageViews || user.pageViewCount || 0),

        online: user.online !== false && user.status !== "Inactive" && user.status !== "Offline"
    };
};

const SectionHeading = ({ eyebrow, title, children }) => (
    <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-500">
                {eyebrow}
            </p>

            <h2 className="mt-1 text-base font-semibold text-white">
                {title}
            </h2>
        </div>

        {children}
    </div>
);

const MetricCard = ({title, value, description, icon: Icon, accent = "cyan"}) => {
    const styles = {
        cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400",
        purple: "border-purple-500/20 bg-purple-500/10 text-purple-400",
        green: "border-green-500/20 bg-green-500/10 text-green-400",
        orange: "border-orange-500/20 bg-orange-500/10 text-orange-400"
    };

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080c15] p-5 transition hover:border-cyan-500/30">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                        {title}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-white">
                        {value}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                        {description}
                    </p>
                </div>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles[accent]}`}>
                    <Icon size={21} />
                </div>
            </div>
        </div>
    );
};

const StatusBadge = ({ online }) => (
    <span className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold uppercase ${online ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300" : "border-amber-500/20 bg-amber-500/10 text-amber-300"
    }`}>
        <span className={`h-1.5 w-1.5 rounded-full ${online ? "bg-emerald-400" : "bg-amber-400"}`} />

        {online ? "Online" : "Offline"}
    </span>
);

const UserOrb = ({user, size = 120, selected = false, onClick}) => {
    const color = user.online ? "#22d3ee" : "#8b5cf6";

    return (
        <button
            type="button"
            onClick={onClick}
            title={`${user.name} - ${user.online ? "Online" : "Offline"}`}
            className="group relative flex shrink-0 items-center justify-center rounded-full outline-none focus:ring-2 focus:ring-cyan-400"
            style={{
                width: size,
                height: size,
                perspective: "600px"
            }}
        >
            <div
                className="absolute inset-0 rounded-full border transition-all duration-300 group-hover:scale-110"
                style={{
                    borderColor: `${color}55`,
                    boxShadow: selected ? `0 0 28px ${color}55, inset 0 0 25px ${color}20` : `0 0 18px ${color}20`,
                    transform: "rotateX(65deg) rotateY(-15deg)"
                }}
            />

            <div
                className="absolute rounded-full border"
                style={{
                    width: "78%",
                    height: "78%",
                    borderColor: `${color}45`,
                    transform: "rotateY(65deg) rotateX(20deg)"
                }}
            />

            <div
                className="absolute rounded-full border"
                style={{
                    width: "65%",
                    height: "65%",
                    borderColor: "rgba(167,139,250,0.35)",
                    transform: "rotateX(35deg) rotateY(55deg)"
                }}
            />

            <div
                className="relative flex items-center justify-center rounded-full border"
                style={{
                    width: "48%",
                    height: "48%",
                    borderColor: `${color}90`,
                    background: `radial-gradient(circle at 35% 30%, ${color}90, #111827 72%)`,
                    boxShadow: `0 0 24px ${color}70`,
                    transform: "translateZ(15px)"
                }}
            >
                <FiCpu
                    size={size * 0.2}
                    className="text-white"
                />
            </div>

            <span
                className="absolute h-2.5 w-2.5 rounded-full"
                style={{
                    top: "8%",
                    right: "17%",
                    backgroundColor: color,
                    boxShadow: `0 0 12px ${color}`
                }}
            />

            <span
                className="absolute h-1.5 w-1.5 rounded-full bg-purple-400"
                style={{
                    bottom: "17%",
                    left: "12%",
                    boxShadow: "0 0 10px #a78bfa"
                }}
            />
        </button>
    );
};

const UserNetwork3D = ({users, selectedUser, onSelectUser, rotation, onRotate}) => {
    const positions = useMemo(() => {
        const total = Math.max(users.length, 1);
        const radius = 175;
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        return users.map((user, index) => {
            const yRatio = 1 - (index / total) * 2;
            const ringRadius = Math.sqrt(1 - yRatio * yRatio);
            const angle = goldenAngle * index;

            return {
                user,
                x: Math.cos(angle) * ringRadius * radius,
                y: yRatio * radius,
                z: Math.sin(angle) * ringRadius * radius
            };
        });
    }, [users]);

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080c15]">
            <div className="border-b border-slate-800 p-5">
                <SectionHeading
                    eyebrow="Spatial analytics"
                    title="3D User Network"
                >
                    <span className="flex items-center gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-[10px] font-semibold text-cyan-300">
                        <FiLayers size={14} />
                        {users.length} USERS
                    </span>
                </SectionHeading>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px]">
                <div className="relative min-h-[500px] overflow-hidden bg-[#050914]">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_55%)]" />

                    <div
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: "linear-gradient(rgba(100,116,139,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.15) 1px, transparent 1px)",
                            backgroundSize: "35px 35px"
                        }}
                    />

                    <div className="absolute left-4 top-4 z-10">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-cyan-400">
                            BRAINWAVE / USER NETWORK
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                            Each node represents one user session
                        </p>
                    </div>

                    <div className="absolute right-4 top-4 z-10 text-right font-mono text-[10px] text-slate-500">
                        <p>X: {Math.round(rotation.x)}°</p>
                        <p>Y: {Math.round(rotation.y)}°</p>
                    </div>

                    <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ perspective: "1000px" }}
                    >
                        <div
                            className="relative h-[390px] w-[390px] transition-transform duration-500"
                            style={{
                                transformStyle: "preserve-3d",
                                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                            }}
                        >
                            <div
                                className="absolute left-1/2 top-1/2 h-[360px] w-[360px] rounded-full border border-cyan-400/20"
                                style={{
                                    transform: "translate(-50%, -50%) rotateX(70deg)"
                                }}
                            />

                            <div
                                className="absolute left-1/2 top-1/2 h-[320px] w-[320px] rounded-full border border-purple-400/20"
                                style={{
                                    transform: "translate(-50%, -50%) rotateY(70deg)"
                                }}
                            />

                            <div
                                className="absolute left-1/2 top-1/2 h-[220px] w-[220px] rounded-full border border-blue-400/20"
                                style={{
                                    transform: "translate(-50%, -50%) rotateX(35deg) rotateY(45deg)"
                                }}
                            />

                            <div
                                className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-cyan-300/40"
                                style={{
                                    background: "radial-gradient(circle at 35% 30%, rgba(34,211,238,0.3), rgba(79,70,229,0.16) 50%, #020617 80%)",
                                    boxShadow: "0 0 55px rgba(34,211,238,0.2)"
                                }}
                            >
                                <FiCpu size={27} className="text-cyan-300" />

                                <span className="mt-2 text-[9px] font-bold tracking-widest text-white">
                                    BRAINWAVE
                                </span>

                                <span className="mt-1 text-[8px] text-cyan-400">
                                    {users.length} NODES
                                </span>
                            </div>

                            {positions.map((item) => {
                                const isSelected = selectedUser?.id === item.user.id;

                                const color = item.user.online ? "#22d3ee" : "#a78bfa";

                                return (
                                    <button
                                        key={item.user.id}
                                        type="button"
                                        onClick={() => onSelectUser(item.user)}
                                        title={item.user.name}
                                        className="absolute left-1/2 top-1/2 rounded-full transition-all duration-300 focus:outline-none"
                                        style={{
                                            width: isSelected ? 22 : 15,
                                            height: isSelected ? 22 : 15,
                                            backgroundColor: color,
                                            transform: `translate3d(${item.x}px, ${item.y}px, ${item.z}px) translate(-50%, -50%)`,
                                            boxShadow: isSelected ? `0 0 25px ${color}, 0 0 45px ${color}` : `0 0 13px ${color}`,
                                            border: isSelected ? "2px solid white" : "1px solid rgba(255,255,255,0.5)",
                                            zIndex: Math.round(item.z + 200)
                                        }}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-1">
                        {[
                            ["−Y", "left"],
                            ["+Y", "right"],
                            ["−X", "up"],
                            ["+X", "down"],
                            ["RESET", "reset"]
                        ].map(([label, action]) => (
                            <button
                                key={action}
                                type="button"
                                onClick={() => onRotate(action)}
                                className="rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-2 text-[10px] text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className="absolute bottom-5 right-4 hidden text-right sm:block">
                        <p className="text-[9px] uppercase tracking-widest text-slate-600">
                            Render mode
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-cyan-400">
                            CSS 3D / USER NODES
                        </p>
                    </div>
                </div>

                <aside className="border-t border-slate-800 bg-[#080c15] p-5 xl:border-l xl:border-t-0">
                    <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            Selected user
                        </p>

                        <FiTarget className="text-cyan-400" />
                    </div>

                    {selectedUser ? (
                        <div className="mt-5">
                            <div className="flex justify-center">
                                <UserOrb
                                    user={selectedUser}
                                    size={125}
                                    selected
                                />
                            </div>

                            <h3 className="mt-4 text-center text-base font-semibold text-white">
                                {selectedUser.name}
                            </h3>

                            <p className="mt-1 text-center text-[10px] text-slate-500">
                                {selectedUser.email || selectedUser.sessionId}
                            </p>

                            <div className="mt-4 flex justify-center">
                                <StatusBadge online={selectedUser.online} />
                            </div>

                            <div className="mt-6 space-y-3">
                                {[
                                    ["Role", selectedUser.role],
                                    ["Device", selectedUser.device],
                                    ["Events", selectedUser.eventCount],
                                    ["Clicks", selectedUser.clicks],
                                    ["Page views", selectedUser.pageViews],
                                    ["Duration", formatDuration(selectedUser.durationSeconds)],
                                    ["Last active", formatTime(selectedUser.lastActive)]
                                ].map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="flex items-center justify-between gap-3 border-b border-slate-800 pb-2"
                                    >
                                        <span className="text-[10px] text-slate-500">
                                            {label}
                                        </span>

                                        <span className="max-w-[140px] truncate text-right text-[10px] font-semibold text-slate-200">
                                            {value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <p className="mt-8 text-center text-xs text-slate-500">
                            Select a user node to inspect their activity.
                        </p>
                    )}
                </aside>
            </div>

            <div className="border-t border-slate-800 px-5 py-3">
                <p className="text-[10px] leading-5 text-slate-500">
                    Each 3D node represents a user or browser session returned
                    by the telemetry API. User identity depends on the data
                    supplied by the backend.
                </p>
            </div>
        </div>
    );
};

const UserCard = ({ user, selected, onClick }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`group rounded-2xl border bg-[#080c15] p-4 text-left transition ${selected ? "border-cyan-400/50 shadow-lg shadow-cyan-500/5" : "border-slate-800/80 hover:border-cyan-500/30"
            }`}
        >
            <div className="flex items-center gap-3">
                <UserOrb
                    user={user}
                    size={82}
                    selected={selected}
                />

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">
                        {user.name}
                    </p>

                    <p className="mt-1 truncate text-[10px] text-slate-500">
                        {user.email || user.sessionId}
                    </p>

                    <div className="mt-2">
                        <StatusBadge online={user.online} />
                    </div>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-800 pt-3">
                <div>
                    <p className="text-[9px] uppercase text-slate-600">
                        Events
                    </p>
                    <p className="mt-1 text-sm font-bold text-white">
                        {user.eventCount}
                    </p>
                </div>

                <div>
                    <p className="text-[9px] uppercase text-slate-600">
                        Clicks
                    </p>
                    <p className="mt-1 text-sm font-bold text-white">
                        {user.clicks}
                    </p>
                </div>

                <div>
                    <p className="text-[9px] uppercase text-slate-600">
                        Device
                    </p>
                    <p className="mt-1 truncate text-xs font-semibold text-cyan-300">
                        {user.device}
                    </p>
                </div>
            </div>
        </button>
    );
};

const UserNeuralTelemetryDynamic = () => {
    const [isCollecting, setIsCollecting] = useState(true);
    const [apiStatus, setApiStatus] = useState("checking");

    const [events, setEvents] = useState([]);
    const [users, setUsers] = useState([]);

    const [selectedUser, setSelectedUser] = useState(null);

    const [sessionId, setSessionId] = useState("");
    const [sessionSeconds, setSessionSeconds] = useState(0);
    const [pageLoadTime, setPageLoadTime] = useState(null);

    const [currentTime, setCurrentTime] = useState(new Date());
    const [connection, setConnection] = useState(
        navigator.onLine ? "Online" : "Offline"
    );

    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("overview");
    const [rotation, setRotation] = useState({ x: -12, y: 25 });

    const eventsRef = useRef([]);
    const sessionSecondsRef = useRef(0);
    const sessionIdRef = useRef("");

    useEffect(() => {
        const id = getSessionId();

        sessionIdRef.current = id;
        setSessionId(id);

        const navigation = performance.getEntriesByType("navigation")[0];

        if (navigation?.loadEventEnd > 0) {
            setPageLoadTime(Math.round(navigation.loadEventEnd));
        } else {
            setPageLoadTime(Math.round(performance.now()));
        }

        recordEvent("session_start", {
            userAgent: navigator.userAgent,
            language: navigator.language,
            screenWidth: window.screen.width,
            screenHeight: window.screen.height,
            deviceType: getDeviceType()
        });

        recordEvent("page_view", {
            pageTitle: document.title
        });

    }, []);

    const recordEvent = useCallback(async (eventType, metadata = {}) => {
        if (!sessionIdRef.current) return;

        const event = {
            id: createId(),
            sessionId: sessionIdRef.current,
            eventType,
            page: window.location.pathname,
            timestamp: new Date().toISOString(),
            metadata
        };

        eventsRef.current = [
            event, ...eventsRef.current
        ].slice(0, MAX_EVENTS);

        setEvents([...eventsRef.current]);

        try {
            const response = await fetch(`${API_URL}/events`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(event),
                keepalive: true
            });

            if (!response.ok) {
                throw new Error("Telemetry request failed");
            }

            setApiStatus("connected");
        } catch (error) {
            setApiStatus("offline");
        }
    }, []);

    const fetchUsers = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/sessions`);

            if (!response.ok) {
                throw new Error("Cannot load user sessions");
            }

            const result = await response.json();

            const records = Array.isArray(result)
                ? result
                : result.sessions || result.users || [];

            const normalizedUsers = records.map(normalizeUser);

            setUsers(normalizedUsers);

            setSelectedUser((previous) => {
                if (!normalizedUsers.length) return null;

                return normalizedUsers.find((user) => user.id === previous?.id) || normalizedUsers[0];
            });

            setApiStatus("connected");
        } catch (error) {
            setApiStatus("offline");

            setUsers((previous) => {
                if (previous.length > 0) return previous;

                const localUser = normalizeUser({
                    sessionId: sessionIdRef.current || "local-session",
                    userId: sessionIdRef.current || "local-session",
                    name: "Current browser session",
                    deviceType: getDeviceType(),
                    status: "Active",
                    online: navigator.onLine,
                    durationSeconds: sessionSecondsRef.current,
                    eventCount: eventsRef.current.length,
                    clicks: eventsRef.current.filter((event) => event.eventType === "click").length,
                    pageViews: eventsRef.current.filter((event) => event.eventType === "page_view").length,
                    lastActive: new Date().toISOString()
                }, 0);

                setSelectedUser(localUser);

                return [localUser];
            });
        }
    }, []);

    useEffect(() => {
        if (!sessionId) return;

        fetchUsers();

        const refreshTimer = setInterval(
            fetchUsers,
            REFRESH_INTERVAL
        );

        return () => clearInterval(refreshTimer);
    }, [sessionId, fetchUsers]);

    useEffect(() => {
        if (!isCollecting) return;

        const timer = setInterval(() => {
            sessionSecondsRef.current += 1;

            setSessionSeconds(sessionSecondsRef.current);
            setCurrentTime(new Date());
        }, 1000);

        const heartbeat = setInterval(() => {
            recordEvent("heartbeat", {
                sessionDuration: sessionSecondsRef.current
            });
        }, 15000);

        return () => {
            clearInterval(timer);
            clearInterval(heartbeat);
        };
    }, [isCollecting, recordEvent]);

    useEffect(() => {
        if (!isCollecting) return;

        const handleClick = (event) => {
            const target = event.target.closest(
                "button, a, [data-telemetry]"
            );

            if (!target) return;

            recordEvent("click", {
                element: target.tagName.toLowerCase(),
                elementId: target.id || null,
                label: target.dataset.telemetryLabel || target.getAttribute("aria-label") || target.textContent?.trim().slice(0, 80) || null
            });
        };

        const handleVisibility = () => {
            recordEvent("visibility_change", {
                visibility: document.visibilityState
            });
        };

        const handleOnline = () => {
            setConnection("Online");
            recordEvent("online");
        };

        const handleOffline = () => {
            setConnection("Offline");
            recordEvent("offline");
        };

        document.addEventListener("click", handleClick);
        document.addEventListener("visibilitychange", handleVisibility);
        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            document.removeEventListener("click", handleClick);
            document.removeEventListener("visibilitychange", handleVisibility);
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, [isCollecting, recordEvent]);

    const metrics = useMemo(() => {
        return {
            totalUsers: users.length,

            onlineUsers: users.filter((user) => user.online).length,

            totalEvents: users.reduce((sum, user) => sum + user.eventCount, 0),

            totalClicks: users.reduce((sum, user) => sum + user.clicks, 0)
        };
    }, [users]);

    const localMetrics = useMemo(() => ({
        total: events.length,

        clicks: events.filter((event) => event.eventType === "click").length,

        pageViews: events.filter((event) => event.eventType === "page_view").length
    }), [events]);

    const filteredUsers = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) return users;

        return users.filter((user) => (
            user.name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query) ||
            user.role.toLowerCase().includes(query) ||
            user.device.toLowerCase().includes(query) ||
            user.sessionId.toLowerCase().includes(query)
        ));
    }, [users, searchQuery]);

    const rotate = (direction) => {
        if (direction === "reset") {
            setRotation({ x: -12, y: 25 });
            return;
        }

        setRotation((previous) => {
            if (direction === "left") {
                return { ...previous, y: previous.y - 15 };
            }

            if (direction === "right") {
                return { ...previous, y: previous.y + 15 };
            }

            if (direction === "up") {
                return { ...previous, x: previous.x - 15 };
            }

            if (direction === "down") {
                return { ...previous, x: previous.x + 15 };
            }

            return previous;
        });
    };

    const exportCsv = () => {
        const header = [
            "User ID",
            "Session ID",
            "Name",
            "Email",
            "Role",
            "Status",
            "Device",
            "Events",
            "Clicks",
            "Page Views",
            "Duration",
            "Last Active"
        ];

        const rows = users.map((user) => [
            user.id,
            user.sessionId,
            user.name,
            user.email,
            user.role,
            user.online ? "Online" : "Offline",
            user.device,
            user.eventCount,
            user.clicks,
            user.pageViews,
            user.durationSeconds,
            user.lastActive
        ]);

        const content = [header, ...rows]
            .map((row) => row.map(createCsvValue).join(","))
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + content],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "brainwave-users-telemetry.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    const clearLocalEvents = () => {
        eventsRef.current = [];
        setEvents([]);
    };

    return (
        <section id="telemetry" className="relative min-h-screen overflow-hidden bg-[#04060b] font-sans text-slate-100 selection:bg-cyan-400/30">

            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/[0.04] blur-3xl" />
                <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-indigo-500/[0.05] blur-3xl" />
                <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-purple-500/[0.03] blur-3xl" />
            </div>

            <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060912]/90 backdrop-blur-xl">
                <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-300">
                            ◈
                        </div>

                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-sm font-bold tracking-wide text-white sm:text-base">
                                    BRAINWAVE
                                </h1>

                                <span className="rounded border border-cyan-400/20 bg-cyan-400/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-cyan-300">
                                    3D USER TELEMETRY
                                </span>
                            </div>

                            <p className="mt-0.5 text-[10px] text-slate-500 sm:text-xs">
                                Multi-user activity visualization
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2">
                            <span className={`h-2 w-2 rounded-full ${
                                isCollecting ? "animate-pulse bg-emerald-400" : "bg-rose-400"
                            }`} />

                            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                                {isCollecting ? "Collection active" : "Collection paused"}
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsCollecting((value) => !value)}
                            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[10px] font-bold uppercase transition ${
                                isCollecting ? "border-rose-500/20 bg-rose-500/10 text-rose-300" : "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                            }`}
                        >
                            {isCollecting ? <FiPause /> : <FiPlay />}

                            {isCollecting ? "Pause collection" : "Resume collection"}
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative mx-auto max-w-[1800px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">

                <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400">
                            Monitoring / Multi-user 3D telemetry
                        </p>

                        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                            User Neural Telemetry
                        </h2>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                            Monitor users, browser sessions and application
                            activity through an interactive three-dimensional
                            visualization system.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="rounded-lg border border-slate-800 bg-[#080d17] px-3 py-2">
                            ENVIRONMENT: <span className="text-slate-300">BROWSER</span>
                        </span>

                        <span className="rounded-lg border border-slate-800 bg-[#080d17] px-3 py-2 font-mono">
                            {formatTime(currentTime)}
                        </span>
                    </div>
                </section>

                <section className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${
                    apiStatus === "connected" ? "border-emerald-500/20 bg-emerald-500/[0.05]" : "border-amber-500/20 bg-amber-500/[0.05]"
                }`}>
                    <div className="flex items-center gap-3">
                        {apiStatus === "connected" ? <FiCheckCircle className="text-emerald-400" size={20} /> : <FiAlertCircle className="text-amber-400" size={20} />
                        }

                        <div>
                            <p className="text-sm font-semibold text-slate-200">
                                {apiStatus === "connected" ? "Telemetry API connected" : "Local telemetry mode"
                                }
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                {apiStatus === "connected" ? "User sessions are being received from the backend." : "The complete user list requires GET /api/telemetry/sessions."
                                }
                            </p>
                        </div>
                    </div>

                    <span className={`text-xs font-semibold ${
                        apiStatus === "connected" ? "text-emerald-400" : "text-amber-400"
                    }`}>
                        {apiStatus === "connected" ? "API CONNECTED" : "API NOT CONNECTED"}
                    </span>
                </section>

                <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard
                        title="Registered Sessions"
                        value={metrics.totalUsers}
                        description="Sessions received from backend"
                        icon={FiGlobe}
                        accent="cyan"
                    />

                    <MetricCard
                        title="Online Users"
                        value={metrics.onlineUsers}
                        description="Currently active sessions"
                        icon={FiWifi}
                        accent="green"
                    />

                    <MetricCard
                        title="Recorded Events"
                        value={metrics.totalEvents}
                        description="Events across loaded sessions"
                        icon={FiActivity}
                        accent="purple"
                    />

                    <MetricCard
                        title="User Interactions"
                        value={metrics.totalClicks}
                        description="Recorded interface clicks"
                        icon={FiMousePointer}
                        accent="orange"
                    />
                </section>

                <section className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
                    {[
                        ["overview", "3D Overview"],
                        ["users", "All Users"],
                        ["events", "Event Monitor"],
                        ["system", "System Information"]
                    ].map(([id, label]) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => setActiveTab(id)}
                            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                                activeTab === id ? "border border-cyan-500/20 bg-cyan-500/10 text-cyan-300" : "text-slate-500 hover:bg-slate-900 hover:text-white"
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </section>

                {activeTab === "overview" && (
                    <div className="space-y-6">
                        <UserNetwork3D
                            users={users}
                            selectedUser={selectedUser}
                            onSelectUser={setSelectedUser}
                            rotation={rotation}
                            onRotate={rotate}
                        />

                        <section className="rounded-2xl border border-slate-800/80 bg-[#080c15] p-5">
                            <SectionHeading
                                eyebrow="User directory"
                                title="User 3D Objects"
                            >
                                <button
                                    type="button"
                                    onClick={fetchUsers}
                                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
                                >
                                    <FiRefreshCw size={14} />
                                    Refresh users
                                </button>
                            </SectionHeading>

                            {users.length > 0 ? (
                                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                                    {users.slice(0, 6).map((user) => (
                                        <UserCard
                                            key={user.id}
                                            user={user}
                                            selected={selectedUser?.id === user.id}
                                            onClick={() => setSelectedUser(user)}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <p className="py-10 text-center text-sm text-slate-500">
                                    No user sessions have been returned by the server.
                                </p>
                            )}

                            {users.length > 6 && (
                                <button
                                    type="button"
                                    onClick={() => setActiveTab("users")}
                                    className="mt-5 w-full rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-xs font-semibold text-slate-400 transition hover:border-cyan-500/30 hover:text-cyan-300"
                                >
                                    View all {users.length} users
                                </button>
                            )}
                        </section>

                        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                            <div className="rounded-2xl border border-slate-800/80 bg-[#080c15] p-5">
                                <SectionHeading
                                    eyebrow="Current browser"
                                    title="Local Session Information"
                                />

                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <div className="rounded-xl border border-slate-800 bg-[#050810] p-4">
                                        <FiClock className="text-orange-400" />
                                        <p className="mt-3 text-[10px] text-slate-500">
                                            Session duration
                                        </p>
                                        <p className="mt-1 font-mono text-sm font-semibold text-white">
                                            {formatDuration(sessionSeconds)}
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-slate-800 bg-[#050810] p-4">
                                        <FiMonitor className="text-purple-400" />
                                        <p className="mt-3 text-[10px] text-slate-500">
                                            Device
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-white">
                                            {getDeviceType()}
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-slate-800 bg-[#050810] p-4">
                                        <FiWifi className="text-green-400" />
                                        <p className="mt-3 text-[10px] text-slate-500">
                                            Network
                                        </p>
                                        <p className={`mt-1 text-sm font-semibold ${
                                            connection === "Online" ? "text-green-400" : "text-red-400"
                                        }`}>
                                            {connection}
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-slate-800 bg-[#050810] p-4">
                                        <FiZap className="text-cyan-400" />
                                        <p className="mt-3 text-[10px] text-slate-500">
                                            Page load
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-white">
                                            {pageLoadTime ?? "--"} ms
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-800/80 bg-[#080c15] p-5">
                                <SectionHeading
                                    eyebrow="Local analytics"
                                    title="Current Session Events"
                                />

                                <div className="mt-5 grid grid-cols-3 gap-3">
                                    {[
                                        ["Events", localMetrics.total],
                                        ["Clicks", localMetrics.clicks],
                                        ["Page views", localMetrics.pageViews]
                                    ].map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="rounded-xl border border-slate-800 bg-[#050810] p-4"
                                        >
                                            <p className="text-[10px] text-slate-500">
                                                {label}
                                            </p>

                                            <p className="mt-2 text-2xl font-bold text-white">
                                                {value}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <p className="mt-5 text-xs leading-5 text-slate-500">
                                    These values describe the current browser
                                    session. The user directory is loaded
                                    separately from the backend.
                                </p>
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === "users" && (
                    <section className="rounded-2xl border border-slate-800/80 bg-[#080c15] p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <SectionHeading
                                eyebrow="User management"
                                title="All Registered Users"
                            >
                                <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-[10px] text-slate-400">
                                    {filteredUsers.length} USERS
                                </span>
                            </SectionHeading>

                            <button
                                type="button"
                                onClick={exportCsv}
                                disabled={users.length === 0}
                                className="flex items-center gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 disabled:opacity-40"
                            >
                                <FiDownload size={14} />
                                Export CSV
                            </button>
                        </div>

                        <div className="relative mt-5">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />

                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(event) => setSearchQuery(event.target.value)}
                                placeholder="Search by name, email, role, device or session..."
                                className="w-full rounded-xl border border-slate-800 bg-[#050810] py-3 pl-10 pr-4 text-xs text-slate-200 outline-none placeholder:text-slate-600 focus:border-cyan-500/50"
                            />
                        </div>

                        {filteredUsers.length > 0 ? (
                            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {filteredUsers.map((user) => (
                                    <UserCard
                                        key={user.id}
                                        user={user}
                                        selected={selectedUser?.id === user.id}
                                        onClick={() => setSelectedUser(user)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="py-14 text-center">
                                <FiUsersPlaceholder />
                                <p className="mt-3 text-sm font-semibold text-slate-300">
                                    No users found
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Try another search query or check the backend.
                                </p>
                            </div>
                        )}
                    </section>
                )}

                {activeTab === "events" && (
                    <section className="rounded-2xl border border-slate-800/80 bg-[#080c15] p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <SectionHeading
                                eyebrow="Monitoring"
                                title="Current Browser Event Monitor"
                            >
                                <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-[10px] text-slate-400">
                                    {events.length} EVENTS
                                </span>
                            </SectionHeading>

                            <button
                                type="button"
                                onClick={clearLocalEvents}
                                className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 transition hover:border-red-500/40 hover:text-red-300"
                            >
                                Clear local view
                            </button>
                        </div>

                        <div className="mt-5 space-y-2">
                            {events.length > 0 ? (
                                events.map((event) => {
                                    const config =
                                        EVENT_CONFIG[event.eventType] ||
                                        EVENT_CONFIG.heartbeat;

                                    const Icon = config.icon;

                                    return (
                                        <div
                                            key={event.id}
                                            className="flex flex-wrap items-center gap-3 rounded-xl bg-[#0b101b] p-3"
                                        >
                                            <div
                                                className="flex h-10 w-10 items-center justify-center rounded-xl"
                                                style={{
                                                    color: config.color,
                                                    backgroundColor: `${config.color}18`
                                                }}
                                            >
                                                <Icon size={18} />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-xs font-semibold text-slate-200">
                                                    {config.label}
                                                </p>

                                                <p className="mt-1 truncate text-[10px] text-slate-500">
                                                    {event.page}
                                                </p>
                                            </div>

                                            <div className="text-right">
                                                <p className="font-mono text-[10px] text-slate-400">
                                                    {formatTime(event.timestamp)}
                                                </p>

                                                <p className="mt-1 text-[9px] text-slate-600">
                                                    {event.eventType}
                                                </p>
                                            </div>

                                            <FiChevronRight className="text-slate-700" />
                                        </div>
                                    );
                                })
                            ) : (
                                <p className="py-12 text-center text-sm text-slate-500">
                                    No events recorded in this browser session.
                                </p>
                            )}
                        </div>
                    </section>
                )}

                {activeTab === "system" && (
                    <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                        <div className="rounded-2xl border border-slate-800/80 bg-[#080c15] p-5">
                            <SectionHeading
                                eyebrow="Visualization"
                                title="3D User Parameters"
                            />

                            <div className="mt-5 space-y-4">
                                {[
                                    ["3D rendering", "CSS 3D transforms"],
                                    ["User representation", "One node per session"],
                                    ["Individual object", "3D user orb"],
                                    ["User selection", "Interactive"],
                                    ["Camera control", "X / Y rotation"],
                                    ["User filtering", "Name, email, role, device"],
                                    ["Refresh interval", "15 seconds"]
                                ].map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3"
                                    >
                                        <span className="text-xs text-slate-500">
                                            {label}
                                        </span>

                                        <span className="text-right text-xs font-medium text-slate-300">
                                            {value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-800/80 bg-[#080c15] p-5">
                            <SectionHeading
                                eyebrow="Infrastructure"
                                title="Telemetry Service"
                            />

                            <div className="mt-5 space-y-4">
                                {[
                                    ["Backend API", apiStatus === "connected" ? "Connected" : "Unavailable"],
                                    ["User sessions", users.length],
                                    ["Online users", metrics.onlineUsers],
                                    ["Current session", sessionId || "Initializing"],
                                    ["Database", "Backend integration required"]
                                ].map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3"
                                    >
                                        <span className="text-xs text-slate-500">
                                            {label}
                                        </span>

                                        <span className="max-w-[180px] truncate text-right text-xs font-semibold text-slate-300">
                                            {value}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 rounded-xl border border-cyan-500/10 bg-cyan-500/[0.05] p-4">
                                <div className="flex items-center gap-2 text-cyan-300">
                                    <FiShield size={16} />
                                    <span className="text-xs font-semibold">
                                        Privacy information
                                    </span>
                                </div>

                                <p className="mt-2 text-xs leading-5 text-slate-500">
                                    The page displays user and session
                                    information supplied by the backend.
                                    Avoid returning passwords or other
                                    sensitive account data from the API.
                                </p>
                            </div>
                        </div>
                    </section>
                )}

                <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <button
                        type="button"
                        onClick={() => rotate("reset")}
                        className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#080c15] p-4 text-left transition hover:border-cyan-500/30"
                    >
                        <div>
                            <p className="text-xs font-semibold text-white">
                                Reset 3D visualization
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Restore the default camera angle
                            </p>
                        </div>

                        <FiRefreshCw className="text-cyan-400" size={20} />
                    </button>

                    <button
                        type="button"
                        onClick={fetchUsers}
                        className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#080c15] p-4 text-left transition hover:border-purple-500/30"
                    >
                        <div>
                            <p className="text-xs font-semibold text-white">
                                Refresh user directory
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Load the latest backend sessions
                            </p>
                        </div>

                        <FiDatabase className="text-purple-400" size={20} />
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("users")}
                        className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#080c15] p-4 text-left transition hover:border-green-500/30"
                    >
                        <div>
                            <p className="text-xs font-semibold text-white">
                                Open user directory
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Inspect all loaded user objects
                            </p>
                        </div>

                        <FiChevronRight className="text-green-400" size={20} />
                    </button>
                </section>

                <section className="rounded-2xl border border-slate-800/80 bg-[#080c15] p-5">
                    <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                            <FiShield size={19} />
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-white">
                                Telemetry and data transparency
                            </h3>

                            <p className="mt-2 text-xs leading-6 text-slate-500">
                                Brainwave visualizes user sessions and
                                technical application events. Each 3D object
                                represents a user or session supplied by the
                                backend. The visualization does not represent
                                a person's physical location.
                            </p>
                        </div>
                    </div>
                </section>

                <footer className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-800/80 bg-[#080c15] px-5 py-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-xs font-semibold text-slate-300">
                            Brainwave Multi-user 3D Telemetry
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                            Interactive user activity visualization system
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-slate-500">
                        <span className={`h-1.5 w-1.5 rounded-full ${
                            isCollecting ? "bg-green-400" : "bg-amber-400"
                        }`} />

                        {isCollecting ? "Collection active" : "Collection paused"}
                    </div>
                </footer>
            </main>
        </section>
    );
};

const FiUsersPlaceholder = () => (
    <FiGlobe className="mx-auto text-3xl text-slate-600" />
);

export default UserNeuralTelemetryDynamic;