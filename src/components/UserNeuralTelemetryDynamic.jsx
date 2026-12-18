
import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import {
    FiActivity,
    FiArrowRight,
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
    FiServer,
    FiShield,
    FiTarget,
    FiTerminal,
    FiWifi,
    FiWifiOff,
    FiX,
    FiZap
} from "react-icons/fi";

const API_URL = "http://localhost:3000/api/telemetry";

const MAX_EVENTS = 150;
const REFRESH_INTERVAL = 15000;
const HEARTBEAT_INTERVAL = 15000;

const EVENT_CONFIG = {
    session_start: {
        label: "Session started",
        color: "#34d399",
        icon: FiLogIn,
        category: "Session"
    },
    page_view: {
        label: "Page visited",
        color: "#22d3ee",
        icon: FiEye,
        category: "Navigation"
    },
    click: {
        label: "Interface interaction",
        color: "#a78bfa",
        icon: FiMousePointer,
        category: "Interaction"
    },
    visibility_change: {
        label: "Visibility changed",
        color: "#60a5fa",
        icon: FiMonitor,
        category: "Browser"
    },
    heartbeat: {
        label: "Session heartbeat",
        color: "#818cf8",
        icon: FiActivity,
        category: "Session"
    },
    online: {
        label: "Connection restored",
        color: "#34d399",
        icon: FiWifi,
        category: "Network"
    },
    offline: {
        label: "Connection lost",
        color: "#f87171",
        icon: FiWifiOff,
        category: "Network"
    }
};

const NAVIGATION_TABS = [
    { id: "overview", label: "Overview", icon: FiLayers },
    { id: "users", label: "Users", icon: FiGlobe },
    { id: "events", label: "Event Monitor", icon: FiActivity },
    { id: "system", label: "System", icon: FiCpu }
];

const createId = () => {
    try {
        if (window.crypto?.randomUUID) {
            return window.crypto.randomUUID();
        }
    } catch (error) {

    }

    return `session-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2)}`;
};

const getSessionId = () => {
    const storageKey = "brainwave_telemetry_session";

    try {
        let id = sessionStorage.getItem(storageKey);

        if (!id) {
            id = createId();
            sessionStorage.setItem(storageKey, id);
        }

        return id;
    } catch (error) {
        return createId();
    }
};

const getDeviceType = () => {
    if (typeof window === "undefined") return "Unknown";

    if (window.innerWidth < 768) return "Mobile";
    if (window.innerWidth < 1024) return "Tablet";

    return "Desktop";
};

const formatTime = (value) => {
    if (!value) return "--:--:--";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "--:--:--";

    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });
};

