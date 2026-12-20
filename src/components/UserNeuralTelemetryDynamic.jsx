
import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import {
    FiActivity,
    FiArrowDownRight,
    FiArrowUpRight,
    FiBarChart2,
    FiCheckCircle,
    FiChevronRight,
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
    FiTrash2,
    FiUsers,
    FiWifi,
    FiWifiOff,
    FiX
} from "react-icons/fi";

const API_URL = "http://localhost:3000/api/telemetry";

const MAX_EVENTS = 150;
const REFRESH_INTERVAL = 15000;
const HEARTBEAT_INTERVAL = 15000;

const TABS = [
    { id: "overview", label: "Overview", icon: FiLayers },
    { id: "sessions", label: "User sessions", icon: FiUsers },
    { id: "events", label: "Event monitor", icon: FiActivity },
    { id: "system", label: "System", icon: FiCpu }
];

const EVENT_CONFIG = {
    session_start: {
        label: "Session started",
        category: "Session",
        color: "#34d399",
        icon: FiLogIn
    },
    page_view: {
        label: "Page visited",
        category: "Navigation",
        color: "#22d3ee",
        icon: FiEye
    },
    click: {
        label: "Interface interaction",
        category: "Interaction",
        color: "#a78bfa",
        icon: FiMousePointer
    },
    visibility_change: {
        label: "Visibility changed",
        category: "Browser",
        color: "#60a5fa",
        icon: FiMonitor
    },
    heartbeat: {
        label: "Session heartbeat",
        category: "Session",
        color: "#818cf8",
        icon: FiActivity
    },
    online: {
        label: "Connection restored",
        category: "Network",
        color: "#34d399",
        icon: FiWifi
    },
    offline: {
        label: "Connection lost",
        category: "Network",
        color: "#f87171",
        icon: FiWifiOff
    },
    session_end: {
        label: "Session ended",
        category: "Session",
        color: "#fb923c",
        icon: FiX
    }
};

const createId = () => {
    try {
        if (
            typeof crypto !== "undefined" &&
            typeof crypto.randomUUID === "function"
        ) {
            return crypto.randomUUID();
        }
    } catch (error) {

    }

    return `bw-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 10)}`;
};

