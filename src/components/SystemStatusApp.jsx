
import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
    FiActivity,
    FiServer,
    FiDatabase,
    FiCpu,
    FiHardDrive,
    FiShield,
    FiWifi,
    FiRefreshCw,
    FiDownload,
    FiSearch,
    FiX,
    FiCheckCircle,
    FiAlertTriangle,
    FiClock,
    FiZap,
    FiTerminal,
    FiArrowUpRight,
    FiPause,
    FiPlay,
    FiMonitor,
    FiLayers,
    FiTrendingUp,
    FiCircle
} from "react-icons/fi";

const initialServices = [
    {
        id: "api",
        name: "Node.js API",
        description: "Application gateway",
        version: "v20.11.0",
        status: "Operational",
        latency: 14,
        uptime: "99.98%",
        requests: 342,
        icon: FiServer,
        color: "cyan",
        details: [
            ["Runtime", "Node.js"],
            ["Framework", "Express.js"],
            ["Version", "v20.11.0 LTS"],
            ["Environment", "Development"],
            ["Endpoint", "/api/v2/health"]
        ]
    },
    {
        id: "database",
        name: "MongoDB",
        description: "Database infrastructure",
        version: "v7.0",
        status: "Operational",
        latency: 2,
        uptime: "99.99%",
        requests: 1428,
        icon: FiDatabase,
        color: "purple",
        details: [
            ["Database", "Brainwave"],
            ["Driver", "Mongoose"],
            ["Connection", "Active"],
            ["Mode", "Read / Write"],
            ["Replica Set", "Not configured"]
        ]
    },
    {
        id: "server",
        name: "Server Resources",
        description: "Hardware monitoring",
        version: "Local Node",
        status: "Operational",
        latency: 0,
        uptime: "99.95%",
        requests: 0,
        icon: FiCpu,
        color: "blue",
        details: [
            ["CPU Usage", "18.4%"],
            ["Memory", "1.4 GB / 8 GB"],
            ["CPU Cores", "8"],
            ["Temperature", "42°C"],
            ["Disk Usage", "34%"]
        ]
    },
    {
        id: "security",
        name: "Security Monitor",
        description: "Application protection",
        version: "v2.0",
        status: "Operational",
        latency: 1,
        uptime: "100%",
        requests: 0,
        icon: FiShield,
        color: "green",
        details: [
            ["Security Status", "Protected"],
            ["Critical Alerts", "0"],
            ["Warnings", "2"],
            ["Protocol", "HTTPS / TLS"],
            ["Access Control", "Enabled"]
        ]
    }
];

const initialLogs = [
    {
        id: "EVT-1048",
        time: "15:14:02",
        service: "Node.js API",
        message: "Health check completed successfully.",
        type: "success",
        code: "200 OK"
    },
    {
        id: "EVT-1047",
        time: "15:13:45",
        service: "MongoDB",
        message: "Database connection is active.",
        type: "success",
        code: "CONNECTED"
    },
    {
        id: "EVT-1046",
        time: "15:12:10",
        service: "Security Monitor",
        message: "Access control verification completed.",
        type: "success",
        code: "PASSED"
    },
    {
        id: "EVT-1045",
        time: "15:10:00",
        service: "Application",
        message: "Background diagnostic process completed.",
        type: "info",
        code: "INFO"
    },
    {
        id: "EVT-1044",
        time: "15:05:22",
        service: "Telemetry",
        message: "New monitoring cycle started.",
        type: "info",
        code: "ACTIVE"
    },
    {
        id: "EVT-1043",
        time: "14:58:19",
        service: "Security Monitor",
        message: "Two non-critical warnings require attention.",
        type: "warning",
        code: "WARNING"
    }
];

const colorMap = {
    cyan: {
        text: "text-cyan-300",
        bg: "bg-cyan-400/10",
        border: "border-cyan-400/20",
        glow: "shadow-cyan-500/10",
        gradient: "from-cyan-400 to-blue-500"
    },
    purple: {
        text: "text-purple-300",
        bg: "bg-purple-400/10",
        border: "border-purple-400/20",
        glow: "shadow-purple-500/10",
        gradient: "from-purple-400 to-fuchsia-500"
    },
    blue: {
        text: "text-blue-300",
        bg: "bg-blue-400/10",
        border: "border-blue-400/20",
        glow: "shadow-blue-500/10",
        gradient: "from-blue-400 to-indigo-500"
    },
    green: {
        text: "text-emerald-300",
        bg: "bg-emerald-400/10",
        border: "border-emerald-400/20",
        glow: "shadow-emerald-500/10",
        gradient: "from-emerald-400 to-teal-500"
    }
};

