
import React, { useEffect, useMemo, useState } from "react";
import {
    FiActivity,
    FiAlertTriangle,
    FiArrowDownRight,
    FiArrowUpRight,
    FiCheckCircle,
    FiChevronRight,
    FiClock,
    FiCode,
    FiDatabase,
    FiDownload,
    FiEye,
    FiFilter,
    FiGlobe,
    FiLayers,
    FiRefreshCw,
    FiSearch,
    FiServer,
    FiShield,
    FiTerminal,
    FiTrash2,
    FiUser,
    FiX,
    FiZap,
    FiPause,
    FiPlay,
    FiCopy,
} from "react-icons/fi";

const INITIAL_LOGS = [
    {
        id: "LOG-9855",
        timestamp: "2026-10-14 15:12:40",
        user: "CyberDev_99",
        action: "POST /api/v2/discussions",
        category: "API",
        ip: "192.168.1.45",
        status: "200 OK",
        severity: "normal",
        payloadSize: "1.2 KB",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/128.0",
        nodeInstance: "worker-node-04",
    },
    {
        id: "LOG-9854",
        timestamp: "2026-10-14 15:10:02",
        user: "NexusMaster",
        action: "AUTH JWT Refresh Token",
        category: "Security",
        ip: "10.0.4.12",
        status: "201 Created",
        severity: "normal",
        payloadSize: "512 B",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        nodeInstance: "worker-node-02",
    },
    {
        id: "LOG-9853",
        timestamp: "2026-10-14 15:05:18",
        user: "SystemDaemon",
        action: "MongoDB Cluster Heartbeat Sync",
        category: "Database",
        ip: "127.0.0.1",
        status: "Connected",
        severity: "info",
        payloadSize: "240 B",
        userAgent: "Mongoose ODM Driver v8.2",
        nodeInstance: "db-primary-node",
    },
    {
        id: "LOG-9852",
        timestamp: "2026-10-14 14:55:05",
        user: "Guest_Root",
        action: "Failed Login Attempt (Invalid Password)",
        category: "Security",
        ip: "185.220.101.5",
        status: "401 Unauthorized",
        severity: "high",
        payloadSize: "180 B",
        userAgent: "Mozilla/5.0 (X11; Linux x86_64) TorBrowser",
        nodeInstance: "gateway-proxy-01",
    },
    {
        id: "LOG-9851",
        timestamp: "2026-10-14 14:45:50",
        user: "Admin_Ghost",
        action: "DELETE /api/v2/discussions/all",
        category: "Admin",
        ip: "192.168.1.10",
        status: "200 OK",
        severity: "critical",
        payloadSize: "3.4 KB",
        userAgent: "NexusAdminClient/2.4 Desktop",
        nodeInstance: "worker-node-01",
    },
    {
        id: "LOG-9850",
        timestamp: "2026-10-14 14:30:12",
        user: "Player_Alpha",
        action: "GET /api/v2/leaderboards",
        category: "API",
        ip: "178.150.21.90",
        status: "200 OK",
        severity: "normal",
        payloadSize: "4.8 KB",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0",
        nodeInstance: "worker-node-03",
    },
    {
        id: "LOG-9849",
        timestamp: "2026-10-14 14:20:00",
        user: "SystemDaemon",
        action: "CORS Middleware Policy Handshake",
        category: "Security",
        ip: "127.0.0.1",
        status: "204 No Content",
        severity: "info",
        payloadSize: "0 B",
        userAgent: "Node.js Express Framework",
        nodeInstance: "gateway-proxy-02",
    },
    {
        id: "LOG-9848",
        timestamp: "2026-10-14 14:11:33",
        user: "Moderator_X",
        action: "PUT /api/v2/rules/update",
        category: "Admin",
        ip: "192.168.1.55",
        status: "200 OK",
        severity: "normal",
        payloadSize: "890 B",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        nodeInstance: "worker-node-01",
    },
    {
        id: "LOG-9847",
        timestamp: "2026-10-14 13:50:19",
        user: "Unknown_Bot",
        action: "POST /api/v2/auth/login (Brute Force)",
        category: "Security",
        ip: "45.154.255.88",
        status: "429 Too Many Requests",
        severity: "high",
        payloadSize: "320 B",
        userAgent: "python-requests/2.31.0",
        nodeInstance: "gateway-proxy-01",
    },
    {
        id: "LOG-9846",
        timestamp: "2026-10-14 13:40:04",
        user: "CyberDev_99",
        action: "GET /api/v2/telemetry/stream",
        category: "API",
        ip: "192.168.1.45",
        status: "200 OK",
        severity: "normal",
        payloadSize: "12.5 KB",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/128.0",
        nodeInstance: "worker-node-04",
    },
];

