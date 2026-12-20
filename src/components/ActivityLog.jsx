
import React, { useEffect, useMemo, useState } from "react";
import {
    FiActivity,
    FiAlertTriangle,
    FiCheckCircle,
    FiChevronRight,
    FiClock,
    FiCode,
    FiCopy,
    FiDatabase,
    FiDownload,
    FiEye,
    FiFilter,
    FiLayers,
    FiPause,
    FiPlay,
    FiRefreshCw,
    FiSearch,
    FiServer,
    FiShield,
    FiTerminal,
    FiTrash2,
    FiUser,
    FiX,
    FiZap,
    FiCalendar,
    FiMonitor,
    FiHardDrive,
    FiCommand,
} from "react-icons/fi";

const createInitialLogs = () => {
    const now = Date.now();

    const createTime = (minutesAgo) =>
        new Date(now - minutesAgo * 60 * 1000).toISOString();

    return [
        {
            id: "LOG-9855",
            timestamp: createTime(3),
            user: "CyberDev_99",
            action: "POST /api/v2/discussions",
            category: "API",
            ip: "192.168.1.45",
            status: "200 OK",
            severity: "normal",
            payloadSize: "1.2 KB",
            userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/128.0",
            nodeInstance: "worker-node-04",
            description: "Discussion resource successfully created.",
        },
        {
            id: "LOG-9854",
            timestamp: createTime(8),
            user: "NexusMaster",
            action: "AUTH JWT Refresh Token",
            category: "Security",
            ip: "10.0.4.12",
            status: "201 Created",
            severity: "normal",
            payloadSize: "512 B",
            userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
            nodeInstance: "worker-node-02",
            description: "Authentication token was successfully refreshed.",
        },
        {
            id: "LOG-9853",
            timestamp: createTime(14),
            user: "SystemDaemon",
            action: "MongoDB Cluster Heartbeat Sync",
            category: "Database",
            ip: "127.0.0.1",
            status: "Connected",
            severity: "info",
            payloadSize: "240 B",
            userAgent: "Mongoose ODM Driver v8.2",
            nodeInstance: "db-primary-node",
            description: "Database heartbeat synchronization completed.",
        },
        {
            id: "LOG-9852",
            timestamp: createTime(22),
            user: "Guest_Root",
            action: "Failed Login Attempt",
            category: "Security",
            ip: "185.220.101.5",
            status: "401 Unauthorized",
            severity: "high",
            payloadSize: "180 B",
            userAgent: "Mozilla/5.0 (X11; Linux x86_64) TorBrowser",
            nodeInstance: "gateway-proxy-01",
            description: "Authentication request rejected because credentials were invalid.",
        },
        {
            id: "LOG-9851",
            timestamp: createTime(35),
            user: "Admin_Ghost",
            action: "DELETE /api/v2/discussions/all",
            category: "Admin",
            ip: "192.168.1.10",
            status: "200 OK",
            severity: "critical",
            payloadSize: "3.4 KB",
            userAgent: "BrainwaveAdminClient/2.4 Desktop",
            nodeInstance: "worker-node-01",
            description: "Administrative deletion operation recorded in the audit log.",
        },
        {
            id: "LOG-9850",
            timestamp: createTime(48),
            user: "Player_Alpha",
            action: "GET /api/v2/leaderboards",
            category: "API",
            ip: "178.150.21.90",
            status: "200 OK",
            severity: "normal",
            payloadSize: "4.8 KB",
            userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0",
            nodeInstance: "worker-node-03",
            description: "Leaderboard data successfully retrieved.",
        },
        {
            id: "LOG-9849",
            timestamp: createTime(65),
            user: "SystemDaemon",
            action: "CORS Middleware Policy Handshake",
            category: "Security",
            ip: "127.0.0.1",
            status: "204 No Content",
            severity: "info",
            payloadSize: "0 B",
            userAgent: "Node.js Express Framework",
            nodeInstance: "gateway-proxy-02",
            description: "Cross-origin request policy validation completed.",
        },
        {
            id: "LOG-9848",
            timestamp: createTime(90),
            user: "Moderator_X",
            action: "PUT /api/v2/rules/update",
            category: "Admin",
            ip: "192.168.1.55",
            status: "200 OK",
            severity: "normal",
            payloadSize: "890 B",
            userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
            nodeInstance: "worker-node-01",
            description: "Moderation configuration was updated.",
        },
        {
            id: "LOG-9847",
            timestamp: createTime(130),
            user: "Unknown_Bot",
            action: "POST /api/v2/auth/login",
            category: "Security",
            ip: "45.154.255.88",
            status: "429 Too Many Requests",
            severity: "high",
            payloadSize: "320 B",
            userAgent: "python-requests/2.31.0",
            nodeInstance: "gateway-proxy-01",
            description: "Request rate limit exceeded. Authentication request rejected.",
        },
        {
            id: "LOG-9846",
            timestamp: createTime(180),
            user: "CyberDev_99",
            action: "GET /api/v2/telemetry/stream",
            category: "API",
            ip: "192.168.1.45",
            status: "200 OK",
            severity: "normal",
            payloadSize: "12.5 KB",
            userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/128.0",
            nodeInstance: "worker-node-04",
            description: "Telemetry stream data successfully retrieved.",
        },
        {
            id: "LOG-9845",
            timestamp: createTime(240),
            user: "SystemDaemon",
            action: "Database Index Verification",
            category: "Database",
            ip: "127.0.0.1",
            status: "Connected",
            severity: "info",
            payloadSize: "640 B",
            userAgent: "Mongoose ODM Driver v8.2",
            nodeInstance: "db-primary-node",
            description: "Database indexes passed the verification process.",
        },
        {
            id: "LOG-9844",
            timestamp: createTime(310),
            user: "Moderator_X",
            action: "User Permission Update",
            category: "Admin",
            ip: "192.168.1.55",
            status: "200 OK",
            severity: "normal",
            payloadSize: "1.1 KB",
            userAgent: "BrainwaveAdminClient/2.4 Desktop",
            nodeInstance: "worker-node-02",
            description: "User access permissions were updated.",
        },
    ];
};