const getSessionId = () => {
    const key = "brainwave_telemetry_session";

    try {
        let id = sessionStorage.getItem(key);

        if (!id) {
            id = createId();
            sessionStorage.setItem(key, id);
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

const safeString = (value, fallback = "") => {
    if (
        value === null ||
        value === undefined ||
        typeof value === "object"
    ) {
        return fallback;
    }

    return String(value);
};

const safeNumber = (value) => {
    const number = Number(value);

    return Number.isFinite(number) ? number : 0;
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
    const total = Math.max(0, Math.floor(safeNumber(seconds)));

    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const remaining = total % 60;

    return [
        String(hours).padStart(2, "0"),
        String(minutes).padStart(2, "0"),
        String(remaining).padStart(2, "0")
    ].join(":");
};

const formatNumber = (value) => {
    return safeNumber(value).toLocaleString();
};

const normalizeUser = (record = {}, index = 0) => {
    const source =
        record && typeof record === "object"
            ? record
            : {};

    const nestedUser =
        source.user && typeof source.user === "object"
            ? source.user
            : {};

    const metadata =
        source.metadata && typeof source.metadata === "object"
            ? source.metadata
            : {};

    const sessionId = safeString(
        source.sessionId ||
        source._id ||
        source.id,
        `session-${index + 1}`
    );

    const status = safeString(source.status)
        .toLowerCase();

    const online =
        source.online !== false &&
        ![
            "inactive",
            "offline",
            "disconnected",
            "blocked"
        ].includes(status);

    return {
        id: safeString(
            source.userId ||
            nestedUser._id ||
            nestedUser.id ||
            sessionId
        ),

        sessionId,

        name: safeString(
            source.displayName ||
            source.name ||
            source.username ||
            nestedUser.name ||
            nestedUser.username,
            `User ${index + 1}`
        ),

        email: safeString(
            source.email || nestedUser.email
        ),

        role: safeString(
            source.role || nestedUser.role,
            "User"
        ),

        device: safeString(
            source.deviceType ||
            source.device ||
            metadata.deviceType,
            "Unknown"
        ),

        status: online ? "Active" : "Inactive",

        online,

        startedAt:
            source.startedAt ||
            source.createdAt ||
            null,

        lastActive:
            source.lastActive ||
            source.lastActivity ||
            source.updatedAt ||
            source.timestamp ||
            null,

        durationSeconds: safeNumber(
            source.durationSeconds ??
            source.sessionDuration
        ),

        eventCount: safeNumber(
            source.eventCount ??
            source.totalEvents
        ),

        clicks: safeNumber(
            source.clicks ??
            source.clickCount
        ),

        pageViews: safeNumber(
            source.pageViews ??
            source.pageViewCount
        )
    };
};

const getEventConfig = (type) => {
    return EVENT_CONFIG[type] || {
        label: safeString(type, "Unknown event"),
        category: "Other",
        color: "#94a3b8",
        icon: FiActivity
    };
};

const csvValue = (value) => {
    return `"${String(value ?? "").replace(/"/g, '""')}"`;
};

const downloadCSV = (filename, rows) => {
    if (!rows.length) return false;

    const content = rows
        .map((row) => row.map(csvValue).join(","))
        .join("\n");

    const blob = new Blob(
        ["\uFEFF" + content],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

    return true;
};

const Panel = ({ children, className = "" }) => (
    <div className={`rounded-2xl border border-slate-800 bg-[#0b1220] ${className}`}>
        {children}
    </div>
);

const SectionHeading = ({eyebrow, title, description, children}) => (
    <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
            {eyebrow && (
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                    {eyebrow}
                </p>
            )}

            <h2 className="mt-1 text-lg font-semibold text-white">
                {title}
            </h2>

            {description && (
                <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">
                    {description}
                </p>
            )}
        </div>

        {children}
    </div>
);

const MetricCard = ({title, value, description, icon: Icon = FiActivity, accent = "cyan", trend}) => {
    const accents = {
        cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400",
        purple: "border-purple-500/20 bg-purple-500/10 text-purple-400",
        green: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
        orange: "border-orange-500/20 bg-orange-500/10 text-orange-400"
    };

    return (
        <Panel className="p-5 transition-colors hover:border-slate-700">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        {title}
                    </p>

                    <p className="mt-3 break-all text-3xl font-bold tracking-tight text-white">
                        {value}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                        {description}
                    </p>

                    {trend && (
                        <div className="mt-3 flex items-center gap-1 text-[10px] text-emerald-400">
                            <FiArrowUpRight size={13} />
                            {trend}
                        </div>
                    )}
                </div>

                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accents[accent] || accents.cyan}`}>
                    <Icon size={20} />
                </div>
            </div>
        </Panel>
    );
};

const StatusBadge = ({ online }) => (
    <span
        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
            online ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300" : "border-amber-500/20 bg-amber-500/10 text-amber-300"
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
    const configs = {
        connected: {
            label: "Connected",
            style: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
            dot: "bg-emerald-400"
        },
        checking: {
            label: "Checking",
            style: "border-cyan-500/20 bg-cyan-500/10 text-cyan-300",
            dot: "bg-cyan-400"
        },
        offline: {
            label: "Unavailable",
            style: "border-amber-500/20 bg-amber-500/10 text-amber-300",
            dot: "bg-amber-400"
        }
    };

    const config = configs[status] || configs.offline;

    return (
        <span
            role="status"
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-[10px] font-bold uppercase tracking-wider ${config.style}`}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
            {config.label}
        </span>
    );
};

const EmptyState = ({icon: Icon = FiDatabase, title, description}) => (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-500">
            <Icon size={21} />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-slate-200">
            {title}
        </h3>

        <p className="mt-2 max-w-md text-xs leading-6 text-slate-500">
            {description}
        </p>
    </div>
);

const UserOrb = ({user, size = 80, selected = false, onClick, interactive = true}) => {
    const color = user?.online ? "#22d3ee" : "#a78bfa";

    const content = (
        <>
            <div
                className="absolute inset-0 rounded-full border"
                style={{
                    borderColor: `${color}65`,
                    transform: "rotateX(65deg) rotateY(-15deg)"
                }}
            />

            <div
                className="absolute h-[78%] w-[78%] rounded-full border"
                style={{
                    borderColor: `${color}45`,
                    transform: "rotateY(65deg) rotateX(20deg)"
                }}
            />

            <div
                className="absolute h-[65%] w-[65%] rounded-full border border-purple-400/30"
                style={{
                    transform: "rotateX(35deg) rotateY(55deg)"
                }}
            />

            <div
                className="relative flex items-center justify-center rounded-full border"
                style={{
                    width: "48%",
                    height: "48%",
                    borderColor: `${color}90`,
                    background: `radial-gradient(circle at 35% 30%, ${color}55, #111827 75%)`,
                    transform: "translateZ(15px)"
                }}
            >
                <FiCpu
                    size={size * 0.2}
                    className="text-white"
                />
            </div>

            <span
                className="absolute right-[17%] top-[8%] h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: color }}
            />
        </>
    );

    if (!interactive) {
        return (
            <div
                className="relative flex shrink-0 items-center justify-center"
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
            aria-label={`Select ${user.name}`}
            aria-pressed={selected}
            className="relative flex shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            style={{
                width: size,
                height: size,
                perspective: "600px"
            }}
        >
            {content}

            {selected && (
                <span className="absolute -inset-1 rounded-full border border-cyan-300/70" />
            )}
        </button>
    );
};

const UserNetwork3D = ({users, selectedUser, onSelectUser, rotation, onRotate}) => {
    const positions = useMemo(() => {
        const total = users.length;
        const radius = 125;
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        return users.map((user, index) => {const yRatio = total <= 1 ? 0 : 1 - (index / (total - 1)) * 2;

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
                    description="Interactive visualization of sessions received from the telemetry service."
                >
                    <span className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-[10px] font-bold text-cyan-300">
                        {users.length} NODES
                    </span>
                </SectionHeading>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_250px]">
                <div className="relative min-h-[390px] overflow-hidden bg-[#070d17]">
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
                            BRAINWAVE / NETWORK
                        </p>

                        <p className="mt-1 text-[10px] text-slate-500">
                            Browser CSS 3D visualization
                        </p>
                    </div>

                    <div className="absolute right-5 top-5 z-10 text-right font-mono text-[10px] text-slate-500">
                        <p>X: {Math.round(rotation.x)}°</p>
                        <p>Y: {Math.round(rotation.y)}°</p>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "1000px" }}>
                        <div
                            className="relative h-[310px] w-[310px] transition-transform duration-300"
                            style={{
                                transformStyle: "preserve-3d",
                                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                            }}
                        >
                            <div
                                className="absolute left-1/2 top-1/2 h-[280px] w-[280px] rounded-full border border-cyan-400/20"
                                style={{
                                    transform: "translate(-50%, -50%) rotateX(70deg)"
                                }}
                            />

                            <div
                                className="absolute left-1/2 top-1/2 h-[250px] w-[250px] rounded-full border border-purple-400/20"
                                style={{
                                    transform: "translate(-50%, -50%) rotateY(70deg)"
                                }}
                            />

                            <div
                                className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-cyan-400/40 bg-[#0c1825]"
                                style={{
                                    transform: "translate(-50%, -50%)"
                                }}
                            >
                                <FiCpu size={22} className="text-cyan-300" />

                                <span className="mt-2 text-[8px] font-bold tracking-widest text-white">
                                    BRAINWAVE
                                </span>
                            </div>

                            {positions.map((item) => {
                                const selected = selectedUser?.sessionId === item.user.sessionId;

                                const color = item.user.online ? "#22d3ee" : "#a78bfa";

                                return (
                                    <button
                                        key={item.user.sessionId}
                                        type="button"
                                        onClick={() => onSelectUser(item.user)}
                                        aria-label={`Select ${item.user.name}`}
                                        aria-pressed={selected}
                                        className="absolute left-1/2 top-1/2 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                        style={{
                                            width: selected ? 20 : 14,
                                            height: selected ? 20 : 14,
                                            backgroundColor: color,
                                            borderColor: selected
                                                ? "#ffffff"
                                                : "rgba(255,255,255,0.5)",
                                            transform: `translate3d(${item.x}px, ${item.y}px, ${item.z}px) translate(-50%, -50%)`,
                                            zIndex: Math.round(item.z + 200)
                                        }}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    {users.length === 0 && (
                        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#070d17]/90">
                            <EmptyState
                                icon={FiDatabase}
                                title="No session data"
                                description="User nodes will appear after the API returns session records."
                            />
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
                                className="rounded-lg border border-slate-700 bg-[#0b1220] px-3 py-2 text-[10px] font-semibold text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <aside className="border-t border-slate-800 bg-[#0b1220] p-5 xl:border-l xl:border-t-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        Selected session
                    </p>

                    {selectedUser ? (
                        <>
                            <div className="mt-5 flex justify-center">
                                <UserOrb
                                    user={selectedUser}
                                    size={100}
                                    interactive={false}
                                />
                            </div>

                            <h3 className="mt-4 text-center text-sm font-semibold text-white">
                                {selectedUser.name}
                            </h3>

                            <p className="mt-1 break-all text-center text-[10px] text-slate-500">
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
                                    [
                                        "Duration",
                                        formatDuration(selectedUser.durationSeconds)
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

                                        <span className="max-w-[130px] truncate text-right text-[10px] font-semibold text-slate-200">
                                            {value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <p className="mt-8 text-center text-xs text-slate-500">
                            Select a session node to inspect its information.
                        </p>
                    )}
                </aside>
            </div>

            <div className="border-t border-slate-800 px-5 py-3">
                <p className="text-[10px] leading-5 text-slate-500">
                    Each node represents an application session returned by
                    the telemetry API. This visualization does not represent
                    physical user locations.
                </p>
            </div>
        </Panel>
    );
};

const UserCard = ({ user, selected, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        className={`w-full rounded-2xl border bg-[#0b1220] p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            selected ? "border-cyan-400/50" : "border-slate-800 hover:border-slate-600"
        }`}
    >
        <div className="flex items-center gap-3">
            <UserOrb
                user={user}
                size={64}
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
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-[#0c1524] p-3 transition-colors hover:border-slate-700">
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
    const [activeTab, setActiveTab] = useState("overview");

    const [isCollecting, setIsCollecting] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const [sessionsApiStatus, setSessionsApiStatus] = useState("checking");
    const [eventsApiStatus, setEventsApiStatus] = useState("checking");

    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);

    const [events, setEvents] = useState([]);
    const [sessionId, setSessionId] = useState("");

    const [sessionSeconds, setSessionSeconds] = useState(0);
    const [pageLoadTime, setPageLoadTime] = useState(null);

    const [currentTime, setCurrentTime] = useState(new Date());
    const [connection, setConnection] = useState(typeof navigator !== "undefined" && navigator.onLine ? "Online" : "Offline");

    const [searchQuery, setSearchQuery] = useState("");
    const [eventFilter, setEventFilter] = useState("all");

    const [rotation, setRotation] = useState({
        x: -12,
        y: 25
    });

    const [notification, setNotification] = useState("");

    const eventsRef = useRef([]);
    const sessionIdRef = useRef("");
    const sessionSecondsRef = useRef(0);

    const initializedRef = useRef(false);
    const notificationTimerRef = useRef(null);

    const showNotification = useCallback((message) => {
        setNotification(message);

        if (notificationTimerRef.current) {
            window.clearTimeout(notificationTimerRef.current);
        }

        notificationTimerRef.current = window.setTimeout(() => {
            setNotification("");
            notificationTimerRef.current = null;
        }, 3000);
    }, []);

    useEffect(() => {
        return () => {
            if (notificationTimerRef.current) {
                window.clearTimeout(notificationTimerRef.current);
            }
        };
    }, []);

    const recordEvent = useCallback(async (
        eventType,
        metadata = {}
    ) => {
        if (!sessionIdRef.current) return;

        const event = {
            id: createId(),
            sessionId: sessionIdRef.current,
            eventType,
            page: window.location.pathname,
            timestamp: new Date().toISOString(),
            metadata
        };

        const updated = [
            event,
            ...eventsRef.current
        ].slice(0, MAX_EVENTS);

        eventsRef.current = updated;
        setEvents(updated);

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
                throw new Error(`Event API returned ${response.status}`);
            }

            setEventsApiStatus("connected");
        } catch (error) {
            setEventsApiStatus("offline");
        }
    }, []);

    useEffect(() => {
        if (initializedRef.current) return;

        initializedRef.current = true;

        const id = getSessionId();

        sessionIdRef.current = id;
        setSessionId(id);

        const navigation =
            performance.getEntriesByType("navigation")[0];

        const loadTime = navigation?.loadEventEnd > 0 ? Math.round(navigation.loadEventEnd) : Math.round(performance.now());

        setPageLoadTime(loadTime);

        recordEvent("session_start", {
            deviceType: getDeviceType(),
            language: navigator.language,
            screenWidth: window.screen.width,
            screenHeight: window.screen.height
        });

        recordEvent("page_view", {
            pageTitle: document.title
        });
    }, [recordEvent]);

    useEffect(() => {
        if (!isCollecting) return undefined;

        const timer = window.setInterval(() => {
            sessionSecondsRef.current += 1;

            setSessionSeconds(sessionSecondsRef.current);
            setCurrentTime(new Date());
        }, 1000);

        const heartbeat = window.setInterval(() => {
            recordEvent("heartbeat", {
                durationSeconds: sessionSecondsRef.current
            });
        }, HEARTBEAT_INTERVAL);

        return () => {
            window.clearInterval(timer);
            window.clearInterval(heartbeat);
        };
    }, [isCollecting, recordEvent]);

    useEffect(() => {
        if (!isCollecting) return undefined;

        const handleClick = (event) => {
            const target = event.target;

            if (!target || typeof target.closest !== "function") {
                return;
            }

            const element = target.closest(
                "button, a, [data-telemetry]"
            );

            if (!element) return;

            recordEvent("click", {
                element: element.tagName.toLowerCase(),
                elementId: element.id || null,
                label:
                    element.dataset.telemetryLabel ||
                    element.getAttribute("aria-label") ||
                    element.textContent?.trim().slice(0, 80) ||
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
                throw new Error(
                    `Sessions API returned ${response.status}`
                );
            }

            const result = await response.json();

            const records = Array.isArray(result)
                ? result
                : Array.isArray(result?.sessions)
                    ? result.sessions
                    : Array.isArray(result?.users)
                        ? result.users
                        : null;

            if (!records) {
                throw new Error(
                    "Unexpected sessions API response format"
                );
            }

            const normalized = records.map(normalizeUser);

            setUsers(normalized);

            setSelectedUser((previous) => {
                if (!normalized.length) return null;

                return (
                    normalized.find(
                        (user) =>
                            user.sessionId === previous?.sessionId
                    ) || normalized[0]
                );
            });

            setSessionsApiStatus("connected");
        } catch (error) {
            setSessionsApiStatus("offline");

            setUsers((previous) => {
                if (previous.length) return previous;

                const localUser = normalizeUser({
                    sessionId:
                        sessionIdRef.current || "local-session",
                    userId:
                        sessionIdRef.current || "local-session",
                    name: "Current browser session",
                    deviceType: getDeviceType(),
                    status: "Active",
                    online: navigator.onLine,
                    durationSeconds: sessionSecondsRef.current,
                    eventCount: eventsRef.current.length,
                    clicks: eventsRef.current.filter(
                        (item) => item.eventType === "click"
                    ).length,
                    pageViews: eventsRef.current.filter(
                        (item) => item.eventType === "page_view"
                    ).length,
                    lastActive: new Date().toISOString()
                });

                return [localUser];
            });

            setSelectedUser((previous) => {
                if (previous) return previous;

                return normalizeUser({
                    sessionId:
                        sessionIdRef.current || "local-session",
                    name: "Current browser session",
                    deviceType: getDeviceType(),
                    online: navigator.onLine,
                    durationSeconds: sessionSecondsRef.current,
                    eventCount: eventsRef.current.length,
                    lastActive: new Date().toISOString()
                });
            });
        }
    }, []);

    useEffect(() => {
        if (!sessionId) return undefined;

        fetchUsers();

        const interval = window.setInterval(() => {
            fetchUsers();
        }, REFRESH_INTERVAL);

        return () => {
            window.clearInterval(interval);
        };
    }, [sessionId, fetchUsers]);

    const activeUsers = useMemo(
        () => users.filter((user) => user.online).length,
        [users]
    );

    const totalEvents = useMemo(
        () => users.reduce(
            (total, user) => total + user.eventCount,
            0
        ),
        [users]
    );

    const totalClicks = useMemo(
        () => users.reduce(
            (total, user) => total + user.clicks,
            0
        ),
        [users]
    );

    const totalPageViews = useMemo(
        () => users.reduce(
            (total, user) => total + user.pageViews,
            0
        ),
        [users]
    );

    const averageDuration = useMemo(() => {
        if (!users.length) return 0;

        const total = users.reduce(
            (sum, user) => sum + user.durationSeconds,
            0
        );

        return Math.round(total / users.length);
    }, [users]);

    const filteredUsers = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) return users;

        return users.filter((user) => {
            return [
                user.name,
                user.email,
                user.sessionId,
                user.device,
                user.role
            ].some((value) =>
                safeString(value).toLowerCase().includes(query)
            );
        });
    }, [users, searchQuery]);

    const filteredEvents = useMemo(() => {
        if (eventFilter === "all") return events;

        return events.filter(
            (event) => event.eventType === eventFilter
        );
    }, [events, eventFilter]);

    const eventDistribution = useMemo(() => {
        const types = [
            "session_start",
            "page_view",
            "click",
            "heartbeat",
            "visibility_change",
            "online",
            "offline"
        ];

        return types.map((type) => ({
            type,
            ...getEventConfig(type),
            count: events.filter(
                (event) => event.eventType === type
            ).length
        }));
    }, [events]);

    const maxEventCount = Math.max(
        1,
        ...eventDistribution.map((item) => item.count)
    );

    const handleRefresh = async () => {
        setIsRefreshing(true);

        await fetchUsers();

        setIsRefreshing(false);

        showNotification(sessionsApiStatus === "offline" ? "Session service is unavailable. Check the backend." : "Session data refresh requested."
        );
    };

    const handleRotate = (direction) => {
        setRotation((previous) => {
            if (direction === "reset") {
                return { x: -12, y: 25 };
            }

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
    };

    const handleExportUsers = () => {
        const rows = [
            [
                "Name",
                "Email",
                "Session ID",
                "Role",
                "Device",
                "Status",
                "Duration",
                "Events",
                "Clicks",
                "Page Views",
                "Last Active"
            ],
            ...users.map((user) => [
                user.name,
                user.email,
                user.sessionId,
                user.role,
                user.device,
                user.status,
                formatDuration(user.durationSeconds),
                user.eventCount,
                user.clicks,
                user.pageViews,
                user.lastActive
            ])
        ];

        if (downloadCSV("brainwave-sessions.csv", rows)) {
            showNotification("Session report exported.");
        } else {
            showNotification("No session records to export.");
        }
    };

    const handleExportEvents = () => {
        const rows = [
            [
                "Event ID",
                "Session ID",
                "Event Type",
                "Page",
                "Timestamp"
            ],
            ...filteredEvents.map((event) => [
                event.id,
                event.sessionId,
                event.eventType,
                event.page,
                event.timestamp
            ])
        ];

        if (downloadCSV("brainwave-events.csv", rows)) {
            showNotification("Event report exported.");
        } else {
            showNotification("No events to export.");
        }
    };

    const handleClearEvents = () => {
        eventsRef.current = [];
        setEvents([]);

        showNotification(
            "Local event view cleared. Database records were not deleted."
        );
    };

    const toggleCollection = () => {
        setIsCollecting((previous) => !previous);

        showNotification(
            isCollecting
                ? "Browser event collection paused."
                : "Browser event collection resumed."
        );
    };

    return (
        <section
            id="telemetry"
            className="relative overflow-hidden bg-[#070b13] px-4 py-20 text-slate-200 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-7xl">

                <div className="mb-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <div className="mb-3 flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-cyan-400" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400">
                                    Brainwave / Analytics
                                </span>
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                User Neural Telemetry
                            </h1>

                            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                                Real-time monitoring and analytical
                                visualization of application sessions,
                                user interactions and system activity.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleRefresh}
                                disabled={isRefreshing}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#101827] px-4 py-3 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <FiRefreshCw
                                    size={14}
                                    className={isRefreshing ? "animate-spin" : ""}
                                />

                                Refresh
                            </button>

                            <button
                                type="button"
                                onClick={toggleCollection}
                                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold transition-colors ${
                                    isCollecting ? "border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/15" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15"
                                }`}
                            >
                                {isCollecting ? <FiPause size={14} /> : <FiPlay size={14} />}

                                {isCollecting ? "Pause collection" : "Resume collection"}
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-[#0b1220] px-4 py-3">
                        <div className="flex items-center gap-2">
                            <FiServer className="text-cyan-400" size={15} />

                            <span className="text-[10px] font-semibold text-slate-400">
                                SESSIONS API
                            </span>

                            <ApiStatusBadge status={sessionsApiStatus} />
                        </div>

                        <div className="hidden h-5 w-px bg-slate-800 sm:block" />

                        <div className="flex items-center gap-2">
                            <FiDatabase className="text-purple-400" size={15} />

                            <span className="text-[10px] font-semibold text-slate-400">
                                EVENTS API
                            </span>

                            <ApiStatusBadge status={eventsApiStatus} />
                        </div>

                        <div className="ml-auto flex items-center gap-2">
                            {connection === "Online" ? (
                                <FiWifi className="text-emerald-400" size={15} />
                            ) : (
                                <FiWifiOff className="text-red-400" size={15} />
                            )}

                            <span className="text-[10px] font-semibold text-slate-400">
                                {connection}
                            </span>

                            <span className="mx-2 h-4 w-px bg-slate-800" />

                            <span className="font-mono text-[10px] text-slate-500">
                                {formatTime(currentTime)}
                            </span>
                        </div>
                    </div>
                </div>

                <nav aria-label="Telemetry sections" className="mb-7 flex gap-2 overflow-x-auto border-b border-slate-800 pb-3">
                    {TABS.map((tab) => {
                        const Icon = tab.icon;
                        const active = activeTab === tab.id;

                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                aria-current={active ? "page" : undefined}
                                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition-colors ${
                                    active ? "border border-cyan-500/30 bg-cyan-500/10 text-cyan-300" : "border border-transparent text-slate-500 hover:bg-slate-900 hover:text-slate-200"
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

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            <MetricCard
                                title="Total sessions"
                                value={formatNumber(users.length)}
                                description="Sessions returned by the API"
                                icon={FiUsers}
                                accent="cyan"
                            />

                            <MetricCard
                                title="Active sessions"
                                value={formatNumber(activeUsers)}
                                description="Sessions currently marked online"
                                icon={FiActivity}
                                accent="green"
                            />

                            <MetricCard
                                title="Recorded events"
                                value={formatNumber(totalEvents)}
                                description="Total events from session records"
                                icon={FiBarChart2}
                                accent="purple"
                            />

                            <MetricCard
                                title="Interface interactions"
                                value={formatNumber(totalClicks)}
                                description="Recorded click interactions"
                                icon={FiMousePointer}
                                accent="orange"
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">

                            <UserNetwork3D
                                users={users.slice(0, 30)}
                                selectedUser={selectedUser}
                                onSelectUser={setSelectedUser}
                                rotation={rotation}
                                onRotate={handleRotate}
                            />

                            <div className="space-y-5">
                                <Panel className="p-5">
                                    <SectionHeading
                                        eyebrow="Session performance"
                                        title="Activity overview"
                                        description="Aggregated values calculated from returned session records."
                                    />

                                    <div className="mt-6 space-y-5">
                                        {[
                                            {
                                                label: "Page views",
                                                value: totalPageViews,
                                                icon: FiEye,
                                                color: "#22d3ee"
                                            },
                                            {
                                                label: "User interactions",
                                                value: totalClicks,
                                                icon: FiMousePointer,
                                                color: "#a78bfa"
                                            },
                                            {
                                                label: "Total events",
                                                value: totalEvents,
                                                icon: FiActivity,
                                                color: "#34d399"
                                            }
                                        ].map((item) => {
                                            const percentage =
                                                totalEvents > 0
                                                    ? Math.min(
                                                        100,
                                                        item.value / totalEvents * 100
                                                    )
                                                    : 0;

                                            const Icon = item.icon;

                                            return (
                                                <div key={item.label}>
                                                    <div className="mb-2 flex items-center justify-between gap-3">
                                                        <div className="flex items-center gap-2">
                                                            <Icon
                                                                size={14}
                                                                style={{ color: item.color }}
                                                            />

                                                            <span className="text-xs text-slate-400">
                                                                {item.label}
                                                            </span>
                                                        </div>

                                                        <span className="text-xs font-bold text-white">
                                                            {formatNumber(item.value)}
                                                        </span>
                                                    </div>

                                                    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                                                        <div
                                                            className="h-full rounded-full transition-all duration-500"
                                                            style={{
                                                                width: `${percentage}%`,
                                                                backgroundColor: item.color
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </Panel>

                                <Panel className="p-5">
                                    <SectionHeading
                                        eyebrow="Session statistics"
                                        title="Additional metrics"
                                    />

                                    <div className="mt-5 grid grid-cols-2 gap-3">
                                        <div className="rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                            <p className="text-[10px] text-slate-500">
                                                Average duration
                                            </p>

                                            <p className="mt-2 text-lg font-bold text-white">
                                                {formatDuration(averageDuration)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                            <p className="text-[10px] text-slate-500">
                                                Page views
                                            </p>

                                            <p className="mt-2 text-lg font-bold text-white">
                                                {formatNumber(totalPageViews)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                            <p className="text-[10px] text-slate-500">
                                                Current session
                                            </p>

                                            <p className="mt-2 text-lg font-bold text-white">
                                                {formatDuration(sessionSeconds)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                            <p className="text-[10px] text-slate-500">
                                                Page load time
                                            </p>

                                            <p className="mt-2 text-lg font-bold text-white">
                                                {pageLoadTime !== null
                                                    ? `${pageLoadTime} ms`
                                                    : "N/A"}
                                            </p>
                                        </div>
                                    </div>
                                </Panel>
                            </div>
                        </div>

                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="Live monitoring"
                                title="Recent browser activity"
                                description="Latest events recorded in the current browser session."
                            >
                                <button type="button" onClick={() => setActiveTab("events")} className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300">
                                    View all
                                    <FiChevronRight size={14} />
                                </button>
                            </SectionHeading>

                            <div className="mt-5 space-y-2">
                                {events.slice(0, 5).length ? (
                                    events.slice(0, 5).map((event) => (
                                        <EventRow
                                            key={event.id}
                                            event={event}
                                        />
                                    ))
                                ) : (
                                    <EmptyState
                                        icon={FiActivity}
                                        title="No recent activity"
                                        description="Events will appear after browser activity is recorded."
                                    />
                                )}
                            </div>
                        </Panel>
                    </div>
                )}

                {activeTab === "sessions" && (
                    <div className="space-y-5">
                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="User management"
                                title="Application sessions"
                                description="Browse sessions received from the backend and inspect their activity."
                            >
                                <button
                                    type="button"
                                    onClick={handleExportUsers}
                                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-cyan-300"
                                >
                                    <FiDownload size={14} />
                                    Export CSV
                                </button>
                            </SectionHeading>

                            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                                <div className="relative flex-1">
                                    <FiSearch
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                                        size={15}
                                    />

                                    <input
                                        type="search"
                                        value={searchQuery}
                                        onChange={(event) =>
                                            setSearchQuery(event.target.value)
                                        }
                                        placeholder="Search by name, email, session or device..."
                                        className="w-full rounded-xl border border-slate-800 bg-[#080f1b] py-3 pl-10 pr-4 text-xs text-white outline-none transition-colors placeholder:text-slate-600 focus:border-cyan-500/50"
                                    />
                                </div>

                                <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#080f1b] px-4 py-3">
                                    <FiUsers size={14} className="text-cyan-400" />

                                    <span className="text-xs text-slate-400">
                                        {filteredUsers.length} results
                                    </span>
                                </div>
                            </div>
                        </Panel>

                        {filteredUsers.length ? (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {filteredUsers.map((user) => (
                                    <UserCard
                                        key={user.sessionId}
                                        user={user}
                                        selected={
                                            selectedUser?.sessionId ===
                                            user.sessionId
                                        }
                                        onClick={() => setSelectedUser(user)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <Panel>
                                <EmptyState
                                    icon={FiUsers}
                                    title="No matching sessions"
                                    description="Try another search query or check whether the backend has returned session records."
                                />
                            </Panel>
                        )}

                        {selectedUser && (
                            <Panel className="p-5">
                                <SectionHeading
                                    eyebrow="Session details"
                                    title={selectedUser.name}
                                    description={`Session identifier: ${selectedUser.sessionId}`}
                                >
                                    <StatusBadge online={selectedUser.online} />
                                </SectionHeading>

                                <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                                    {[
                                        ["Device", selectedUser.device],
                                        ["Role", selectedUser.role],
                                        ["Events", selectedUser.eventCount],
                                        ["Clicks", selectedUser.clicks],
                                        ["Page views", selectedUser.pageViews],
                                        [
                                            "Duration",
                                            formatDuration(selectedUser.durationSeconds)
                                        ],
                                        [
                                            "Started",
                                            formatDate(selectedUser.startedAt)
                                        ],
                                        [
                                            "Last active",
                                            formatTime(selectedUser.lastActive)
                                        ]
                                    ].map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="rounded-xl border border-slate-800 bg-[#0d1727] p-4"
                                        >
                                            <p className="text-[10px] text-slate-500">
                                                {label}
                                            </p>

                                            <p className="mt-2 truncate text-sm font-semibold text-slate-200">
                                                {value}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </Panel>
                        )}
                    </div>
                )}

                {activeTab === "events" && (
                    <div className="space-y-5">
                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="Event analytics"
                                title="Telemetry event monitor"
                                description="Inspect events collected by the current browser session."
                            >
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={handleExportEvents}
                                        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300"
                                    >
                                        <FiDownload size={14} />
                                        Export
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleClearEvents}
                                        className="inline-flex items-center gap-2 rounded-xl border border-red-500/20 px-3 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/10"
                                    >
                                        <FiTrash2 size={14} />
                                        Clear view
                                    </button>
                                </div>
                            </SectionHeading>

                            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                                <div className="rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                    <p className="text-[10px] text-slate-500">
                                        Local events
                                    </p>

                                    <p className="mt-2 text-2xl font-bold text-white">
                                        {events.length}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                    <p className="text-[10px] text-slate-500">
                                        Interactions
                                    </p>

                                    <p className="mt-2 text-2xl font-bold text-white">
                                        {events.filter(
                                            (event) => event.eventType === "click"
                                        ).length}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                    <p className="text-[10px] text-slate-500">
                                        Page views
                                    </p>

                                    <p className="mt-2 text-2xl font-bold text-white">
                                        {events.filter(
                                            (event) => event.eventType === "page_view"
                                        ).length}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                    <p className="text-[10px] text-slate-500">
                                        Collection
                                    </p>

                                    <p className={`mt-2 text-sm font-bold ${
                                        isCollecting
                                            ? "text-emerald-400"
                                            : "text-amber-400"
                                    }`}>
                                        {isCollecting ? "Running" : "Paused"}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                    Event categories
                                </p>

                                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {eventDistribution.map((item) => {
                                        const Icon = item.icon;

                                        const percentage =
                                            item.count / maxEventCount * 100;

                                        return (
                                            <div key={item.type}>
                                                <div className="mb-2 flex items-center justify-between gap-3">
                                                    <div className="flex items-center gap-2">
                                                        <Icon
                                                            size={13}
                                                            style={{ color: item.color }}
                                                        />

                                                        <span className="text-xs text-slate-400">
                                                            {item.label}
                                                        </span>
                                                    </div>

                                                    <span className="text-xs font-semibold text-white">
                                                        {item.count}
                                                    </span>
                                                </div>

                                                <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                                                    <div
                                                        className="h-full rounded-full"
                                                        style={{
                                                            width: `${percentage}%`,
                                                            backgroundColor: item.color
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </Panel>

                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="Event records"
                                title="Activity timeline"
                                description={`${filteredEvents.length} events in the current local buffer.`}
                            />

                            <div className="mt-5 flex flex-wrap gap-2">
                                {[
                                    ["all", "All events"],
                                    ["session_start", "Session start"],
                                    ["click", "Interactions"],
                                    ["page_view", "Page views"],
                                    ["heartbeat", "Heartbeats"],
                                    ["visibility_change", "Visibility"],
                                    ["online", "Online"],
                                    ["offline", "Offline"]
                                ].map(([value, label]) => (
                                    <button
                                        key={value}
                                        type="button"
                                        onClick={() => setEventFilter(value)}
                                        aria-pressed={eventFilter === value}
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
                                {filteredEvents.length ? (
                                    filteredEvents.map((event) => (
                                        <EventRow
                                            key={event.id}
                                            event={event}
                                        />
                                    ))
                                ) : (
                                    <EmptyState
                                        icon={FiActivity}
                                        title="No events available"
                                        description="Events will appear here when browser activity is recorded or when you select another filter."
                                    />
                                )}
                            </div>

                            <div className="mt-5 border-t border-slate-800 pt-4">
                                <p className="text-[10px] leading-5 text-slate-500">
                                    This timeline displays events recorded in
                                    the current browser session. Clearing this
                                    local view does not delete records stored
                                    in MongoDB.
                                </p>
                            </div>
                        </Panel>
                    </div>
                )}

                {activeTab === "system" && (
                    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="Infrastructure"
                                title="Telemetry service"
                                description="Backend endpoints and their current connection state."
                            />

                            <div className="mt-6 space-y-4">
                                <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                                    <div className="flex items-center gap-3">
                                        <FiServer className="text-cyan-400" />

                                        <div>
                                            <p className="text-xs font-semibold text-slate-200">
                                                Sessions endpoint
                                            </p>

                                            <p className="mt-1 text-[10px] text-slate-500">
                                                GET /api/telemetry/sessions
                                            </p>
                                        </div>
                                    </div>

                                    <ApiStatusBadge status={sessionsApiStatus} />
                                </div>

                                <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                                    <div className="flex items-center gap-3">
                                        <FiDatabase className="text-purple-400" />

                                        <div>
                                            <p className="text-xs font-semibold text-slate-200">
                                                Event endpoint
                                            </p>

                                            <p className="mt-1 text-[10px] text-slate-500">
                                                POST /api/telemetry/events
                                            </p>
                                        </div>
                                    </div>

                                    <ApiStatusBadge status={eventsApiStatus} />
                                </div>

                                <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                                    <div className="flex items-center gap-3">
                                        <FiGlobe className="text-emerald-400" />

                                        <div>
                                            <p className="text-xs font-semibold text-slate-200">
                                                Network connection
                                            </p>

                                            <p className="mt-1 text-[10px] text-slate-500">
                                                Browser network status
                                            </p>
                                        </div>
                                    </div>

                                    <StatusBadge online={connection === "Online"} />
                                </div>
                            </div>
                        </Panel>

                        <Panel className="p-5">
                            <SectionHeading
                                eyebrow="Rendering configuration"
                                title="Visualization parameters"
                                description="Technical configuration of the browser-based visualization."
                            />

                            <div className="mt-6 space-y-4">
                                {[
                                    ["Rendering method", "CSS 3D transforms"],
                                    ["User representation", "Session node"],
                                    ["Node selection", "Interactive"],
                                    ["Camera controls", "X / Y rotation"],
                                    ["Session refresh", "15 seconds"],
                                    ["Heartbeat interval", "15 seconds"],
                                    ["Local event buffer", `${MAX_EVENTS} records`],
                                    ["Current device", getDeviceType()]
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

                        <Panel className="p-5 xl:col-span-2">
                            <SectionHeading
                                eyebrow="Application architecture"
                                title="Telemetry data flow"
                                description="Logical sequence of data collection, transmission, storage and visualization."
                            />

                            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
                                <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5 text-center">
                                    <FiMonitor
                                        size={23}
                                        className="mx-auto text-cyan-400"
                                    />

                                    <p className="mt-3 text-xs font-bold text-white">
                                        Browser client
                                    </p>

                                    <p className="mt-2 text-[10px] leading-5 text-slate-500">
                                        Collects page views, clicks and session activity.
                                    </p>
                                </div>

                                <FiArrowDownRight
                                    size={20}
                                    className="mx-auto rotate-[-45deg] text-slate-600 md:rotate-0"
                                />

                                <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5 text-center">
                                    <FiServer
                                        size={23}
                                        className="mx-auto text-purple-400"
                                    />

                                    <p className="mt-3 text-xs font-bold text-white">
                                        Node.js API
                                    </p>

                                    <p className="mt-2 text-[10px] leading-5 text-slate-500">
                                        Processes telemetry requests and session data.
                                    </p>
                                </div>

                                <FiArrowDownRight
                                    size={20}
                                    className="mx-auto rotate-[-45deg] text-slate-600 md:rotate-0"
                                />

                                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5 text-center">
                                    <FiDatabase
                                        size={23}
                                        className="mx-auto text-emerald-400"
                                    />

                                    <p className="mt-3 text-xs font-bold text-white">
                                        MongoDB
                                    </p>

                                    <p className="mt-2 text-[10px] leading-5 text-slate-500">
                                        Stores session and event records.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 rounded-xl border border-slate-800 bg-[#0d1727] p-4">
                                <div className="flex items-start gap-3">
                                    <FiShield
                                        size={17}
                                        className="mt-0.5 shrink-0 text-emerald-400"
                                    />

                                    <div>
                                        <p className="text-xs font-semibold text-slate-200">
                                            Data collection and privacy
                                        </p>

                                        <p className="mt-2 text-[10px] leading-6 text-slate-500">
                                            The component collects technical
                                            interaction events and session
                                            metadata. Passwords, authentication
                                            tokens and form input contents are
                                            not intentionally collected.
                                            Production deployment should use
                                            appropriate access controls,
                                            retention policies and HTTPS.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Panel>
                    </div>
                )}

                <div className="mt-7 grid grid-cols-1 gap-4 rounded-2xl border border-slate-800 bg-[#0b1220] p-5 md:grid-cols-3">
                    <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">
                            Current session ID
                        </p>

                        <p className="mt-2 break-all font-mono text-[10px] text-cyan-300">
                            {sessionId || "Initializing..."}
                        </p>
                    </div>

                    <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">
                            Session duration
                        </p>

                        <p className="mt-2 font-mono text-sm font-bold text-white">
                            {formatDuration(sessionSeconds)}
                        </p>
                    </div>

                    <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">
                            Collection state
                        </p>

                        <div className="mt-2 flex items-center gap-2">
                            <span
                                className={`h-2 w-2 rounded-full ${
                                    isCollecting
                                        ? "bg-emerald-400"
                                        : "bg-amber-400"
                                }`}
                            />

                            <span className="text-xs font-semibold text-slate-300">
                                {isCollecting ? "Collecting events" : "Collection paused"}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="mt-5 flex flex-col gap-2 border-t border-slate-800 pt-5 text-[10px] leading-5 text-slate-600 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        BRAINWAVE / USER NEURAL TELEMETRY
                    </p>

                    <p>
                        Session monitoring · Event analytics · Data visualization
                    </p>
                </div>
            </div>

            {notification && (
                <div
                    role="status"
                    aria-live="polite"
                    className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-slate-700 bg-[#111b2b] px-4 py-3 text-xs text-slate-200"
                >
                    <FiCheckCircle
                        size={17}
                        className="shrink-0 text-emerald-400"
                    />

                    <span>{notification}</span>

                    <button type="button" onClick={() => setNotification("")} aria-label="Dismiss notification" className="ml-2 text-slate-500 hover:text-white">
                        <FiX size={15} />
                    </button>
                </div>
            )}
        </section>
    );
};

export default UserNeuralTelemetryDynamic;