const severityStyles = {
    normal: {
        label: "Normal",
        text: "text-emerald-300",
        bg: "bg-emerald-500/10",
        border: "border-emerald-400/20",
        dot: "bg-emerald-400",
    },
    info: {
        label: "Info",
        text: "text-cyan-300",
        bg: "bg-cyan-500/10",
        border: "border-cyan-400/20",
        dot: "bg-cyan-400",
    },
    high: {
        label: "High",
        text: "text-rose-300",
        bg: "bg-rose-500/10",
        border: "border-rose-400/20",
        dot: "bg-rose-400",
    },
    critical: {
        label: "Critical",
        text: "text-amber-300",
        bg: "bg-amber-500/10",
        border: "border-amber-400/20",
        dot: "bg-amber-400",
    },
};

const categoryStyles = {
    API: "text-purple-300 bg-purple-500/10 border-purple-400/20",
    Security: "text-rose-300 bg-rose-500/10 border-rose-400/20",
    Database: "text-cyan-300 bg-cyan-500/10 border-cyan-400/20",
    Admin: "text-amber-300 bg-amber-500/10 border-amber-400/20",
};

const FILTERS = [
    { id: "all", label: "All events", icon: FiLayers },
    { id: "normal", label: "Normal", icon: FiCheckCircle },
    { id: "info", label: "Information", icon: FiActivity },
    { id: "high", label: "High priority", icon: FiAlertTriangle },
    { id: "critical", label: "Critical", icon: FiShield },
    { id: "api", label: "API", icon: FiCode },
    { id: "security", label: "Security", icon: FiShield },
    { id: "database", label: "Database", icon: FiDatabase },
    { id: "admin", label: "Administration", icon: FiUser },
];