const formatDate = (value) => {
    if (!value) return "Unknown";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Unknown";

    return date.toLocaleDateString([], {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

const formatDuration = (seconds = 0) => {
    const safe = Math.max(0, Math.floor(Number(seconds) || 0));

    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    const remaining = safe % 60;

    return [
        String(hours).padStart(2, "0"),
        String(minutes).padStart(2, "0"),
        String(remaining).padStart(2, "0")
    ].join(":");
};

const safeNumber = (value) => {
    const number = Number(value);

    return Number.isFinite(number) ? number : 0;
};

const createCsvValue = (value) => {
    return `"${String(value ?? "").replace(/"/g, '""')}"`;
};

const normalizeUser = (user = {}, index = 0) => {
    const sessionId =
        user.sessionId ||
        user._id ||
        user.id ||
        `unknown-session-${index}`;

    const nestedUser = user.user || {};

    const userId =
        user.userId ||
        nestedUser._id ||
        nestedUser.id ||
        sessionId;

    const status = String(user.status || "").toLowerCase();

    const online =
        user.online !== false &&
        status !== "inactive" &&
        status !== "offline" &&
        status !== "disconnected";

    return {
        id: String(userId),
        sessionId: String(sessionId),

        name:
            user.displayName ||
            user.name ||
            user.username ||
            nestedUser.name ||
            nestedUser.username ||
            `User ${index + 1}`,

        email: user.email || nestedUser.email || "",

        role: user.role || nestedUser.role || "User",

        status: online ? "Active" : "Inactive",

        device:
            user.deviceType ||
            user.device ||
            user.metadata?.deviceType ||
            "Unknown",

        lastActive:
            user.lastActive ||
            user.lastActivity ||
            user.updatedAt ||
            user.timestamp ||
            null,

        startedAt: user.startedAt || user.createdAt || null,

        durationSeconds: safeNumber(
            user.durationSeconds || user.sessionDuration
        ),

        eventCount: safeNumber(
            user.eventCount || user.totalEvents
        ),

        clicks: safeNumber(
            user.clicks || user.clickCount
        ),

        pageViews: safeNumber(
            user.pageViews || user.pageViewCount
        ),

        online
    };
};

const getEventConfig = (eventType) => {
    return EVENT_CONFIG[eventType] || EVENT_CONFIG.heartbeat;
};

const getStatusColor = (status) => {
    if (status === "connected") {
        return "text-emerald-400";
    }

    if (status === "checking") {
        return "text-cyan-400";
    }

    return "text-amber-400";
};

const SectionHeading = ({ eyebrow, title, children }) => (
    <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
            {eyebrow && (
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                    {eyebrow}
                </p>
            )}

            <h2 className="mt-1 text-base font-semibold text-white sm:text-lg">
                {title}
            </h2>
        </div>

        {children}
    </div>
);

const Panel = ({ children, className = "" }) => (
    <div className={`rounded-2xl border border-slate-800/90 bg-[#0a101b] ${className}`}>
        {children}
    </div>
);

const MetricCard = ({title, value, description, icon: Icon = FiActivity, accent = "cyan"}) => {
    const accentStyles = {
        cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400",
        purple: "border-purple-500/20 bg-purple-500/10 text-purple-400",
        green: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
        orange: "border-orange-500/20 bg-orange-500/10 text-orange-400"
    };

    const style = accentStyles[accent] || accentStyles.cyan;

    return (
        <Panel className="p-5 transition-colors duration-200 hover:border-slate-700">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {title}
                    </p>

                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
                        {value}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-500">
                        {description}
                    </p>
                </div>

                <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style}`}
                >
                    <Icon size={20} />
                </div>
            </div>
        </Panel>
    );
};

const StatusBadge = ({ online }) => (
    <span
        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
            online
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                : "border-amber-500/20 bg-amber-500/10 text-amber-300"
        }`}
    >
        <span
            className={`h-1.5 w-1.5 rounded-full ${
                online ? "bg-emerald-400" : "bg-amber-400"
            }`}
        />

        {online ? "Online" : "Offline"}
    </span>
);

const ApiStatusBadge = ({ status }) => {
    const connected = status === "connected";
    const checking = status === "checking";

    return (
        <span
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-[10px] font-bold uppercase tracking-wider ${
                connected
                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                    : checking
                        ? "border-cyan-500/20 bg-cyan-500/10 text-cyan-300"
                        : "border-amber-500/20 bg-amber-500/10 text-amber-300"
            }`}
        >
            <span
                className={`h-1.5 w-1.5 rounded-full ${
                    connected
                        ? "bg-emerald-400"
                        : checking
                            ? "bg-cyan-400"
                            : "bg-amber-400"
                }`}
            />

            {connected
                ? "Connected"
                : checking
                    ? "Checking"
                    : "Unavailable"}
        </span>
    );
};

const UserOrb = ({user, size = 100, selected = false, onClick, interactive = true}) => {
    const online = Boolean(user?.online);
    const color = online ? "#22d3ee" : "#a78bfa";

    const content = (
        <>
            <div
                className="absolute inset-0 rounded-full border transition-transform duration-300 group-hover:scale-110"
                style={{
                    borderColor: `${color}65`,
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
                    background: `radial-gradient(circle at 35% 30%, ${color}65, #111827 75%)`,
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
                    backgroundColor: color
                }}
            />

            <span
                className="absolute h-1.5 w-1.5 rounded-full bg-purple-400"
                style={{
                    bottom: "17%",
                    left: "12%"
                }}
            />
        </>
    );

    if (!interactive) {
        return (
            <div
                className="relative flex shrink-0 items-center justify-center rounded-full"
                style={{
                    width: size,
                    height: size,
                    perspective: "600px"
                }}
            >
                {content}
            </div>
        );
    }

    return (
        <button
            type="button"
            onClick={onClick}
            title={`${user.name} - ${online ? "Online" : "Offline"}`}
            aria-label={`Select ${user.name}`}
            className="group relative flex shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            style={{
                width: size,
                height: size,
                perspective: "600px"
            }}
        >
            {content}

            {selected && (
                <span className="absolute -inset-1 rounded-full border border-cyan-300/60" />
            )}
        </button>
    );
};