const FILTERS = [
    { id: "all", label: "All events", icon: FiLayers },
    { id: "normal", label: "Normal", icon: FiCheckCircle },
    { id: "info", label: "Information", icon: FiActivity },
    { id: "high", label: "High priority", icon: FiAlertTriangle },
    { id: "critical", label: "Critical", icon: FiShield },
    { id: "API", label: "API", icon: FiCode },
    { id: "Security", label: "Security", icon: FiShield },
    { id: "Database", label: "Database", icon: FiDatabase },
    { id: "Admin", label: "Administration", icon: FiUser },
];

const severityConfig = {
    normal: {
        label: "Normal",
        text: "text-emerald-300",
        background: "bg-emerald-400/10",
        border: "border-emerald-400/20",
        dot: "bg-emerald-400",
    },
    info: {
        label: "Info",
        text: "text-cyan-300",
        background: "bg-cyan-400/10",
        border: "border-cyan-400/20",
        dot: "bg-cyan-400",
    },
    high: {
        label: "High",
        text: "text-rose-300",
        background: "bg-rose-400/10",
        border: "border-rose-400/20",
        dot: "bg-rose-400",
    },
    critical: {
        label: "Critical",
        text: "text-amber-300",
        background: "bg-amber-400/10",
        border: "border-amber-400/20",
        dot: "bg-amber-400",
    },
};

const categoryConfig = {
    API: "border-violet-400/20 bg-violet-400/10 text-violet-300",
    Security: "border-rose-400/20 bg-rose-400/10 text-rose-300",
    Database: "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
    Admin: "border-amber-400/20 bg-amber-400/10 text-amber-300",
};

const formatDate = (value) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Unknown date";
    }

    return date.toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
};

const formatTime = (value) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "--:--:--";
    }

    return date.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
};

const isSuccessful = (status) => {
    const value = String(status || "").toLowerCase();

    return (
        value.startsWith("200") ||
        value.startsWith("201") ||
        value.startsWith("204") ||
        value === "connected"
    );
};

const downloadFile = (content, filename, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
};

const escapeCSV = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