const formatTimestamp = () => {
    const date = new Date();
    const pad = (value) => String(value).padStart(2, "0");

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
        date.getDate()
    )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
        date.getSeconds()
    )}`;
};

const ActivityLogApp = () => {
    const [logs, setLogs] = useState(INITIAL_LOGS);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedLogId, setSelectedLogId] = useState("LOG-9855");
    const [isAutoRefresh, setIsAutoRefresh] = useState(true);
    const [timeRange, setTimeRange] = useState("24h");

    const selectedLog = logs.find((log) => log.id === selectedLogId) || null;

    useEffect(() => {
        if (!isAutoRefresh) return;

        const interval = setInterval(() => {
            const actions = [
                {
                    action: "GET /api/v2/games/catalog",
                    category: "API",
                    severity: "normal",
                },
                {
                    action: "POST /api/v2/support/ticket",
                    category: "API",
                    severity: "normal",
                },
                {
                    action: "AUTH Token Validation",
                    category: "Security",
                    severity: "info",
                },
                {
                    action: "MongoDB Index Rebuild",
                    category: "Database",
                    severity: "info",
                },
                {
                    action: "Failed Authentication Attempt",
                    category: "Security",
                    severity: "high",
                },
                {
                    action: "Admin Configuration Update",
                    category: "Admin",
                    severity: "normal",
                },
            ];

            const event = actions[Math.floor(Math.random() * actions.length)];
            const id = `LOG-${Date.now()}`;

            const newLog = {
                id,
                timestamp: formatTimestamp(),
                user: `AutoUser_${Math.floor(Math.random() * 99)}`,
                action: event.action,
                category: event.category,
                ip: `192.168.${Math.floor(Math.random() * 5)}.${Math.floor(
                    Math.random() * 200
                )}`,
                status: event.severity === "high" ? "401 Unauthorized" : "200 OK",
                severity: event.severity,
                payloadSize: `${(Math.random() * 4 + 0.2).toFixed(1)} KB`,
                userAgent: "Brainwave Telemetry Simulator / Node.js",
                nodeInstance: `worker-node-0${Math.floor(Math.random() * 4) + 1}`,
            };

            setLogs((previous) => [newLog, ...previous].slice(0, 100));
        }, 12000);

        return () => clearInterval(interval);
    }, [isAutoRefresh]);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setSelectedLogId(null);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => window.removeEventListener("keydown", handleEscape);
    }, []);

    const filteredLogs = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return logs.filter((log) => {
            const matchesFilter =
                filter === "all" ||
                log.severity === filter ||
                log.category.toLowerCase() === filter;

            const matchesSearch =
                !query ||
                [
                    log.id,
                    log.user,
                    log.action,
                    log.ip,
                    log.nodeInstance,
                    log.category,
                    log.status,
                ].some((value) => String(value).toLowerCase().includes(query));

            return matchesFilter && matchesSearch;
        });
    }, [logs, filter, searchQuery]);

    const stats = useMemo(() => {
        return {
            total: logs.length,
            critical: logs.filter(
                (log) => log.severity === "critical" || log.severity === "high"
            ).length,
            security: logs.filter((log) => log.category === "Security").length,
            successful: logs.filter(
                (log) =>
                    log.status.includes("200") ||
                    log.status.includes("201") ||
                    log.status === "Connected"
            ).length,
        };
    }, [logs]);

    const downloadFile = (content, filename, type) => {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    const escapeCSV = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

    const exportCSV = () => {
        const headers = [
            "ID",
            "Timestamp",
            "User",
            "Action",
            "Category",
            "IP",
            "Status",
            "Severity",
            "Payload Size",
            "User Agent",
            "Node Instance",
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
        ]);

        const csv = [
            headers.map(escapeCSV).join(","),
            ...rows.map((row) => row.map(escapeCSV).join(",")),
        ].join("\n");

        downloadFile(
            "\uFEFF" + csv,
            "brainwave-activity-logs.csv",
            "text/csv;charset=utf-8;"
        );
    };

    const exportJSON = (log) => {
        downloadFile(
            JSON.stringify(log, null, 4),
            `${log.id}.json`,
            "application/json"
        );
    };

    const reindexLogs = () => {
        setLogs((previous) =>
            [...previous].sort(
                (a, b) =>
                    new Date(b.timestamp.replace(" ", "T")) -
                    new Date(a.timestamp.replace(" ", "T"))
            )
        );
    };

    const clearLogs = () => {
        setLogs([]);
        setSelectedLogId(null);
    };

    const copyValue = async (value) => {
        try {
            await navigator.clipboard.writeText(String(value));
        } catch (error) {
            console.error("Unable to copy value:", error);
        }
    };

    const statCards = [
        {
            label: "Captured events",
            value: stats.total.toLocaleString(),
            description: "Events in current buffer",
            icon: FiActivity,
            color: "text-purple-300",
            glow: "bg-purple-500/10",
            trend: "+12.4%",
            trendUp: true,
        },
        {
            label: "Priority alerts",
            value: String(stats.critical).padStart(2, "0"),
            description: "High and critical events",
            icon: FiAlertTriangle,
            color: "text-rose-300",
            glow: "bg-rose-500/10",
            trend: "Requires review",
            trendUp: false,
        },
        {
            label: "Security events",
            value: stats.security.toLocaleString(),
            description: "Authentication and access",
            icon: FiShield,
            color: "text-cyan-300",
            glow: "bg-cyan-500/10",
            trend: "Monitoring",
            trendUp: true,
        },
        {
            label: "Successful requests",
            value: stats.successful.toLocaleString(),
            description: "Successful operations",
            icon: FiCheckCircle,
            color: "text-emerald-300",
            glow: "bg-emerald-500/10",
            trend: "Healthy",
            trendUp: true,
        },
    ];

    const detailRows = selectedLog
        ? [
            ["Timestamp", selectedLog.timestamp],
            ["User entity", selectedLog.user],
            ["Event action", selectedLog.action],
            ["Category", selectedLog.category],
            ["Client IP", selectedLog.ip],
            ["Execution status", selectedLog.status],
            ["Payload size", selectedLog.payloadSize],
            ["Node instance", selectedLog.nodeInstance],
        ]
        : [];

    return (
        <section id="activity-log-comprehensive" className="relative min-h-screen overflow-hidden bg-[#080711] px-4 pb-24 pt-28 text-white sm:px-6 md:px-8 md:pt-32 lg:px-12">

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-600/15 blur-[140px]" />
                <div className="absolute -right-40 top-[35rem] h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
                <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-[140px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.025)_1px,transparent_1px)] bg-[size:55px_55px]" />
            </div>

            <div className="relative mx-auto max-w-[1500px]">

                <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-[#100e1c]/80 px-5 py-4 backdrop-blur-xl">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2.5">
                            <span className="relative flex h-2.5 w-2.5">
                                <span
                                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-50 ${
                                        isAutoRefresh ? "bg-emerald-400" : "bg-rose-400"
                                    }`}
                                />
                                <span
                                    className={`relative h-2.5 w-2.5 rounded-full ${
                                        isAutoRefresh ? "bg-emerald-400" : "bg-rose-400"
                                    }`}
                                />
                            </span>

                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gray-300">
                                {isAutoRefresh ? "Telemetry online" : "Telemetry paused"}
                            </span>
                        </div>

                        <span className="hidden h-4 w-px bg-white/10 sm:block" />

                        <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500">
                            <FiGlobe className="text-cyan-400" />
                            REGION
                            <span className="text-cyan-300">us-east-1</span>
                        </div>

                        <span className="hidden h-4 w-px bg-white/10 sm:block" />

                        <div className="flex items-center gap-2 font-mono text-[10px] text-gray-500">
                            <FiServer className="text-purple-400" />
                            NODE DAEMON
                            <span className="text-purple-300">v2.4.8</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-2">
                            <FiClock className="text-purple-400" />
                            <span className="text-[10px] text-gray-500">Range</span>

                            {["1h", "24h", "7d"].map((range) => (
                                <button
                                    key={range}
                                    onClick={() => setTimeRange(range)}
                                    className={`rounded-md px-2 py-1 text-[10px] font-bold transition ${
                                        timeRange === range ? "bg-purple-500/20 text-purple-300" : "text-gray-500 hover:text-white"
                                    }`}
                                >
                                    {range}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => setIsAutoRefresh((value) => !value)}
                            className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[10px] font-bold transition ${
                                isAutoRefresh ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300" : "border-rose-400/20 bg-rose-500/10 text-rose-300"
                            }`}
                        >
                            {isAutoRefresh ? <FiPause /> : <FiPlay />}
                            {isAutoRefresh ? "PAUSE STREAM" : "RESUME STREAM"}
                        </button>
                    </div>
                </div>


                <header className="mb-10">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-purple-300">
                            <FiZap />
                            Brainwave Intelligence
                        </span>

                        <span className="rounded-full border border-amber-400/20 bg-amber-500/5 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-amber-300">
                            Demo data / Local event feed
                        </span>
                    </div>

                    <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
                        <div>
                            <h1 className="max-w-4xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                                Telemetry
                                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                                    {" "}Command Center
                                </span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
                                Monitor application activity, inspect API
                                operations, track security events and analyze
                                distributed system execution through a unified
                                telemetry interface.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={reindexLogs}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                            >
                                <FiRefreshCw />
                                Re-index
                            </button>

                            <button
                                onClick={exportCSV}
                                disabled={filteredLogs.length === 0}
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-3 text-xs font-bold text-white shadow-[0_0_25px_rgba(168,85,247,0.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiDownload />
                                Export CSV
                            </button>
                        </div>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-5 border-t border-white/[0.06] pt-5 font-mono text-[9px] uppercase tracking-[0.15em] text-gray-500">
                        <span className="flex items-center gap-2">
                            <FiActivity className="text-purple-400" />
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
                            Distributed nodes
                        </span>
                    </div>
                </header>


                <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#11101d]/90 p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-400/30"
                            >
                                <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${stat.glow} blur-3xl transition group-hover:scale-150`} />

                                <div className="relative flex items-start justify-between">
                                    <div>
                                        <p className="text-xs font-medium text-gray-500">
                                            {stat.label}
                                        </p>
                                        <h2 className="mt-3 text-3xl font-black tracking-tight text-white">
                                            {stat.value}
                                        </h2>
                                    </div>

                                    <div className={`rounded-xl border border-white/[0.06] bg-white/[0.04] p-3 ${stat.color}`}>
                                        <Icon className="text-xl" />
                                    </div>
                                </div>

                                <div className="relative mt-5 flex items-center justify-between gap-2">
                                    <span className="text-[10px] text-gray-500">
                                        {stat.description}
                                    </span>

                                    <span className={`flex items-center gap-1 text-[10px] font-bold ${
                                        stat.trendUp ? "text-emerald-300" : "text-rose-300"
                                    }`}>
                                        {stat.trendUp ? <FiArrowUpRight /> : <FiArrowDownRight />}
                                        {stat.trend}
                                    </span>
                                </div>

                                <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-cyan-400 opacity-50" />
                            </div>
                        );
                    })}
                </div>


                <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">


                    <div className="min-w-0 overflow-hidden rounded-3xl border border-white/[0.07] bg-[#100e1b]/90 shadow-[0_15px_60px_rgba(0,0,0,0.2)]">
                        <div className="border-b border-white/[0.06] p-5 sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl border border-purple-400/20 bg-purple-500/10 p-3 text-purple-300">
                                        <FiTerminal className="text-lg" />
                                    </div>

                                    <div>
                                        <h2 className="text-sm font-bold text-white">
                                            Event Stream
                                        </h2>
                                        <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-gray-500">
                                            Live application activity
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 rounded-lg border border-emerald-400/15 bg-emerald-500/5 px-3 py-2">
                                    <span className={`h-1.5 w-1.5 rounded-full ${
                                        isAutoRefresh ? "animate-pulse bg-emerald-400" : "bg-rose-400"
                                    }`} />
                                    <span className="font-mono text-[9px] font-bold text-emerald-300">
                                        {isAutoRefresh ? "STREAM ACTIVE" : "STREAM PAUSED"}
                                    </span>
                                </div>
                            </div>


                            <div className="relative mt-6">
                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder="Search event ID, user, IP, node or action..."
                                    className="w-full rounded-xl border border-white/[0.08] bg-[#090812] py-3.5 pl-11 pr-4 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400/40 focus:ring-2 focus:ring-purple-500/10"
                                />

                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                                        aria-label="Clear search"
                                    >
                                        <FiX />
                                    </button>
                                )}
                            </div>


                            <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
                                <FiFilter className="mr-1 shrink-0 text-purple-400" />

                                {FILTERS.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => setFilter(item.id)}
                                            className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-[10px] font-semibold transition ${
                                                filter === item.id
                                                    ? "border-purple-400/40 bg-purple-500/15 text-purple-200"
                                                    : "border-white/[0.06] bg-white/[0.02] text-gray-500 hover:border-white/20 hover:text-gray-200"
                                            }`}
                                        >
                                            <Icon />
                                            {item.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>


                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-black/10 px-5 py-3 sm:px-6">
                            <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
                                {filteredLogs.length} matching events
                            </span>

                            <button
                                onClick={clearLogs}
                                disabled={logs.length === 0}
                                className="flex items-center gap-2 text-[10px] font-semibold text-gray-500 transition hover:text-rose-300 disabled:opacity-30"
                            >
                                <FiTrash2 />
                                Clear buffer
                            </button>
                        </div>


                        <div className="max-h-[850px] overflow-y-auto">
                            {filteredLogs.length > 0 ? (
                                <div className="divide-y divide-white/[0.05]">
                                    {filteredLogs.map((log) => {
                                        const severity = severityStyles[log.severity] || severityStyles.info;

                                        const isSelected = selectedLogId === log.id;

                                        return (
                                            <button
                                                key={log.id}
                                                onClick={() => setSelectedLogId(log.id)}
                                                className={`group relative block w-full p-5 text-left transition sm:px-6 ${
                                                    isSelected
                                                        ? "bg-purple-500/[0.09]"
                                                        : "hover:bg-white/[0.025]"
                                                }`}
                                            >
                                                {isSelected && (
                                                    <span className="absolute bottom-0 left-0 top-0 w-[3px] bg-gradient-to-b from-purple-400 to-cyan-400" />
                                                )}

                                                <div className="flex items-start gap-4">
                                                    <div className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${severity.bg} ${severity.border} ${severity.text}`}>
                                                        {log.severity === "critical" || log.severity === "high" ? (
                                                            <FiAlertTriangle />
                                                        ) : log.category === "Database" ? (
                                                            <FiDatabase />
                                                        ) : log.category === "Security" ? (
                                                            <FiShield />
                                                        ) : (
                                                            <FiActivity />
                                                        )}
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="font-mono text-[11px] font-bold text-purple-300">
                                                                {log.id}
                                                            </span>

                                                            <span className={`rounded-md border px-2 py-0.5 text-[9px] font-bold uppercase ${severity.bg} ${severity.border} ${severity.text}`}>
                                                                {severity.label}
                                                            </span>

                                                            <span className={`rounded-md border px-2 py-0.5 text-[9px] font-semibold ${categoryStyles[log.category] || categoryStyles.API}`}>
                                                                {log.category}
                                                            </span>
                                                        </div>

                                                        <h3 className="mt-2 break-words font-mono text-xs font-semibold leading-6 text-gray-200 transition group-hover:text-white">
                                                            {log.action}
                                                        </h3>

                                                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-gray-500">
                                                            <span className="flex items-center gap-1.5">
                                                                <FiUser className="text-purple-400" />
                                                                {log.user}
                                                            </span>

                                                            <span className="flex items-center gap-1.5">
                                                                <FiClock className="text-cyan-400" />
                                                                {log.timestamp}
                                                            </span>

                                                            <span className="font-mono">
                                                                {log.ip}
                                                            </span>
                                                        </div>

                                                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                                                            <span className="font-mono text-[9px] text-gray-600">
                                                                NODE: {log.nodeInstance}
                                                            </span>

                                                            <span className={`flex items-center gap-1.5 text-[9px] font-bold ${
                                                                log.status.includes("401") ||
                                                                log.status.includes("429")
                                                                    ? "text-rose-300"
                                                                    : "text-emerald-300"
                                                            }`}>
                                                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                                                {log.status}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <FiChevronRight className={`mt-2 shrink-0 transition ${
                                                        isSelected ? "text-purple-300" : "text-gray-700 group-hover:text-cyan-300"
                                                    }`} />
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="px-6 py-24 text-center">
                                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-2xl text-purple-300">
                                        <FiSearch />
                                    </div>

                                    <h3 className="text-sm font-bold text-gray-200">
                                        No telemetry events found
                                    </h3>

                                    <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-gray-500">
                                        There are no events matching your current
                                        search query and filter settings.
                                    </p>

                                    <button
                                        onClick={() => {
                                            setFilter("all");
                                            setSearchQuery("");
                                        }}
                                        className="mt-5 rounded-lg border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-300 transition hover:bg-purple-500/20"
                                    >
                                        Reset filters
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-black/10 px-5 py-4 sm:px-6">
                            <span className="font-mono text-[9px] text-gray-600">
                                BRAINWAVE / TELEMETRY ENGINE
                            </span>

                            <span className="font-mono text-[9px] text-gray-500">
                                BUFFER: {logs.length} / 100
                            </span>
                        </div>
                    </div>


                    <aside className="min-w-0 overflow-hidden rounded-3xl border border-white/[0.07] bg-[#100e1b]/90 xl:sticky xl:top-28">
                        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-5">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl border border-cyan-400/20 bg-cyan-500/10 p-2.5 text-cyan-300">
                                    <FiEye />
                                </div>

                                <div>
                                    <h2 className="text-sm font-bold text-white">
                                        Event Inspector
                                    </h2>
                                    <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-gray-500">
                                        Payload analysis
                                    </p>
                                </div>
                            </div>

                            {selectedLog && (
                                <button
                                    onClick={() => setSelectedLogId(null)}
                                    className="rounded-lg border border-white/[0.07] p-2 text-gray-500 transition hover:border-rose-400/30 hover:text-rose-300"
                                    title="Close inspector"
                                >
                                    <FiX />
                                </button>
                            )}
                        </div>

                        {selectedLog ? (
                            <div className="p-5">
                                <div className="mb-6 rounded-2xl border border-purple-400/15 bg-gradient-to-br from-purple-500/[0.12] to-cyan-500/[0.04] p-5">
                                    <div className="mb-4 flex items-center justify-between">
                                        <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
                                            Selected event
                                        </span>

                                        <span className={`rounded-md border px-2 py-1 text-[9px] font-bold uppercase ${
                                            severityStyles[selectedLog.severity].bg
                                        } ${
                                            severityStyles[selectedLog.severity].border
                                        } ${
                                            severityStyles[selectedLog.severity].text
                                        }`}>
                                            {selectedLog.severity}
                                        </span>
                                    </div>

                                    <h3 className="break-all font-mono text-xl font-black text-purple-300">
                                        {selectedLog.id}
                                    </h3>

                                    <p className="mt-3 break-words font-mono text-xs leading-6 text-gray-300">
                                        {selectedLog.action}
                                    </p>
                                </div>

                                <div className="mb-5">
                                    <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
                                        Event metadata
                                    </h3>

                                    <div className="space-y-0">
                                        {detailRows.map(([label, value]) => (
                                            <div
                                                key={label}
                                                className="flex items-start justify-between gap-3 border-b border-white/[0.05] py-3"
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

                                <div className="mb-6">
                                    <div className="mb-3 flex items-center justify-between">
                                        <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
                                            User agent
                                        </h3>

                                        <button
                                            onClick={() => copyValue(selectedLog.userAgent)}
                                            className="text-gray-500 transition hover:text-cyan-300"
                                            title="Copy user agent"
                                        >
                                            <FiCopy />
                                        </button>
                                    </div>

                                    <div className="break-all rounded-xl border border-cyan-400/10 bg-[#080711] p-4 font-mono text-[10px] leading-6 text-cyan-200/70">
                                        {selectedLog.userAgent}
                                    </div>
                                </div>

                                <div className="mb-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                                    <div className="mb-3 flex items-center gap-2 text-gray-400">
                                        <FiServer className="text-purple-400" />
                                        <span className="text-[10px] font-bold uppercase tracking-wider">
                                            Node execution
                                        </span>
                                    </div>

                                    <p className="font-mono text-xs text-cyan-300">
                                        {selectedLog.nodeInstance}
                                    </p>

                                    <div className="mt-3 flex items-center justify-between">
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
                                        onClick={() => exportJSON(selectedLog)}
                                        className="flex items-center justify-center gap-2 rounded-xl border border-purple-400/20 bg-purple-500/10 px-3 py-3 text-[10px] font-bold text-purple-300 transition hover:bg-purple-500/20"
                                    >
                                        <FiDownload />
                                        Export JSON
                                    </button>

                                    <button
                                        onClick={() => copyValue(selectedLog.id)}
                                        className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-3 text-[10px] font-bold text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                                    >
                                        <FiCopy />
                                        Copy ID
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex min-h-[450px] flex-col items-center justify-center px-8 py-12 text-center">
                                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-500/5 text-2xl text-cyan-300/70">
                                    <FiEye />
                                </div>

                                <h3 className="text-sm font-bold text-gray-300">
                                    No event selected
                                </h3>

                                <p className="mt-2 max-w-[220px] text-xs leading-6 text-gray-500">
                                    Select an event from the stream to inspect
                                    its metadata, payload and execution details.
                                </p>

                                <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-gray-600">
                                    <FiActivity className="text-purple-400" />
                                    Awaiting selection
                                </div>
                            </div>
                        )}
                    </aside>
                </div>


                <div className="mt-10">
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                Telemetry Infrastructure
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Core components of the Brainwave monitoring architecture.
                            </p>
                        </div>

                        <span className="hidden rounded-lg border border-purple-400/15 bg-purple-500/5 px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-purple-300 sm:block">
                            Architecture overview
                        </span>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        {[
                            {
                                title: "Database Persistence",
                                subtitle: "MongoDB / Mongoose",
                                description:
                                    "Telemetry records can be stored in MongoDB collections with indexing, query support and configurable retention policies.",
                                icon: FiDatabase,
                                color: "text-purple-300",
                                border: "border-purple-400/20",
                                bg: "bg-purple-500/10",
                            },
                            {
                                title: "Security Monitoring",
                                subtitle: "Access / Audit / Threats",
                                description:
                                    "Track authentication activity, failed requests, suspicious IP addresses and administrative operations.",
                                icon: FiShield,
                                color: "text-cyan-300",
                                border: "border-cyan-400/20",
                                bg: "bg-cyan-500/10",
                            },
                            {
                                title: "Runtime Analytics",
                                subtitle: "Node.js / API / Workers",
                                description:
                                    "Observe API execution, worker-node activity, request results and application runtime events.",
                                icon: FiServer,
                                color: "text-emerald-300",
                                border: "border-emerald-400/20",
                                bg: "bg-emerald-500/10",
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className={`group rounded-2xl border border-white/[0.07] bg-[#11101d] p-6 transition duration-300 hover:-translate-y-1 hover:${item.border}`}
                                >
                                    <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border ${item.border} ${item.bg} ${item.color}`}>
                                        <Icon className="text-xl" />
                                    </div>

                                    <span className={`font-mono text-[9px] uppercase tracking-widest ${item.color}`}>
                                        {item.subtitle}
                                    </span>

                                    <h3 className="mt-2 text-sm font-bold text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-xs leading-6 text-gray-500">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6">
                    <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-gray-600">
                        <FiZap className="text-purple-400" />
                        Brainwave Telemetry Suite
                    </div>

                    <div className="font-mono text-[9px] text-gray-600">
                        EVENT BUFFER: {logs.length} / 100
                    </div>
                </footer>
            </div>
        </section>
    );
};

export default ActivityLogApp;