const SystemStatusApp = () => {
    const [services, setServices] = useState(initialServices);
    const [logs, setLogs] = useState(initialLogs);
    const [autoPoll, setAutoPoll] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [lastChecked, setLastChecked] = useState(new Date());
    const [selectedService, setSelectedService] = useState(null);
    const [logFilter, setLogFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [latencyHistory, setLatencyHistory] = useState([
        12, 15, 14, 18, 11, 14, 16, 13, 15, 14, 12, 14
    ]);

    const runHealthCheck = useCallback(() => {
        if (isRefreshing) return;

        setIsRefreshing(true);

        setTimeout(() => {
            const newLatency = Math.floor(10 + Math.random() * 15);
            const currentTime = new Date();

            setServices(previous =>
                previous.map(service => {
                    if (service.id === "api") {
                        return {
                            ...service,
                            latency: newLatency,
                            requests: Math.floor(300 + Math.random() * 100)
                        };
                    }

                    if (service.id === "database") {
                        return {
                            ...service,
                            latency: Math.floor(1 + Math.random() * 5)
                        };
                    }

                    return service;
                })
            );

            setLatencyHistory(previous => [
                ...previous.slice(1),
                newLatency
            ]);

            setLastChecked(currentTime);

            const newLog = {
                id: `EVT-${Date.now().toString().slice(-6)}`,
                time: currentTime.toLocaleTimeString(),
                service: "System Diagnostics",
                message: "Manual system health check completed.",
                type: "success",
                code: "200 OK"
            };

            setLogs(previous => [
                newLog,
                ...previous.slice(0, 19)
            ]);

            setIsRefreshing(false);
        }, 700);
    }, [isRefreshing]);

    useEffect(() => {
        if (!autoPoll) return;

        const interval = setInterval(() => {
            runHealthCheck();
        }, 15000);

        return () => clearInterval(interval);
    }, [autoPoll, runHealthCheck]);

    useEffect(() => {
        const handleEscape = event => {
            if (event.key === "Escape") {
                setSelectedService(null);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const filteredLogs = useMemo(() => {
        return logs.filter(log => {
            const matchesFilter =
                logFilter === "all" || log.type === logFilter;

            const query = searchQuery.toLowerCase();

            const matchesSearch =
                log.service.toLowerCase().includes(query) ||
                log.message.toLowerCase().includes(query) ||
                log.id.toLowerCase().includes(query);

            return matchesFilter && matchesSearch;
        });
    }, [logs, logFilter, searchQuery]);

    const operationalCount = services.filter(
        service => service.status === "Operational"
    ).length;

    const averageLatency = Math.round(
        services
            .filter(service => service.id === "api" || service.id === "database")
            .reduce((total, service) => total + service.latency, 0) / 2
    );

    const downloadReport = () => {
        const headers = [
            "ID",
            "Time",
            "Service",
            "Message",
            "Type",
            "Code"
        ];

        const rows = logs.map(log => [
            log.id,
            log.time,
            log.service,
            log.message,
            log.type,
            log.code
        ]);

        const escapeCSV = value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`;

        const csv = [
            headers.map(escapeCSV).join(","),
            ...rows.map(row => row.map(escapeCSV).join(","))
        ].join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "brainwave-system-report.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    const getStatusStyle = type => {
        if (type === "success") {
            return "border-emerald-400/20 bg-emerald-400/10 text-emerald-300";
        }

        if (type === "warning") {
            return "border-amber-400/20 bg-amber-400/10 text-amber-300";
        }

        if (type === "error") {
            return "border-rose-400/20 bg-rose-400/10 text-rose-300";
        }

        return "border-cyan-400/20 bg-cyan-400/10 text-cyan-300";
    };

    const getStatusIcon = type => {
        if (type === "success") return <FiCheckCircle />;
        if (type === "warning") return <FiAlertTriangle />;
        if (type === "error") return <FiAlertTriangle />;
        return <FiActivity />;
    };

    return (
        <section id="system-status-comprehensive-suite" className="relative min-h-screen overflow-hidden bg-[#080914] px-4 pb-24 pt-28 text-white sm:px-6 lg:px-10 lg:pt-32">

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-purple-600/[0.12] blur-[150px]" />
                <div className="absolute -right-40 top-80 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.08] blur-[150px]" />
                <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-blue-600/[0.08] blur-[150px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-[1450px]">

                <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.07] bg-[#10111f]/80 p-4 backdrop-blur-xl sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300">
                            <FiLayers className="text-xl" />
                        </div>

                        <div>
                            <p className="text-sm font-bold text-white">
                                Brainwave Infrastructure
                            </p>
                            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
                                System Control Center / v2.0
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                                Monitoring Active
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={() => setAutoPoll(value => !value)}
                            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 transition hover:border-purple-400/30 hover:text-white"
                        >
                            {autoPoll ? <FiPause /> : <FiPlay />}
                            {autoPoll ? "Pause updates" : "Resume updates"}
                        </button>

                        <button
                            type="button"
                            onClick={runHealthCheck}
                            disabled={isRefreshing}
                            className="flex items-center gap-2 rounded-lg bg-purple-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-purple-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <FiRefreshCw className={isRefreshing ? "animate-spin" : ""} />
                            Refresh
                        </button>
                    </div>
                </div>

                <header className="mb-10">
                    <div className="mb-4 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-purple-300">
                        <FiActivity />
                        Infrastructure / Overview
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <div>
                            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                                System
                                <span className="block bg-gradient-to-r from-purple-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                                    Overview.
                                </span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
                                Monitor application infrastructure, database
                                connectivity, server resources and diagnostic
                                activity from one centralized workspace.
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/[0.07] bg-[#111321]/80 px-5 py-4">
                            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
                                Last system check
                            </p>

                            <div className="mt-2 flex items-center gap-2">
                                <FiClock className="text-purple-300" />
                                <span className="font-mono text-sm font-bold text-white">
                                    {lastChecked.toLocaleTimeString()}
                                </span>
                            </div>

                            <p className="mt-1 text-[10px] text-slate-500">
                                {lastChecked.toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                </header>

                <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <div className="rounded-2xl border border-purple-400/20 bg-gradient-to-br from-purple-500/[0.12] to-[#111321] p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-400/10 text-purple-300">
                                <FiActivity className="text-xl" />
                            </div>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-purple-300">
                                System
                            </span>
                        </div>

                        <p className="mt-6 text-xs text-slate-400">
                            Operational Services
                        </p>
                        <div className="mt-1 flex items-end gap-2">
                            <h2 className="text-3xl font-black text-white">
                                {operationalCount}
                                <span className="text-lg text-slate-500">
                                    /{services.length}
                                </span>
                            </h2>
                            <span className="mb-1 text-[10px] text-emerald-300">
                                All available
                            </span>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-cyan-400/15 bg-[#111321]/80 p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                                <FiZap className="text-xl" />
                            </div>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-300">
                                Performance
                            </span>
                        </div>

                        <p className="mt-6 text-xs text-slate-400">
                            Average Response
                        </p>
                        <h2 className="mt-1 text-3xl font-black text-white">
                            {averageLatency}
                            <span className="ml-1 text-sm font-semibold text-slate-500">
                                ms
                            </span>
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-blue-400/15 bg-[#111321]/80 p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                                <FiWifi className="text-xl" />
                            </div>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-blue-300">
                                Network
                            </span>
                        </div>

                        <p className="mt-6 text-xs text-slate-400">
                            Active API Requests
                        </p>
                        <h2 className="mt-1 text-3xl font-black text-white">
                            {services.find(service => service.id === "api")?.requests ?? 0}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-emerald-400/15 bg-[#111321]/80 p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                                <FiShield className="text-xl" />
                            </div>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                                Security
                            </span>
                        </div>

                        <p className="mt-6 text-xs text-slate-400">
                            Critical Alerts
                        </p>
                        <h2 className="mt-1 text-3xl font-black text-white">
                            0
                            <span className="ml-2 text-xs font-medium text-emerald-300">
                                No critical issues
                            </span>
                        </h2>
                    </div>
                </div>

                <div className="mb-10">
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="h-5 w-1 rounded-full bg-purple-400" />
                                <h2 className="text-lg font-bold text-white">
                                    Infrastructure Services
                                </h2>
                            </div>
                            <p className="mt-2 text-xs text-slate-500">
                                Current state of connected application components.
                            </p>
                        </div>

                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            {services.length} monitored components
                        </span>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        {services.map(service => {
                            const Icon = service.icon;
                            const colors = colorMap[service.color];

                            return (
                                <button
                                    key={service.id}
                                    type="button"
                                    onClick={() => setSelectedService(service)}
                                    className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111321]/90 p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-purple-400/30 hover:bg-[#15172a] hover:shadow-xl ${colors.glow}`}
                                >
                                    <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${colors.gradient} opacity-60 transition group-hover:opacity-100`} />

                                    <div className="flex items-start justify-between">
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colors.border} ${colors.bg} ${colors.text}`}>
                                            <Icon className="text-xl" />
                                        </div>

                                        <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-2.5 py-1 font-mono text-[9px] font-bold uppercase text-emerald-300">
                                            <FiCircle className="fill-current text-[6px]" />
                                            Online
                                        </span>
                                    </div>

                                    <div className="mt-6">
                                        <h3 className="text-base font-bold text-white">
                                            {service.name}
                                        </h3>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {service.description}
                                        </p>
                                    </div>

                                    <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4">
                                        <div>
                                            <p className="text-[10px] text-slate-500">
                                                Latency
                                            </p>
                                            <p className={`mt-1 font-mono text-lg font-bold ${colors.text}`}>
                                                {service.latency}
                                                <span className="ml-1 text-[10px]">ms</span>
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-[10px] text-slate-500">
                                                Uptime
                                            </p>
                                            <p className="mt-1 font-mono text-lg font-bold text-white">
                                                {service.uptime}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                                            View details
                                        </span>
                                        <FiArrowUpRight className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-300" />
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mb-10 grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">

                    <div className="rounded-2xl border border-white/[0.07] bg-[#111321]/90 p-5 sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-400/10 text-purple-300">
                                        <FiTrendingUp />
                                    </div>
                                    <h2 className="text-base font-bold text-white">
                                        Response Performance
                                    </h2>
                                </div>

                                <p className="mt-2 text-xs text-slate-500">
                                    API latency during recent diagnostic checks.
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                                    Current latency
                                </p>
                                <p className="mt-1 text-2xl font-black text-cyan-300">
                                    {services.find(service => service.id === "api")?.latency ?? 0}
                                    <span className="ml-1 text-xs text-slate-500">ms</span>
                                </p>
                            </div>
                        </div>

                        <div className="relative mt-8 flex h-48 items-end gap-2 overflow-hidden rounded-xl border border-white/[0.05] bg-[#0b0d19] px-4 pb-4 pt-5 sm:gap-3">
                            <div className="absolute inset-x-0 top-1/4 border-t border-dashed border-white/[0.07]" />
                            <div className="absolute inset-x-0 top-2/4 border-t border-dashed border-white/[0.07]" />
                            <div className="absolute inset-x-0 top-3/4 border-t border-dashed border-white/[0.07]" />

                            {latencyHistory.map((value, index) => (
                                <div
                                    key={index}
                                    className="group relative z-10 flex h-full flex-1 items-end"
                                >
                                    <div
                                        className="w-full rounded-t-md bg-gradient-to-t from-purple-600/40 via-purple-400 to-cyan-300 shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all duration-500 group-hover:brightness-125"
                                        style={{
                                            height: `${Math.max(12, Math.min(value * 4, 100))}%`
                                        }}
                                    />

                                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-md border border-purple-400/20 bg-[#17182a] px-2 py-1 font-mono text-[9px] text-purple-200 opacity-0 transition group-hover:opacity-100">
                                        {value}ms
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 flex justify-between font-mono text-[9px] uppercase tracking-wider text-slate-600">
                            <span>Previous checks</span>
                            <span>Latest check</span>
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-5">
                            <div>
                                <p className="text-[10px] text-slate-500">
                                    Minimum
                                </p>
                                <p className="mt-1 font-mono text-lg font-bold text-emerald-300">
                                    {Math.min(...latencyHistory)}ms
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500">
                                    Maximum
                                </p>
                                <p className="mt-1 font-mono text-lg font-bold text-amber-300">
                                    {Math.max(...latencyHistory)}ms
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500">
                                    Samples
                                </p>
                                <p className="mt-1 font-mono text-lg font-bold text-purple-300">
                                    {latencyHistory.length}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-[#111321]/90 p-5 sm:p-7">
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                                <FiMonitor />
                            </div>
                            <h2 className="text-base font-bold text-white">
                                System Summary
                            </h2>
                        </div>

                        <p className="mt-2 text-xs text-slate-500">
                            Infrastructure overview and current configuration.
                        </p>

                        <div className="mt-7 space-y-5">
                            <div>
                                <div className="mb-2 flex justify-between text-xs">
                                    <span className="text-slate-400">CPU Utilization</span>
                                    <span className="font-mono text-purple-300">18.4%</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                                    <div className="h-full w-[18.4%] rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400" />
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex justify-between text-xs">
                                    <span className="text-slate-400">Memory Allocation</span>
                                    <span className="font-mono text-cyan-300">17.5%</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                                    <div className="h-full w-[17.5%] rounded-full bg-gradient-to-r from-cyan-500 to-blue-400" />
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex justify-between text-xs">
                                    <span className="text-slate-400">Disk Usage</span>
                                    <span className="font-mono text-emerald-300">34%</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                                    <div className="h-full w-[34%] rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 rounded-xl border border-purple-400/15 bg-purple-500/[0.06] p-4">
                            <div className="flex items-center gap-2 text-purple-300">
                                <FiHardDrive />
                                <span className="text-xs font-bold">
                                    Environment Information
                                </span>
                            </div>

                            <div className="mt-4 space-y-3">
                                <div className="flex justify-between gap-3 text-xs">
                                    <span className="text-slate-500">Application</span>
                                    <span className="text-slate-200">Brainwave</span>
                                </div>
                                <div className="flex justify-between gap-3 text-xs">
                                    <span className="text-slate-500">Backend</span>
                                    <span className="text-slate-200">Node.js / Express</span>
                                </div>
                                <div className="flex justify-between gap-3 text-xs">
                                    <span className="text-slate-500">Database</span>
                                    <span className="text-slate-200">MongoDB</span>
                                </div>
                                <div className="flex justify-between gap-3 text-xs">
                                    <span className="text-slate-500">Monitoring</span>
                                    <span className="text-emerald-300">Simulation</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111321]/90">
                    <div className="flex flex-col justify-between gap-5 border-b border-white/[0.07] p-5 sm:flex-row sm:items-center sm:p-7">
                        <div>
                            <div className="flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-400/10 text-purple-300">
                                    <FiTerminal />
                                </div>
                                <h2 className="text-base font-bold text-white">
                                    Diagnostic Event Log
                                </h2>
                            </div>

                            <p className="mt-2 text-xs text-slate-500">
                                Recent events generated by the monitoring interface.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={downloadReport}
                            className="flex items-center justify-center gap-2 rounded-xl border border-purple-400/25 bg-purple-500/10 px-4 py-3 text-xs font-bold text-purple-300 transition hover:border-purple-300/50 hover:bg-purple-500/20"
                        >
                            <FiDownload />
                            Export CSV
                        </button>
                    </div>

                    <div className="flex flex-col gap-3 border-b border-white/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                        <div className="relative w-full sm:max-w-xs">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={event => setSearchQuery(event.target.value)}
                                placeholder="Search events..."
                                className="w-full rounded-xl border border-white/[0.08] bg-[#0b0d19] py-3 pl-10 pr-4 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-purple-400/40"
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {[
                                { id: "all", label: "All Events" },
                                { id: "success", label: "Success" },
                                { id: "info", label: "Information" },
                                { id: "warning", label: "Warnings" },
                                { id: "error", label: "Errors" }
                            ].map(filter => (
                                <button
                                    key={filter.id}
                                    type="button"
                                    onClick={() => setLogFilter(filter.id)}
                                    className={`rounded-lg border px-3 py-2 text-[10px] font-bold transition ${
                                        logFilter === filter.id
                                            ? "border-purple-400/40 bg-purple-500/15 text-purple-200"
                                            : "border-white/[0.07] bg-white/[0.02] text-slate-500 hover:text-white"
                                    }`}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-5 sm:p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                                Event registry
                            </span>
                            <span className="font-mono text-[10px] text-purple-300">
                                {filteredLogs.length} records
                            </span>
                        </div>

                        <div className="space-y-2">
                            {filteredLogs.length > 0 ? (
                                filteredLogs.map(log => (
                                    <div
                                        key={log.id}
                                        className="group flex flex-col justify-between gap-3 rounded-xl border border-white/[0.05] bg-[#0b0d19] p-4 transition hover:border-purple-400/20 sm:flex-row sm:items-center"
                                    >
                                        <div className="flex min-w-0 items-start gap-3">
                                            <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${getStatusStyle(log.type)}`}>
                                                {getStatusIcon(log.type)}
                                            </div>

                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="font-mono text-[10px] font-bold text-purple-300">
                                                        {log.id}
                                                    </span>
                                                    <span className="text-slate-700">/</span>
                                                    <span className="font-mono text-[10px] text-slate-500">
                                                        {log.time}
                                                    </span>
                                                </div>

                                                <h3 className="mt-1 text-xs font-bold text-white">
                                                    {log.service}
                                                </h3>
                                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                                    {log.message}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                                            <span className={`rounded-md border px-2.5 py-1 font-mono text-[9px] font-bold uppercase ${getStatusStyle(log.type)}`}>
                                                {log.code}
                                            </span>
                                            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-600">
                                                {log.type}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="rounded-xl border border-dashed border-white/10 py-12 text-center">
                                    <FiSearch className="mx-auto text-2xl text-slate-600" />
                                    <p className="mt-3 text-sm font-semibold text-slate-400">
                                        No events found
                                    </p>
                                    <p className="mt-1 text-xs text-slate-600">
                                        Try another search term or filter.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/10 text-purple-300">
                            <FiLayers />
                        </div>
                        <span className="text-xs font-bold text-slate-400">
                            Brainwave
                        </span>
                        <span className="text-slate-700">/</span>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-slate-600">
                            Infrastructure Control Center
                        </span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Interface active
                        <span className="text-slate-800">|</span>
                        v2.0.0
                    </div>
                </footer>
            </div>

            {selectedService && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
                    onClick={() => setSelectedService(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="service-modal-title"
                        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-purple-400/20 bg-[#111321] shadow-[0_0_80px_rgba(139,92,246,0.12)]"
                        onClick={event => event.stopPropagation()}
                    >
                        <div className="h-1 bg-gradient-to-r from-purple-500 via-fuchsia-400 to-cyan-400" />

                        <div className="p-6 sm:p-8">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colorMap[selectedService.color].border} ${colorMap[selectedService.color].bg} ${colorMap[selectedService.color].text}`}>
                                        <selectedService.icon className="text-xl" />
                                    </div>

                                    <div>
                                        <h3
                                            id="service-modal-title"
                                            className="text-lg font-bold text-white"
                                        >
                                            {selectedService.name}
                                        </h3>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {selectedService.description}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedService(null)}
                                    aria-label="Close dialog"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-rose-400/30 hover:text-rose-300"
                                >
                                    <FiX />
                                </button>
                            </div>

                            <div className="mt-7 flex items-center justify-between rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] p-4">
                                <div>
                                    <p className="text-xs font-bold text-white">
                                        Service status
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-500">
                                        Latest local diagnostic state
                                    </p>
                                </div>

                                <span className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                                    <FiCheckCircle />
                                    {selectedService.status}
                                </span>
                            </div>

                            <div className="mt-6">
                                <p className="mb-4 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-purple-300">
                                    Component specifications
                                </p>

                                <div className="space-y-4">
                                    {selectedService.details.map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3"
                                        >
                                            <span className="text-xs text-slate-500">
                                                {label}
                                            </span>
                                            <span className="text-right font-mono text-[10px] text-slate-200">
                                                {value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-7 grid grid-cols-2 gap-3">
                                <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-4">
                                    <p className="text-[10px] text-slate-500">
                                        Response time
                                    </p>
                                    <p className="mt-2 font-mono text-xl font-bold text-cyan-300">
                                        {selectedService.latency}ms
                                    </p>
                                </div>

                                <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-4">
                                    <p className="text-[10px] text-slate-500">
                                        Availability
                                    </p>
                                    <p className="mt-2 font-mono text-xl font-bold text-emerald-300">
                                        {selectedService.uptime}
                                    </p>
                                </div>
                            </div>

                            <p className="mt-6 text-[10px] leading-5 text-slate-600">
                                Displayed values are demonstration data. Connect
                                the monitoring component to your backend to show
                                actual infrastructure measurements.
                            </p>

                            <button
                                type="button"
                                onClick={() => setSelectedService(null)}
                                className="mt-6 w-full rounded-xl bg-purple-500 py-3 text-xs font-bold text-white transition hover:bg-purple-400"
                            >
                                Close details
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default SystemStatusApp;