const ActivityLog = () => {
    const [logs, setLogs] = useState(createInitialLogs);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedLogId, setSelectedLogId] = useState("LOG-9855");
    const [isAutoRefresh, setIsAutoRefresh] = useState(false);
    const [timeRange, setTimeRange] = useState("all");
    const [showFilters, setShowFilters] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [copyMessage, setCopyMessage] = useState("");

    const selectedLog =
        logs.find((log) => log.id === selectedLogId) || null;

    useEffect(() => {
        const handleKeyboard = (event) => {
            if (event.key === "Escape") {
                setSelectedLogId(null);
                setShowFilters(false);
            }

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {
                event.preventDefault();
                document.getElementById("activity-search")?.focus();
            }
        };

        window.addEventListener("keydown", handleKeyboard);

        return () => {
            window.removeEventListener("keydown", handleKeyboard);
        };
    }, []);

    useEffect(() => {
        if (!isAutoRefresh) return undefined;

        const interval = window.setInterval(() => {
            setLastUpdated(new Date());
        }, 12000);

        return () => window.clearInterval(interval);
    }, [isAutoRefresh]);

    const filteredLogs = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        const now = Date.now();

        return logs.filter((log) => {
            const matchesFilter =
                filter === "all" ||
                log.severity === filter ||
                log.category === filter;

            const timestamp = new Date(log.timestamp).getTime();

            let matchesTime = true;

            if (timeRange !== "all" && !Number.isNaN(timestamp)) {
                const ranges = {
                    "1h": 60 * 60 * 1000,
                    "24h": 24 * 60 * 60 * 1000,
                    "7d": 7 * 24 * 60 * 60 * 1000,
                };

                matchesTime =
                    now - timestamp <= ranges[timeRange] &&
                    timestamp <= now;
            }

            const searchableValues = [
                log.id,
                log.user,
                log.action,
                log.ip,
                log.nodeInstance,
                log.category,
                log.status,
                log.description,
                log.userAgent,
            ];

            const matchesSearch =
                !query ||
                searchableValues.some((value) =>
                    String(value || "").toLowerCase().includes(query)
                );

            return matchesFilter && matchesTime && matchesSearch;
        });
    }, [logs, filter, searchQuery, timeRange]);

    const stats = useMemo(() => {
        const total = filteredLogs.length;

        const critical = filteredLogs.filter((log) => log.severity === "critical" || log.severity === "high").length;

        const security = filteredLogs.filter((log) => log.category === "Security").length;

        const successful = filteredLogs.filter((log) => isSuccessful(log.status)).length;

        const successRate = total > 0 ? Math.round((successful / total) * 100) : 0;

        return {
            total,
            critical,
            security,
            successful,
            successRate,
        };
    }, [filteredLogs]);

    const categoryStats = useMemo(() => {
        const categories = ["API", "Security", "Database", "Admin"];

        return categories.map((category) => ({
            category,
            count: filteredLogs.filter(
                (log) => log.category === category
            ).length,
        }));
    }, [filteredLogs]);

    const handleRefresh = () => {
        setLogs((previous) =>
            [...previous].sort(
                (a, b) =>
                    new Date(b.timestamp).getTime() -
                    new Date(a.timestamp).getTime()
            )
        );

        setLastUpdated(new Date());
    };

    const handleClearLogs = () => {
        const confirmed = window.confirm(
            "Clear all events from the current local activity buffer?"
        );

        if (!confirmed) return;

        setLogs([]);
        setSelectedLogId(null);
    };

    const handleExportCSV = () => {
        if (filteredLogs.length === 0) return;

        const headers = [
            "ID",
            "Timestamp",
            "User",
            "Action",
            "Category",
            "IP Address",
            "Status",
            "Severity",
            "Payload Size",
            "User Agent",
            "Node Instance",
            "Description",
        ];

        const rows = filteredLogs.map((log) => [
            log.id,
            log.timestamp,
            log.user,
            log.action,
            log.category,
            log.ip,
            log.status,
            log.severity,
            log.payloadSize,
            log.userAgent,
            log.nodeInstance,
            log.description,
        ]);

        const csv = [
            headers.map(escapeCSV).join(","),
            ...rows.map((row) =>
                row.map(escapeCSV).join(",")
            ),
        ].join("\n");

        downloadFile(
            "\uFEFF" + csv,
            "brainwave-activity-report.csv",
            "text/csv;charset=utf-8;"
        );
    };

    const handleExportJSON = (log) => {
        if (!log) return;

        downloadFile(
            JSON.stringify(log, null, 4),
            `${log.id}.json`,
            "application/json"
        );
    };

    const handleCopy = async (value) => {
        try {
            await navigator.clipboard.writeText(String(value));

            setCopyMessage("Copied to clipboard");

            window.setTimeout(() => {
                setCopyMessage("");
            }, 1800);
        } catch (error) {
            console.error("Clipboard operation failed:", error);
            setCopyMessage("Copy unavailable");
        }
    };

    const resetFilters = () => {
        setFilter("all");
        setSearchQuery("");
        setTimeRange("all");
    };

    const metricCards = [
        {
            label: "Total events",
            value: stats.total,
            description: "Events in current view",
            icon: FiActivity,
            color: "text-violet-300",
            iconBackground: "bg-violet-400/10",
            footer: "Activity volume",
        },
        {
            label: "Priority alerts",
            value: stats.critical,
            description: "High and critical severity",
            icon: FiAlertTriangle,
            color: "text-rose-300",
            iconBackground: "bg-rose-400/10",
            footer: "Requires attention",
        },
        {
            label: "Security events",
            value: stats.security,
            description: "Access and authentication",
            icon: FiShield,
            color: "text-cyan-300",
            iconBackground: "bg-cyan-400/10",
            footer: "Security monitoring",
        },
        {
            label: "Success rate",
            value: `${stats.successRate}%`,
            description: `${stats.successful} successful operations`,
            icon: FiCheckCircle,
            color: "text-emerald-300",
            iconBackground: "bg-emerald-400/10",
            footer: "Request health",
        },
    ];

    const maxCategoryCount = Math.max(
        ...categoryStats.map((item) => item.count),
        1
    );

    return (
        <section id="activity-log-comprehensive" className="relative min-h-screen overflow-hidden bg-[#080910] px-4 pb-24 pt-28 text-white sm:px-6 md:px-8 md:pt-32 lg:px-12">

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/[0.08] blur-[150px]" />
                <div className="absolute -right-40 top-[35rem] h-96 w-96 rounded-full bg-cyan-500/[0.06] blur-[150px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.018)_1px,transparent_1px)] bg-[size:64px_64px]" />
            </div>

            <div className="relative mx-auto max-w-[1480px]">

                <div className="mb-9 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-[#11121c]/90 px-5 py-4">
                    <div className="flex flex-wrap items-center gap-5">

                        <div className="flex items-center gap-2.5">
                            <span
                                className={`h-2 w-2 rounded-full ${
                                    isAutoRefresh ? "animate-pulse bg-emerald-400" : "bg-amber-400"
                                }`}
                            />

                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-gray-300">
                                {isAutoRefresh ? "Monitoring enabled" : "Manual monitoring"}
                            </span>
                        </div>

                        <span className="hidden h-4 w-px bg-white/10 sm:block" />

                        <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500">
                            <FiServer className="text-violet-400" />
                            BRAINWAVE CORE
                            <span className="text-violet-300">v2.4</span>
                        </div>

                        <span className="hidden h-4 w-px bg-white/10 sm:block" />

                        <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500">
                            <FiDatabase className="text-cyan-400" />
                            LOCAL AUDIT BUFFER
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                        <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/20 px-3 py-2">
                            <FiClock className="text-gray-500" />

                            <span className="font-mono text-[9px] text-gray-500">
                                UPDATED
                            </span>

                            <span className="font-mono text-[10px] text-gray-300">
                                {formatTime(lastUpdated)}
                            </span>
                        </div>

                        <button
                            onClick={() =>
                                setIsAutoRefresh((value) => !value)
                            }
                            aria-pressed={isAutoRefresh}
                            className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-[10px] font-bold transition ${
                                isAutoRefresh
                                    ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                                    : "border-white/10 bg-white/[0.03] text-gray-400 hover:text-white"
                            }`}
                        >
                            {isAutoRefresh ? <FiPause /> : <FiPlay />}
                            {isAutoRefresh ? "PAUSE" : "AUTO UPDATE"}
                        </button>
                    </div>
                </div>

                <header className="mb-10">

                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.08] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-violet-300">
                            <FiCommand />
                            Brainwave Intelligence
                        </span>

                        <span className="rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-amber-300">
                            Demonstration dataset
                        </span>
                    </div>

                    <div className="flex flex-col justify-between gap-7 xl:flex-row xl:items-end">

                        <div>
                            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                Administration / System monitoring / Audit
                            </p>

                            <h1 className="max-w-4xl text-4xl font-black tracking-tight sm:text-5xl lg:text-[3.5rem]">
                                Activity
                                <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
                                    {" "}Intelligence Center
                                </span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
                                Centralized activity monitoring for application
                                operations, administrative actions, database
                                events and security-related activity.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={handleRefresh}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-xs font-semibold text-gray-300 transition hover:border-violet-400/30 hover:text-white"
                            >
                                <FiRefreshCw />
                                Refresh view
                            </button>

                            <button
                                onClick={handleExportCSV}
                                disabled={filteredLogs.length === 0}
                                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiDownload />
                                Export report
                            </button>
                        </div>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.06] pt-5 font-mono text-[9px] uppercase tracking-[0.13em] text-gray-500">
                        <span className="flex items-center gap-2">
                            <FiActivity className="text-violet-400" />
                            Event intelligence
                        </span>

                        <span className="flex items-center gap-2">
                            <FiShield className="text-rose-400" />
                            Security audit
                        </span>

                        <span className="flex items-center gap-2">
                            <FiDatabase className="text-cyan-400" />
                            Database activity
                        </span>

                        <span className="flex items-center gap-2">
                            <FiLayers className="text-emerald-400" />
                            System operations
                        </span>
                    </div>
                </header>

                <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    {metricCards.map((metric) => {
                        const Icon = metric.icon;

                        return (
                            <article
                                key={metric.label}
                                className="group rounded-2xl border border-white/[0.07] bg-[#11121c] p-5 transition duration-300 hover:border-violet-400/25"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-xs font-medium text-gray-500">
                                            {metric.label}
                                        </p>

                                        <p className="mt-3 text-3xl font-black tracking-tight text-white">
                                            {metric.value}
                                        </p>
                                    </div>

                                    <div
                                        className={`rounded-xl border border-white/[0.05] p-3 ${metric.iconBackground} ${metric.color}`}
                                    >
                                        <Icon className="text-xl" />
                                    </div>
                                </div>

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-[10px] text-gray-500">
                                        {metric.description}
                                    </span>

                                    <span className={`text-[9px] font-bold ${metric.color}`}>
                                        {metric.footer}
                                    </span>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className="mb-8 grid gap-5 lg:grid-cols-[1.35fr_1fr]">

                    <article className="rounded-2xl border border-white/[0.07] bg-[#11121c] p-5 sm:p-6">

                        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl border border-violet-400/20 bg-violet-400/10 p-3 text-violet-300">
                                    <FiLayers />
                                </div>

                                <div>
                                    <h2 className="text-sm font-bold text-white">
                                        Event distribution
                                    </h2>

                                    <p className="mt-1 text-[10px] text-gray-500">
                                        Events grouped by category
                                    </p>
                                </div>
                            </div>

                            <span className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2 font-mono text-[9px] text-gray-400">
                                {stats.total} RECORDS
                            </span>
                        </div>

                        <div className="space-y-6">
                            {categoryStats.map((item) => {
                                const percentage = stats.total > 0 ? (item.count / stats.total) * 100 : 0;

                                const barColors = {
                                    API: "bg-violet-400",
                                    Security: "bg-rose-400",
                                    Database: "bg-cyan-400",
                                    Admin: "bg-amber-400",
                                };

                                return (
                                    <div key={item.category}>
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className="text-xs font-semibold text-gray-300">
                                                {item.category}
                                            </span>

                                            <span className="font-mono text-[10px] text-gray-500">
                                                {item.count} events · {Math.round(percentage)}%
                                            </span>
                                        </div>

                                        <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
                                            <div
                                                className={`h-full rounded-full transition-all duration-500 ${barColors[item.category]}`}
                                                style={{
                                                    width: `${(item.count / maxCategoryCount) * 100}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </article>

                    <article className="rounded-2xl border border-white/[0.07] bg-[#11121c] p-5 sm:p-6">

                        <div className="mb-7 flex items-center gap-3">
                            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-300">
                                <FiMonitor />
                            </div>

                            <div>
                                <h2 className="text-sm font-bold text-white">
                                    Operational overview
                                </h2>

                                <p className="mt-1 text-[10px] text-gray-500">
                                    Current event buffer statistics
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">

                            <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                <FiCheckCircle className="mb-3 text-lg text-emerald-400" />

                                <p className="text-2xl font-black text-white">
                                    {stats.successful}
                                </p>

                                <p className="mt-1 text-[10px] text-gray-500">
                                    Successful events
                                </p>
                            </div>

                            <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                <FiAlertTriangle className="mb-3 text-lg text-rose-400" />

                                <p className="text-2xl font-black text-white">
                                    {stats.critical}
                                </p>

                                <p className="mt-1 text-[10px] text-gray-500">
                                    Priority alerts
                                </p>
                            </div>

                            <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                <FiDatabase className="mb-3 text-lg text-cyan-400" />

                                <p className="text-2xl font-black text-white">
                                    {categoryStats.find(
                                        (item) => item.category === "Database"
                                    )?.count || 0}
                                </p>

                                <p className="mt-1 text-[10px] text-gray-500">
                                    Database events
                                </p>
                            </div>

                            <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                <FiShield className="mb-3 text-lg text-violet-400" />

                                <p className="text-2xl font-black text-white">
                                    {stats.security}
                                </p>

                                <p className="mt-1 text-[10px] text-gray-500">
                                    Security records
                                </p>
                            </div>
                        </div>
                    </article>
                </div>

                <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_370px]">

                    <main className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#11121c]">

                        <div className="border-b border-white/[0.06] p-5 sm:p-6">

                            <div className="flex flex-wrap items-center justify-between gap-4">

                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl border border-violet-400/20 bg-violet-400/10 p-3 text-violet-300">
                                        <FiTerminal className="text-lg" />
                                    </div>

                                    <div>
                                        <h2 className="text-sm font-bold text-white">
                                            Activity event stream
                                        </h2>

                                        <p className="mt-1 text-[10px] text-gray-500">
                                            Application and infrastructure records
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/20 px-3 py-2">
                                    <span
                                        className={`h-1.5 w-1.5 rounded-full ${
                                            isAutoRefresh ? "animate-pulse bg-emerald-400" : "bg-amber-400"
                                        }`}
                                    />

                                    <span className="font-mono text-[9px] font-bold text-gray-400">
                                        {isAutoRefresh ? "AUTO UPDATE ON" : "MANUAL MODE"}
                                    </span>
                                </div>
                            </div>

                            <div className="relative mt-6">
                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                                <input
                                    id="activity-search"
                                    type="text"
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(event.target.value)
                                    }
                                    placeholder="Search by ID, user, IP address, action or node..."
                                    className="w-full rounded-xl border border-white/[0.08] bg-[#090a12] py-3.5 pl-11 pr-12 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-violet-400/40 focus:ring-2 focus:ring-violet-500/10"
                                />

                                <span className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 font-mono text-[9px] text-gray-600 sm:block">
                                    CTRL + K
                                </span>

                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        aria-label="Clear search"
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white sm:right-24"
                                    >
                                        <FiX />
                                    </button>
                                )}
                            </div>

                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

                                <div className="flex items-center gap-2">
                                    <FiFilter className="text-violet-400" />

                                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                        Filters
                                    </span>

                                    <button
                                        onClick={() => setShowFilters((value) => !value)}
                                        className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[10px] font-semibold text-gray-400 transition hover:text-white"
                                    >
                                        {showFilters ? "Hide filters" : "Show filters"}
                                    </button>
                                </div>

                                <div className="flex items-center gap-2">
                                    <FiCalendar className="text-gray-500" />

                                    <select
                                        value={timeRange}
                                        onChange={(event) =>
                                            setTimeRange(event.target.value)
                                        }
                                        className="rounded-lg border border-white/[0.08] bg-[#090a12] px-3 py-2 text-[10px] text-gray-300 outline-none focus:border-violet-400/40"
                                        aria-label="Select time range"
                                    >
                                        <option value="all">All time</option>
                                        <option value="1h">Last hour</option>
                                        <option value="24h">Last 24 hours</option>
                                        <option value="7d">Last 7 days</option>
                                    </select>
                                </div>
                            </div>

                            {showFilters && (
                                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.05] pt-4">
                                    {FILTERS.map((item) => {
                                        const Icon = item.icon;
                                        const active = filter === item.id;

                                        return (
                                            <button
                                                key={item.id}
                                                onClick={() => setFilter(item.id)}
                                                aria-pressed={active}
                                                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-[10px] font-semibold transition ${
                                                    active
                                                        ? "border-violet-400/40 bg-violet-400/10 text-violet-200"
                                                        : "border-white/[0.06] bg-white/[0.02] text-gray-500 hover:border-white/20 hover:text-gray-200"
                                                }`}
                                            >
                                                <Icon />
                                                {item.label}
                                            </button>
                                        );
                                    })}

                                    <button
                                        onClick={resetFilters}
                                        className="rounded-lg px-3 py-2 text-[10px] font-semibold text-gray-500 transition hover:text-rose-300"
                                    >
                                        Reset all
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.05] bg-black/10 px-5 py-3 sm:px-6">
                            <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
                                Showing {filteredLogs.length} of {logs.length} events
                            </span>

                            <button onClick={handleClearLogs} disabled={logs.length === 0} className="flex items-center gap-2 text-[10px] font-semibold text-gray-500 transition hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-30">
                                <FiTrash2 />
                                Clear local buffer
                            </button>
                        </div>

                        <div className="max-h-[820px] overflow-y-auto">

                            {filteredLogs.length > 0 ? (
                                <div className="divide-y divide-white/[0.045]">

                                    {filteredLogs.map((log) => {
                                        const severity =
                                            severityConfig[log.severity] ||
                                            severityConfig.info;

                                        const isSelected =
                                            selectedLogId === log.id;

                                        const categoryStyle =
                                            categoryConfig[log.category] ||
                                            categoryConfig.API;

                                        return (
                                            <button
                                                key={log.id}
                                                onClick={() =>
                                                    setSelectedLogId(log.id)
                                                }
                                                aria-pressed={isSelected}
                                                className={`group relative block w-full p-5 text-left transition sm:px-6 ${
                                                    isSelected
                                                        ? "bg-violet-500/[0.075]"
                                                        : "hover:bg-white/[0.025]"
                                                }`}
                                            >
                                                {isSelected && (
                                                    <span className="absolute bottom-0 left-0 top-0 w-[3px] bg-violet-400" />
                                                )}

                                                <div className="flex items-start gap-4">

                                                    <div
                                                        className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${severity.background} ${severity.border} ${severity.text}`}
                                                    >
                                                        {log.category === "Database" ? (
                                                            <FiDatabase />
                                                        ) : log.category === "Security" ? (
                                                            <FiShield />
                                                        ) : log.category === "Admin" ? (
                                                            <FiUser />
                                                        ) : (
                                                            <FiActivity />
                                                        )}
                                                    </div>

                                                    <div className="min-w-0 flex-1">

                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="font-mono text-[10px] font-bold text-violet-300">
                                                                {log.id}
                                                            </span>

                                                            <span
                                                                className={`rounded-md border px-2 py-1 text-[9px] font-bold uppercase ${severity.background} ${severity.border} ${severity.text}`}
                                                            >
                                                                {severity.label}
                                                            </span>

                                                            <span
                                                                className={`rounded-md border px-2 py-1 text-[9px] font-semibold ${categoryStyle}`}
                                                            >
                                                                {log.category}
                                                            </span>
                                                        </div>

                                                        <h3 className="mt-2 break-words font-mono text-xs font-semibold leading-6 text-gray-200 transition group-hover:text-white">
                                                            {log.action}
                                                        </h3>

                                                        <p className="mt-1 line-clamp-2 text-[10px] leading-5 text-gray-500">
                                                            {log.description}
                                                        </p>

                                                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-gray-500">

                                                            <span className="flex items-center gap-1.5">
                                                                <FiUser className="text-violet-400" />
                                                                {log.user}
                                                            </span>

                                                            <span className="flex items-center gap-1.5">
                                                                <FiClock className="text-cyan-400" />
                                                                {formatTime(log.timestamp)}
                                                            </span>

                                                            <span className="font-mono">
                                                                {log.ip}
                                                            </span>
                                                        </div>

                                                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                                                            <span className="font-mono text-[9px] text-gray-600">
                                                                NODE: {log.nodeInstance}
                                                            </span>

                                                            <span
                                                                className={`flex items-center gap-1.5 text-[9px] font-bold ${
                                                                    isSuccessful(log.status)
                                                                        ? "text-emerald-300"
                                                                        : "text-rose-300"
                                                                }`}
                                                            >
                                                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                                                {log.status}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <FiChevronRight
                                                        className={`mt-2 shrink-0 transition ${
                                                            isSelected
                                                                ? "text-violet-300"
                                                                : "text-gray-700 group-hover:text-cyan-300"
                                                        }`}
                                                    />
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="px-6 py-24 text-center">

                                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/[0.07] text-2xl text-violet-300">
                                        <FiSearch />
                                    </div>

                                    <h3 className="text-sm font-bold text-gray-200">
                                        No events found
                                    </h3>

                                    <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-gray-500">
                                        No activity records match the selected
                                        filters or search criteria.
                                    </p>

                                    <button
                                        onClick={resetFilters}
                                        className="mt-5 rounded-lg border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-semibold text-violet-300 transition hover:bg-violet-400/20"
                                    >
                                        Reset filters
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-black/10 px-5 py-4 sm:px-6">
                            <span className="font-mono text-[9px] text-gray-600">
                                BRAINWAVE / ACTIVITY MONITOR
                            </span>

                            <span className="font-mono text-[9px] text-gray-500">
                                BUFFER: {logs.length} RECORDS
                            </span>
                        </div>
                    </main>

                    <aside className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#11121c] xl:sticky xl:top-28">

                        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-5">

                            <div className="flex items-center gap-3">
                                <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-2.5 text-cyan-300">
                                    <FiEye />
                                </div>

                                <div>
                                    <h2 className="text-sm font-bold text-white">
                                        Event inspector
                                    </h2>

                                    <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-gray-500">
                                        Record information
                                    </p>
                                </div>
                            </div>

                            {selectedLog && (
                                <button
                                    onClick={() => setSelectedLogId(null)}
                                    aria-label="Close event inspector"
                                    className="rounded-lg border border-white/[0.07] p-2 text-gray-500 transition hover:border-rose-400/30 hover:text-rose-300"
                                >
                                    <FiX />
                                </button>
                            )}
                        </div>

                        {selectedLog ? (
                            <div className="p-5">

                                <div className="mb-6 rounded-xl border border-violet-400/15 bg-gradient-to-br from-violet-500/[0.10] to-cyan-500/[0.035] p-5">

                                    <div className="mb-4 flex items-center justify-between gap-3">
                                        <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
                                            Selected record
                                        </span>

                                        <span
                                            className={`rounded-md border px-2 py-1 text-[9px] font-bold uppercase ${
                                                (severityConfig[selectedLog.severity] ||
                                                    severityConfig.info).background
                                            } ${
                                                (severityConfig[selectedLog.severity] ||
                                                    severityConfig.info).border
                                            } ${
                                                (severityConfig[selectedLog.severity] ||
                                                    severityConfig.info).text
                                            }`}
                                        >
                                            {selectedLog.severity}
                                        </span>
                                    </div>

                                    <h3 className="break-all font-mono text-xl font-black text-violet-300">
                                        {selectedLog.id}
                                    </h3>

                                    <p className="mt-3 break-words font-mono text-xs leading-6 text-gray-300">
                                        {selectedLog.action}
                                    </p>
                                </div>

                                <div className="mb-6">

                                    <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
                                        Event metadata
                                    </h3>

                                    <div className="divide-y divide-white/[0.05]">

                                        {[
                                            ["Timestamp", formatDate(selectedLog.timestamp)],
                                            ["User entity", selectedLog.user],
                                            ["Category", selectedLog.category],
                                            ["Client IP", selectedLog.ip],
                                            ["Execution status", selectedLog.status],
                                            ["Payload size", selectedLog.payloadSize],
                                            ["Node instance", selectedLog.nodeInstance],
                                        ].map(([label, value]) => (
                                            <div
                                                key={label}
                                                className="flex items-start justify-between gap-3 py-3"
                                            >
                                                <span className="shrink-0 text-[10px] text-gray-500">
                                                    {label}
                                                </span>

                                                <span className="break-all text-right font-mono text-[10px] text-gray-200">
                                                    {value}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mb-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                                    <div className="mb-2 flex items-center gap-2">
                                        <FiActivity className="text-violet-400" />

                                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                            Event description
                                        </span>
                                    </div>

                                    <p className="text-xs leading-6 text-gray-400">
                                        {selectedLog.description}
                                    </p>
                                </div>

                                <div className="mb-6">

                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
                                            Client user agent
                                        </h3>

                                        <button
                                            onClick={() =>
                                                handleCopy(selectedLog.userAgent)
                                            }
                                            aria-label="Copy user agent"
                                            className="text-gray-500 transition hover:text-cyan-300"
                                        >
                                            <FiCopy />
                                        </button>
                                    </div>

                                    <div className="break-all rounded-xl border border-cyan-400/10 bg-[#090a12] p-4 font-mono text-[10px] leading-6 text-cyan-200/70">
                                        {selectedLog.userAgent}
                                    </div>
                                </div>

                                <div className="mb-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">

                                    <div className="mb-3 flex items-center gap-2 text-gray-400">
                                        <FiServer className="text-violet-400" />

                                        <span className="text-[10px] font-bold uppercase tracking-wider">
                                            Node execution
                                        </span>
                                    </div>

                                    <p className="font-mono text-xs text-cyan-300">
                                        {selectedLog.nodeInstance}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between">
                                        <span className="text-[10px] text-gray-500">
                                            Payload transfer
                                        </span>

                                        <span className="font-mono text-[10px] text-gray-300">
                                            {selectedLog.payloadSize}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">

                                    <button
                                        onClick={() =>
                                            handleExportJSON(selectedLog)
                                        }
                                        className="flex items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-violet-400/10 px-3 py-3 text-[10px] font-bold text-violet-300 transition hover:bg-violet-400/20"
                                    >
                                        <FiDownload />
                                        Export JSON
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleCopy(selectedLog.id)
                                        }
                                        className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-3 text-[10px] font-bold text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                                    >
                                        <FiCopy />
                                        Copy ID
                                    </button>
                                </div>

                                {copyMessage && (
                                    <p className="mt-3 text-center text-[10px] text-emerald-300">
                                        {copyMessage}
                                    </p>
                                )}
                            </div>
                        ) : (
                            <div className="flex min-h-[450px] flex-col items-center justify-center px-8 py-12 text-center">

                                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.05] text-2xl text-cyan-300/70">
                                    <FiEye />
                                </div>

                                <h3 className="text-sm font-bold text-gray-300">
                                    No event selected
                                </h3>

                                <p className="mt-2 max-w-[220px] text-xs leading-6 text-gray-500">
                                    Select an event from the activity stream
                                    to inspect its metadata and execution details.
                                </p>

                                <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-gray-600">
                                    <FiActivity className="text-violet-400" />
                                    Awaiting selection
                                </div>
                            </div>
                        )}
                    </aside>
                </div>

                <section className="mt-10">

                    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-violet-400">
                                Infrastructure monitoring
                            </p>

                            <h2 className="text-xl font-bold text-white">
                                Activity monitoring architecture
                            </h2>

                            <p className="mt-2 max-w-2xl text-xs leading-6 text-gray-500">
                                Main application layers responsible for
                                collecting, processing and presenting system
                                activity information.
                            </p>
                        </div>

                        <span className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-gray-400">
                            System overview
                        </span>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">

                        {[
                            {
                                title: "Application layer",
                                subtitle: "React / JavaScript",
                                description:
                                    "Provides the monitoring interface, event filtering, record inspection and report export functionality.",
                                icon: FiMonitor,
                                color: "text-violet-300",
                                border: "border-violet-400/20",
                                background: "bg-violet-400/10",
                            },
                            {
                                title: "Backend processing",
                                subtitle: "Node.js / Express",
                                description:
                                    "Handles application requests, business logic, API operations and server-side event processing.",
                                icon: FiServer,
                                color: "text-cyan-300",
                                border: "border-cyan-400/20",
                                background: "bg-cyan-400/10",
                            },
                            {
                                title: "Data persistence",
                                subtitle: "MongoDB / Mongoose",
                                description:
                                    "Provides structured data storage, database queries, document management and persistence.",
                                icon: FiHardDrive,
                                color: "text-emerald-300",
                                border: "border-emerald-400/20",
                                background: "bg-emerald-400/10",
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <article key={item.title} className="rounded-2xl border border-white/[0.07] bg-[#11121c] p-6 transition duration-300 hover:border-violet-400/25">
                                    <div
                                        className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border ${item.border} ${item.background} ${item.color}`}
                                    >
                                        <Icon className="text-xl" />
                                    </div>

                                    <span
                                        className={`font-mono text-[9px] uppercase tracking-widest ${item.color}`}
                                    >
                                        {item.subtitle}
                                    </span>

                                    <h3 className="mt-2 text-sm font-bold text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-xs leading-6 text-gray-500">
                                        {item.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.025] p-5 sm:flex-row sm:items-start">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.07] text-cyan-300">
                        <FiShield />
                    </div>

                    <div>
                        <h3 className="text-xs font-bold text-gray-200">
                            Audit data and demonstration mode
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-gray-500">
                            This page currently uses a local demonstration
                            dataset to illustrate the activity monitoring
                            interface. The displayed records are not verified
                            production audit events and are not automatically
                            persisted to MongoDB. Connect the event collection
                            to the backend to use real application audit data.
                        </p>
                    </div>
                </div>

                <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6">

                    <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-gray-600">
                        <FiZap className="text-violet-400" />
                        Brainwave Activity Intelligence
                    </div>

                    <div className="font-mono text-[9px] text-gray-600">
                        LOCAL BUFFER: {logs.length} / 100
                    </div>
                </footer>
            </div>
        </section>
    );
};

export default ActivityLog;