const UserNetwork3D = ({users, selectedUser, onSelectUser, rotation, onRotate}) => {
    const positions = useMemo(() => {
        const total = users.length;
        const radius = 155;
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        return users.map((user, index) => {
            const yRatio =
                total === 1
                    ? 0
                    : 1 - (index / (total - 1)) * 2;

            const ringRadius = Math.sqrt(
                Math.max(0, 1 - yRatio * yRatio)
            );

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
        <Panel className="overflow-hidden">
            <div className="border-b border-slate-800 px-5 py-4">
                <SectionHeading
                    eyebrow="Spatial analytics"
                    title="Three-dimensional user network"
                >
                    <span className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-[10px] font-semibold text-cyan-300">
                        {users.length} NODES
                    </span>
                </SectionHeading>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[1fr_270px]">
                <div className="relative min-h-[470px] overflow-hidden bg-[#060b14]">
                    <div
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(100,116,139,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.12) 1px, transparent 1px)",
                            backgroundSize: "35px 35px"
                        }}
                    />

                    <div className="absolute left-5 top-5 z-10">
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                            BRAINWAVE / USER NETWORK
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                            Interactive session visualization
                        </p>
                    </div>

                    <div className="absolute right-5 top-5 z-10 text-right font-mono text-[10px] text-slate-500">
                        <p>X: {Math.round(rotation.x)}°</p>
                        <p>Y: {Math.round(rotation.y)}°</p>
                    </div>

                    <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ perspective: "1000px" }}
                    >
                        <div
                            className="relative h-[360px] w-[360px] transition-transform duration-500"
                            style={{
                                transformStyle: "preserve-3d",
                                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                            }}
                        >
                            <div
                                className="absolute left-1/2 top-1/2 h-[330px] w-[330px] rounded-full border border-cyan-400/20"
                                style={{
                                    transform: "translate(-50%, -50%) rotateX(70deg)"
                                }}
                            />

                            <div
                                className="absolute left-1/2 top-1/2 h-[300px] w-[300px] rounded-full border border-purple-400/20"
                                style={{
                                    transform: "translate(-50%, -50%) rotateY(70deg)"
                                }}
                            />

                            <div
                                className="absolute left-1/2 top-1/2 h-[210px] w-[210px] rounded-full border border-blue-400/20"
                                style={{
                                    transform: "translate(-50%, -50%) rotateX(35deg) rotateY(45deg)"
                                }}
                            />

                            <div
                                className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-cyan-400/40 bg-[#0c1825]"
                                style={{
                                    transform: "translate(-50%, -50%) translateZ(0)"
                                }}
                            >
                                <FiCpu size={25} className="text-cyan-300" />

                                <span className="mt-2 text-[9px] font-bold tracking-widest text-white">
                                    BRAINWAVE
                                </span>

                                <span className="mt-1 text-[8px] text-cyan-400">
                                    {users.length} NODES
                                </span>
                            </div>

                            {positions.map((item, index) => {
                                const isSelected =
                                    selectedUser?.id === item.user.id;

                                const color = item.user.online
                                    ? "#22d3ee"
                                    : "#a78bfa";

                                return (
                                    <button
                                        key={`${item.user.sessionId}-${index}`}
                                        type="button"
                                        onClick={() => onSelectUser(item.user)}
                                        title={item.user.name}
                                        aria-label={`Select ${item.user.name}`}
                                        className="absolute left-1/2 top-1/2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                        style={{
                                            width: isSelected ? 21 : 14,
                                            height: isSelected ? 21 : 14,
                                            backgroundColor: color,
                                            transform: `translate3d(${item.x}px, ${item.y}px, ${item.z}px) translate(-50%, -50%)`,
                                            border: isSelected
                                                ? "2px solid white"
                                                : "1px solid rgba(255,255,255,0.5)",
                                            zIndex: Math.round(item.z + 200)
                                        }}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    {users.length === 0 && (
                        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#060b14]/80">
                            <div className="text-center">
                                <FiDatabase className="mx-auto h-8 w-8 text-slate-600" />

                                <p className="mt-3 text-sm font-semibold text-slate-300">
                                    No session data
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    Waiting for telemetry API response.
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-1.5">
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
                                className="rounded-lg border border-slate-700 bg-[#0a101b] px-3 py-2 text-[10px] font-semibold text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className="absolute bottom-5 right-4 hidden text-right sm:block">
                        <p className="text-[9px] uppercase tracking-widest text-slate-600">
                            Rendering mode
                        </p>

                        <p className="mt-1 font-mono text-[10px] text-cyan-400">
                            CSS 3D / SESSION NODES
                        </p>
                    </div>
                </div>

                <aside className="border-t border-slate-800 bg-[#0a101b] p-5 xl:border-l xl:border-t-0">
                    <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                            Selected session
                        </p>

                        <FiTarget className="text-cyan-400" />
                    </div>

                    {selectedUser ? (
                        <div className="mt-5">
                            <div className="flex justify-center">
                                <UserOrb
                                    user={selectedUser}
                                    size={115}
                                    selected
                                    interactive={false}
                                />
                            </div>

                            <h3 className="mt-4 text-center text-base font-semibold text-white">
                                {selectedUser.name}
                            </h3>

                            <p className="mt-1 break-all text-center text-[10px] text-slate-500">
                                {selectedUser.email ||
                                    selectedUser.sessionId}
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
                                    [
                                        "Duration",
                                        formatDuration(
                                            selectedUser.durationSeconds
                                        )
                                    ],
                                    [
                                        "Last active",
                                        formatTime(selectedUser.lastActive)
                                    ]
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
                        <div className="mt-10 text-center">
                            <FiTarget className="mx-auto h-7 w-7 text-slate-600" />

                            <p className="mt-3 text-xs text-slate-500">
                                Select a user node to inspect its session.
                            </p>
                        </div>
                    )}
                </aside>
            </div>

            <div className="border-t border-slate-800 px-5 py-3">
                <p className="text-[10px] leading-5 text-slate-500">
                    Each node represents a user or browser session returned
                    by the telemetry API. The visualization represents
                    application sessions, not physical user locations.
                </p>
            </div>
        </Panel>
    );
};

const UserCard = ({ user, selected, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        className={`rounded-2xl border bg-[#0a101b] p-4 text-left transition-colors ${
            selected
                ? "border-cyan-400/50"
                : "border-slate-800 hover:border-slate-600"
        }`}
    >
        <div className="flex items-center gap-3">
            <UserOrb
                user={user}
                size={76}
                selected={selected}
                interactive={false}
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
            {[
                ["Events", user.eventCount],
                ["Clicks", user.clicks],
                ["Device", user.device]
            ].map(([label, value]) => (
                <div key={label} className="min-w-0">
                    <p className="text-[9px] uppercase text-slate-600">
                        {label}
                    </p>

                    <p className="mt-1 truncate text-xs font-semibold text-slate-200">
                        {value}
                    </p>
                </div>
            ))}
        </div>
    </button>
);

const EventRow = ({ event }) => {
    const config = getEventConfig(event.eventType);
    const Icon = config.icon;

    return (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800/70 bg-[#0c1421] p-3 transition-colors hover:border-slate-700">
            <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                    color: config.color,
                    backgroundColor: `${config.color}16`
                }}
            >
                <Icon size={18} />
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-200">
                    {config.label}
                </p>

                <p className="mt-1 truncate text-[10px] text-slate-500">
                    {event.page || "/"}
                </p>
            </div>

            <div className="text-right">
                <p className="font-mono text-[10px] text-slate-400">
                    {formatTime(event.timestamp)}
                </p>

                <p className="mt-1 text-[9px] text-slate-600">
                    {config.category}
                </p>
            </div>
        </div>
    );
};

const UserNeuralTelemetryDynamic = () => {
    const [isCollecting, setIsCollecting] = useState(true);

    const [sessionsApiStatus, setSessionsApiStatus] = useState("checking");
    const [eventsApiStatus, setEventsApiStatus] = useState("checking");

    const [events, setEvents] = useState([]);
    const [users, setUsers] = useState([]);

    const [selectedUser, setSelectedUser] = useState(null);

    const [sessionId, setSessionId] = useState("");
    const [sessionSeconds, setSessionSeconds] = useState(0);
    const [pageLoadTime, setPageLoadTime] = useState(null);

    const [currentTime, setCurrentTime] = useState(new Date());
    const [connection, setConnection] = useState(typeof navigator !== "undefined" && navigator.onLine ? "Online" : "Offline");

    const [searchQuery, setSearchQuery] = useState("");
    const [eventFilter, setEventFilter] = useState("all");
    const [activeTab, setActiveTab] = useState("overview");

    const [rotation, setRotation] = useState({
        x: -12,
        y: 25
    });

    const [notification, setNotification] = useState("");

    const eventsRef = useRef([]);
    const sessionSecondsRef = useRef(0);
    const sessionIdRef = useRef("");
    const notificationTimerRef = useRef(null);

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
            event,
            ...eventsRef.current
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
                throw new Error("Telemetry event request failed");
            }

            setEventsApiStatus("connected");
        } catch (error) {
            setEventsApiStatus("offline");
        }
    }, []);

    useEffect(() => {
        const id = getSessionId();

        sessionIdRef.current = id;
        setSessionId(id);

        const navigation = performance.getEntriesByType("navigation")[0];

        const loadTime =
            navigation?.loadEventEnd > 0
                ? Math.round(navigation.loadEventEnd)
                : Math.round(performance.now());

        setPageLoadTime(loadTime);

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
    }, [recordEvent]);

    const fetchUsers = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/sessions`, {
                method: "GET",
                headers: {
                    Accept: "application/json"
                },
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error("Cannot load telemetry sessions");
            }

            const result = await response.json();

            const records = Array.isArray(result)
                ? result
                : Array.isArray(result.sessions)
                    ? result.sessions
                    : Array.isArray(result.users)
                        ? result.users
                        : [];

            const normalizedUsers = records.map(normalizeUser);

            setUsers(normalizedUsers);

            setSelectedUser((previous) => {
                if (!normalizedUsers.length) return null;

                return (
                    normalizedUsers.find(
                        (user) =>
                            user.id === previous?.id ||
                            user.sessionId === previous?.sessionId
                    ) || normalizedUsers[0]
                );
            });

            setSessionsApiStatus("connected");
        } catch (error) {
            setSessionsApiStatus("offline");

            setUsers((previous) => {
                if (previous.length > 0) return previous;

                const localUser = normalizeUser(
                    {
                        sessionId:
                            sessionIdRef.current || "local-session",
                        userId:
                            sessionIdRef.current || "local-session",
                        name: "Current browser session",
                        deviceType: getDeviceType(),
                        status: "Active",
                        online:
                            typeof navigator !== "undefined"
                                ? navigator.onLine
                                : false,
                        durationSeconds: sessionSecondsRef.current,
                        eventCount: eventsRef.current.length,
                        clicks: eventsRef.current.filter(
                            (event) => event.eventType === "click"
                        ).length,
                        pageViews: eventsRef.current.filter(
                            (event) => event.eventType === "page_view"
                        ).length,
                        lastActive: new Date().toISOString()
                    },
                    0
                );

                setSelectedUser(localUser);

                return [localUser];
            });
        }
    }, []);

    useEffect(() => {
        if (!sessionId) return;

        fetchUsers();

        const refreshTimer = window.setInterval(
            fetchUsers,
            REFRESH_INTERVAL
        );

        return () => {
            window.clearInterval(refreshTimer);
        };
    }, [sessionId, fetchUsers]);

    useEffect(() => {
        if (!isCollecting) return;

        const timer = window.setInterval(() => {
            sessionSecondsRef.current += 1;

            setSessionSeconds(sessionSecondsRef.current);
            setCurrentTime(new Date());
        }, 1000);

        const heartbeat = window.setInterval(() => {
            recordEvent("heartbeat", {
                sessionDuration: sessionSecondsRef.current
            });
        }, HEARTBEAT_INTERVAL);

        return () => {
            window.clearInterval(timer);
            window.clearInterval(heartbeat);
        };
    }, [isCollecting, recordEvent]);

    useEffect(() => {
        if (!isCollecting) return;

        const handleClick = (event) => {
            const target = event.target?.closest?.(
                "button, a, [data-telemetry]"
            );

            if (!target) return;

            recordEvent("click", {
                element: target.tagName.toLowerCase(),
                elementId: target.id || null,
                label:
                    target.dataset.telemetryLabel ||
                    target.getAttribute("aria-label") ||
                    target.textContent?.trim().slice(0, 80) ||
                    null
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
        document.addEventListener(
            "visibilitychange",
            handleVisibility
        );

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            document.removeEventListener("click", handleClick);
            document.removeEventListener(
                "visibilitychange",
                handleVisibility
            );

            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, [isCollecting, recordEvent]);

    const showNotification = useCallback((message) => {
        setNotification(message);

        if (notificationTimerRef.current) {
            window.clearTimeout(notificationTimerRef.current);
        }

        notificationTimerRef.current = window.setTimeout(() => {
            setNotification("");
        }, 2500);
    }, []);

    useEffect(() => {
        return () => {
            if (notificationTimerRef.current) {
                window.clearTimeout(notificationTimerRef.current);
            }
        };
    }, []);

    const metrics = useMemo(() => ({
        totalUsers: users.length,

        onlineUsers: users.filter(
            (user) => user.online
        ).length,

        totalEvents: users.reduce(
            (sum, user) => sum + user.eventCount,
            0
        ),

        totalClicks: users.reduce(
            (sum, user) => sum + user.clicks,
            0
        )
    }), [users]);

    const localMetrics = useMemo(() => ({
        total: events.length,

        clicks: events.filter(
            (event) => event.eventType === "click"
        ).length,

        pageViews: events.filter(
            (event) => event.eventType === "page_view"
        ).length,

        heartbeats: events.filter(
            (event) => event.eventType === "heartbeat"
        ).length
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

    const filteredEvents = useMemo(() => {
        if (eventFilter === "all") return events;

        return events.filter(
            (event) => event.eventType === eventFilter
        );
    }, [events, eventFilter]);

    const rotate = useCallback((direction) => {
        if (direction === "reset") {
            setRotation({ x: -12, y: 25 });
            return;
        }

        setRotation((previous) => {
            if (direction === "left") {
                return {
                    ...previous,
                    y: previous.y - 15
                };
            }

            if (direction === "right") {
                return {
                    ...previous,
                    y: previous.y + 15
                };
            }

            if (direction === "up") {
                return {
                    ...previous,
                    x: previous.x - 15
                };
            }

            if (direction === "down") {
                return {
                    ...previous,
                    x: previous.x + 15
                };
            }

            return previous;
        });
    }, []);

    const exportCsv = useCallback(() => {
        if (users.length === 0) {
            showNotification("There are no user records to export.");
            return;
        }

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
            .map((row) =>
                row.map(createCsvValue).join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + content],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "brainwave-user-telemetry.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);

        showNotification("User telemetry CSV exported.");
    }, [users, showNotification]);

    const clearLocalEvents = () => {
        eventsRef.current = [];
        setEvents([]);

        showNotification("Local event view cleared.");
    };

    const handleRefresh = async () => {
        await fetchUsers();

        showNotification("User directory refresh completed.");
    };

    return (
        <section id="telemetry" className="relative min-h-screen overflow-hidden bg-[#050810] font-sans text-slate-100 selection:bg-cyan-400/20">

            <div
                className="pointer-events-none fixed inset-0 opacity-[0.035]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(148,163,184,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.3) 1px, transparent 1px)",
                    backgroundSize: "45px 45px"
                }}
            />

            {notification && (
                <div role="status" className="fixed right-5 top-5 z-50 flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-[#0b1518] px-4 py-3 text-sm text-emerald-300">
                    <FiCheckCircle />
                    {notification}
                </div>
            )}

            <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#070b14]/95 backdrop-blur-xl">
                <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                            <FiCpu size={21} />
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-sm font-bold tracking-wide text-white sm:text-base">
                                    BRAINWAVE
                                </h1>

                                <span className="rounded border border-cyan-500/20 bg-cyan-500/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-cyan-300">
                                    3D TELEMETRY
                                </span>
                            </div>

                            <p className="mt-0.5 text-[10px] text-slate-500 sm:text-xs">
                                User activity monitoring system
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0b101b] px-3 py-2">
                            <span
                                className={`h-2 w-2 rounded-full ${
                                    isCollecting
                                        ? "bg-emerald-400"
                                        : "bg-amber-400"
                                }`}
                            />

                            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                                {isCollecting
                                    ? "Collection active"
                                    : "Collection paused"}
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                setIsCollecting((value) => !value)
                            }
                            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[10px] font-bold uppercase transition-colors ${
                                isCollecting
                                    ? "border-amber-500/20 bg-amber-500/10 text-amber-300 hover:bg-amber-500/15"
                                    : "border-emerald-500/20 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15"
                            }`}
                        >
                            {isCollecting ? (
                                <FiPause size={14} />
                            ) : (
                                <FiPlay size={14} />
                            )}

                            {isCollecting ? "Pause" : "Resume"}
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative mx-auto max-w-[1800px] space-y-6 px-4 py-7 sm:px-6 lg:px-8">

                <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-400">
                            <span>Monitoring</span>
                            <FiChevronRight />
                            <span className="text-slate-500">
                                Multi-user analytics
                            </span>
                        </div>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            User Neural Telemetry
                        </h2>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                            An interactive monitoring environment for
                            analyzing user sessions, browser events,
                            application activity and three-dimensional
                            session relationships.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <div className="rounded-xl border border-slate-800 bg-[#0a101b] px-4 py-3">
                            <p className="text-[9px] font-semibold uppercase tracking-widest text-slate-500">
                                Local time
                            </p>

                            <p className="mt-1 font-mono text-sm font-semibold text-white">
                                {formatTime(currentTime)}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-800 bg-[#0a101b] px-4 py-3">
                            <p className="text-[9px] font-semibold uppercase tracking-widest text-slate-500">
                                Current device
                            </p>

                            <p className="mt-1 text-sm font-semibold text-white">
                                {getDeviceType()}
                            </p>
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                    <Panel className="flex flex-wrap items-center justify-between gap-3 p-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                                <FiServer size={19} />
                            </div>

                            <div>
                                <p className="text-xs font-semibold text-white">
                                    Sessions API
                                </p>

                                <p className="mt-1 text-[10px] text-slate-500">
                                    GET /api/telemetry/sessions
                                </p>
                            </div>
                        </div>

                        <ApiStatusBadge status={sessionsApiStatus} />
                    </Panel>

                    <Panel className="flex flex-wrap items-center justify-between gap-3 p-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-300">
                                <FiActivity size={19} />
                            </div>

                            <div>
                                <p className="text-xs font-semibold text-white">
                                    Event collection API
                                </p>

                                <p className="mt-1 text-[10px] text-slate-500">
                                    POST /api/telemetry/events
                                </p>
                            </div>
                        </div>

                        <ApiStatusBadge status={eventsApiStatus} />
                    </Panel>
                </section>

                <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard
                        title="Registered sessions"
                        value={metrics.totalUsers}
                        description="Sessions returned by the backend"
                        icon={FiGlobe}
                        accent="cyan"
                    />

                    <MetricCard
                        title="Online users"
                        value={metrics.onlineUsers}
                        description="Currently active sessions"
                        icon={FiWifi}
                        accent="green"
                    />

                    <MetricCard
                        title="Recorded events"
                        value={metrics.totalEvents}
                        description="Events across loaded sessions"
                        icon={FiActivity}
                        accent="purple"
                    />

                    <MetricCard
                        title="User interactions"
                        value={metrics.totalClicks}
                        description="Recorded interface clicks"
                        icon={FiMousePointer}
                        accent="orange"
                    />
                </section>

                <nav
                    aria-label="Telemetry sections"
                    className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4"
                >
                    {NAVIGATION_TABS.map((tab) => {
                        const Icon = tab.icon;
                        const active = activeTab === tab.id;

                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                aria-current={active ? "page" : undefined}
                                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                                    active
                                        ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                                        : "border-transparent text-slate-500 hover:border-slate-800 hover:bg-[#0a101b] hover:text-white"
                                }`}
                            >
                                <Icon size={15} />
                                {tab.label}
                            </button>
                        );
                    })}
                </nav>

                {activeTab === "overview" && (
                    <div className="space-y-6">
                        <UserNetwork3D
                            users={users}
                            selectedUser={selectedUser}
                            onSelectUser={setSelectedUser}
                            rotation={rotation}
                            onRotate={rotate}
                        />

                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="User directory"
                                title="Active session objects"
                            >
                                <button
                                    type="button"
                                    onClick={handleRefresh}
                                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                                >
                                    <FiRefreshCw size={14} />
                                    Refresh
                                </button>
                            </SectionHeading>

                            {users.length > 0 ? (
                                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                                    {users.slice(0, 6).map((user, index) => (
                                        <UserCard
                                            key={`${user.sessionId}-${index}`}
                                            user={user}
                                            selected={
                                                selectedUser?.sessionId ===
                                                user.sessionId
                                            }
                                            onClick={() =>
                                                setSelectedUser(user)
                                            }
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="py-12 text-center">
                                    <FiDatabase className="mx-auto h-8 w-8 text-slate-600" />

                                    <p className="mt-3 text-sm font-semibold text-slate-300">
                                        No user sessions available
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Check the telemetry API connection.
                                    </p>
                                </div>
                            )}

                            {users.length > 6 && (
                                <button
                                    type="button"
                                    onClick={() => setActiveTab("users")}
                                    className="mt-5 w-full rounded-xl border border-slate-800 bg-[#0c1421] px-4 py-3 text-xs font-semibold text-slate-400 transition-colors hover:border-cyan-500/30 hover:text-cyan-300"
                                >
                                    View all {users.length} sessions
                                    <FiArrowRight className="ml-2 inline" />
                                </button>
                            )}
                        </Panel>

                        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                            <Panel className="p-5">
                                <SectionHeading
                                    eyebrow="Current browser"
                                    title="Local session information"
                                />

                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    {[
                                        {
                                            label: "Session duration",
                                            value: formatDuration(sessionSeconds),
                                            icon: FiClock,
                                            color: "text-orange-400"
                                        },
                                        {
                                            label: "Device",
                                            value: getDeviceType(),
                                            icon: FiMonitor,
                                            color: "text-purple-400"
                                        },
                                        {
                                            label: "Network",
                                            value: connection,
                                            icon:
                                                connection === "Online"
                                                    ? FiWifi
                                                    : FiWifiOff,
                                            color:
                                                connection === "Online"
                                                    ? "text-emerald-400"
                                                    : "text-rose-400"
                                        },
                                        {
                                            label: "Page load",
                                            value:
                                                pageLoadTime !== null
                                                    ? `${pageLoadTime} ms`
                                                    : "--",
                                            icon: FiZap,
                                            color: "text-cyan-400"
                                        }
                                    ].map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <div
                                                key={item.label}
                                                className="rounded-xl border border-slate-800 bg-[#070d17] p-4"
                                            >
                                                <Icon
                                                    className={item.color}
                                                    size={19}
                                                />

                                                <p className="mt-3 text-[10px] text-slate-500">
                                                    {item.label}
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-white">
                                                    {item.value}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </Panel>

                            <Panel className="p-5">
                                <SectionHeading
                                    eyebrow="Local analytics"
                                    title="Current session events"
                                />

                                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    {[
                                        ["Events", localMetrics.total],
                                        ["Clicks", localMetrics.clicks],
                                        ["Page views", localMetrics.pageViews],
                                        ["Heartbeats", localMetrics.heartbeats]
                                    ].map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="rounded-xl border border-slate-800 bg-[#070d17] p-4"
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

                                <p className="mt-5 text-xs leading-6 text-slate-500">
                                    Local metrics describe events recorded
                                    in the current browser session. They are
                                    separate from aggregated backend metrics.
                                </p>
                            </Panel>
                        </section>

                        <Panel className="p-5">
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                                    <FiLayers size={19} />
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-white">
                                        Telemetry processing architecture
                                    </h3>

                                    <p className="mt-2 text-xs leading-6 text-slate-400">
                                        Browser events are collected by the
                                        React interface and transmitted to the
                                        Node.js backend through HTTP requests.
                                        The backend processes the incoming
                                        telemetry records and provides session
                                        information for visualization.
                                    </p>

                                    <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] font-semibold">
                                        <span className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-cyan-300">
                                            React
                                        </span>

                                        <FiArrowRight className="text-slate-600" />

                                        <span className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-2 text-purple-300">
                                            Express API
                                        </span>

                                        <FiArrowRight className="text-slate-600" />

                                        <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-emerald-300">
                                            MongoDB
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Panel>
                    </div>
                )}

                {activeTab === "users" && (
                    <Panel className="p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <SectionHeading
                                eyebrow="Session management"
                                title="Registered user sessions"
                            >
                                <span className="rounded-lg border border-slate-700 bg-[#0c1421] px-3 py-2 text-[10px] text-slate-400">
                                    {filteredUsers.length} RECORDS
                                </span>
                            </SectionHeading>

                            <button
                                type="button"
                                onClick={exportCsv}
                                disabled={users.length === 0}
                                className="flex items-center gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/15 disabled:cursor-not-allowed disabled:opacity-40"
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
                                onChange={(event) =>
                                    setSearchQuery(event.target.value)
                                }
                                placeholder="Search by name, email, role, device or session..."
                                className="w-full rounded-xl border border-slate-800 bg-[#070d17] py-3 pl-10 pr-4 text-xs text-slate-200 outline-none placeholder:text-slate-600 focus:border-cyan-500/50"
                            />
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[10px] text-slate-500">
                                Showing {filteredUsers.length} of {users.length}{" "}
                                sessions
                            </p>

                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                className="text-[10px] text-slate-500 transition-colors hover:text-cyan-300"
                            >
                                Clear search
                            </button>
                        </div>

                        {filteredUsers.length > 0 ? (
                            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {filteredUsers.map((user, index) => (
                                    <UserCard
                                        key={`${user.sessionId}-${index}`}
                                        user={user}
                                        selected={
                                            selectedUser?.sessionId ===
                                            user.sessionId
                                        }
                                        onClick={() =>
                                            setSelectedUser(user)
                                        }
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="py-14 text-center">
                                <FiSearch className="mx-auto h-8 w-8 text-slate-600" />

                                <p className="mt-3 text-sm font-semibold text-slate-300">
                                    No matching sessions
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    Try a different search query.
                                </p>
                            </div>
                        )}
                    </Panel>
                )}

                {activeTab === "events" && (
                    <Panel className="p-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <SectionHeading
                                eyebrow="Event monitoring"
                                title="Browser activity log"
                            >
                                <span className="rounded-lg border border-slate-700 bg-[#0c1421] px-3 py-2 text-[10px] text-slate-400">
                                    {filteredEvents.length} EVENTS
                                </span>
                            </SectionHeading>

                            <button
                                type="button"
                                onClick={clearLocalEvents}
                                disabled={events.length === 0}
                                className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-400 transition-colors hover:border-rose-500/30 hover:text-rose-300 disabled:opacity-40"
                            >
                                <FiX size={14} />
                                Clear local view
                            </button>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {[
                                ["all", "All events"],
                                ["click", "Interactions"],
                                ["page_view", "Page views"],
                                ["heartbeat", "Heartbeats"],
                                ["visibility_change", "Visibility"],
                                ["online", "Network"]
                            ].map(([value, label]) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => setEventFilter(value)}
                                    className={`rounded-lg border px-3 py-2 text-[10px] font-semibold transition-colors ${
                                        eventFilter === value
                                            ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                                            : "border-slate-800 text-slate-500 hover:text-slate-200"
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        <div className="mt-5 space-y-2">
                            {filteredEvents.length > 0 ? (
                                filteredEvents.map((event) => (
                                    <EventRow
                                        key={event.id}
                                        event={event}
                                    />
                                ))
                            ) : (
                                <div className="py-14 text-center">
                                    <FiActivity className="mx-auto h-8 w-8 text-slate-600" />

                                    <p className="mt-3 text-sm font-semibold text-slate-300">
                                        No events available
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Events will appear when browser
                                        activity is recorded.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="mt-5 border-t border-slate-800 pt-4">
                            <p className="text-[10px] leading-5 text-slate-500">
                                This view displays events recorded in the
                                current browser session. Clearing the local
                                view does not delete records stored in MongoDB.
                            </p>
                        </div>
                    </Panel>
                )}

                {activeTab === "system" && (
                    <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="Visualization configuration"
                                title="3D rendering parameters"
                            />

                            <div className="mt-5 space-y-4">
                                {[
                                    ["Rendering method", "CSS 3D transforms"],
                                    ["User representation", "Session node"],
                                    ["Object visualization", "3D user orb"],
                                    ["Selection mode", "Interactive"],
                                    ["Camera controls", "X / Y rotation"],
                                    ["User filtering", "Multi-field search"],
                                    ["Session refresh", "15 seconds"]
                                ].map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3"
                                    >
                                        <span className="text-xs text-slate-500">
                                            {label}
                                        </span>

                                        <span className="text-right text-xs font-semibold text-slate-300">
                                            {value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Panel>

                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="Backend infrastructure"
                                title="Telemetry service"
                            />

                            <div className="mt-5 space-y-4">
                                {[
                                    [
                                        "Sessions endpoint",
                                        sessionsApiStatus === "connected"
                                            ? "Connected"
                                            : "Unavailable"
                                    ],
                                    [
                                        "Events endpoint",
                                        eventsApiStatus === "connected"
                                            ? "Connected"
                                            : "Unavailable"
                                    ],
                                    ["Loaded sessions", users.length],
                                    ["Online users", metrics.onlineUsers],
                                    [
                                        "Current session",
                                        sessionId || "Initializing"
                                    ],
                                    ["Database", "Managed by backend"]
                                ].map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3"
                                    >
                                        <span className="text-xs text-slate-500">
                                            {label}
                                        </span>

                                        <span className="max-w-[190px] truncate text-right text-xs font-semibold text-slate-300">
                                            {value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Panel>

                        <Panel className="p-5 xl:col-span-2">
                            <SectionHeading
                                eyebrow="Technical architecture"
                                title="Telemetry data flow"
                            />

                            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
                                {[
                                    {
                                        name: "React Frontend",
                                        description:
                                            "Collects browser events and displays telemetry data.",
                                        icon: FiMonitor,
                                        color: "text-cyan-300",
                                        background:
                                            "border-cyan-500/20 bg-cyan-500/5"
                                    },
                                    {
                                        name: "Node.js / Express",
                                        description:
                                            "Receives HTTP requests and processes telemetry records.",
                                        icon: FiServer,
                                        color: "text-purple-300",
                                        background:
                                            "border-purple-500/20 bg-purple-500/5"
                                    },
                                    {
                                        name: "MongoDB",
                                        description:
                                            "Stores application records and session information.",
                                        icon: FiDatabase,
                                        color: "text-emerald-300",
                                        background:
                                            "border-emerald-500/20 bg-emerald-500/5"
                                    }
                                ].map((item, index) => {
                                    const Icon = item.icon;

                                    return (
                                        <React.Fragment key={item.name}>
                                            <div
                                                className={`rounded-xl border p-5 ${item.background}`}
                                            >
                                                <Icon
                                                    size={23}
                                                    className={item.color}
                                                />

                                                <h3 className="mt-4 text-sm font-semibold text-white">
                                                    {item.name}
                                                </h3>

                                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                                    {item.description}
                                                </p>
                                            </div>

                                            {index < 2 && (
                                                <div className="hidden items-center justify-center text-slate-600 md:flex">
                                                    <FiArrowRight size={20} />
                                                </div>
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </div>

                            <div className="mt-5 rounded-xl border border-slate-800 bg-[#070d17] p-4">
                                <div className="flex items-center gap-2 text-cyan-300">
                                    <FiShield size={16} />

                                    <span className="text-xs font-semibold">
                                        Data protection
                                    </span>
                                </div>

                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                    The telemetry interface should receive
                                    only the information required for
                                    monitoring and analytics. Authentication
                                    credentials and other sensitive account
                                    information should not be included in
                                    telemetry responses.
                                </p>
                            </div>
                        </Panel>
                    </section>
                )}

                <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <button
                        type="button"
                        onClick={() => rotate("reset")}
                        className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#0a101b] p-4 text-left transition-colors hover:border-cyan-500/30"
                    >
                        <div>
                            <p className="text-xs font-semibold text-white">
                                Reset 3D visualization
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                                Restore the default camera position
                            </p>
                        </div>

                        <FiRefreshCw className="text-cyan-400" size={19} />
                    </button>

                    <button
                        type="button"
                        onClick={handleRefresh}
                        className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#0a101b] p-4 text-left transition-colors hover:border-purple-500/30"
                    >
                        <div>
                            <p className="text-xs font-semibold text-white">
                                Refresh user directory
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                                Request updated sessions from backend
                            </p>
                        </div>

                        <FiDatabase className="text-purple-400" size={19} />
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab("users")}
                        className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#0a101b] p-4 text-left transition-colors hover:border-emerald-500/30"
                    >
                        <div>
                            <p className="text-xs font-semibold text-white">
                                Open user directory
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                                Inspect registered user sessions
                            </p>
                        </div>

                        <FiArrowRight className="text-emerald-400" size={19} />
                    </button>
                </section>

                <footer className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0a101b] px-5 py-5 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex items-center gap-2">
                            <FiCpu className="text-cyan-400" />

                            <p className="text-xs font-semibold text-slate-200">
                                Brainwave User Neural Telemetry
                            </p>
                        </div>

                        <p className="mt-2 text-[10px] text-slate-500">
                            Interactive user activity and session
                            visualization environment.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-2 text-[10px] text-slate-500">
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                    isCollecting ? "bg-emerald-400" : "bg-amber-400"
                                }`}
                            />

                            {isCollecting ? "Collecting" : "Paused"}
                        </span>

                        <span className="rounded-lg border border-slate-800 px-3 py-2 font-mono text-[10px] text-slate-500">
                            {formatDate(new Date())}
                        </span>
                    </div>
                </footer>
            </main>
        </section>
    );
};

export default UserNeuralTelemetryDynamic;