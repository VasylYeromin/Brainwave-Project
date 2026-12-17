
import React, { useMemo, useState } from "react";
import {
    FiActivity,
    FiArrowUpRight,
    FiArrowDownRight,
    FiBell,
    FiCalendar,
    FiCommand,
    FiCpu,
    FiDatabase,
    FiDownload,
    FiFilter,
    FiGlobe,
    FiLayers,
    FiMoreHorizontal,
    FiSearch,
    FiServer,
    FiShield,
    FiTerminal,
    FiUsers,
    FiZap,
    FiCheckCircle,
    FiClock,
    FiRadio,
    FiRefreshCw
} from "react-icons/fi";

const PERIODS = ["24 Hours", "7 Days", "30 Days"];

const SERIES = {
    "24 Hours": {
        labels: ["00", "03", "06", "09", "12", "15", "18", "21", "24"],
        activity: [24, 38, 30, 55, 47, 78, 62, 91, 83],
        users: [18, 27, 25, 42, 39, 57, 52, 72, 68],
        requests: [35, 45, 39, 68, 59, 86, 72, 96, 90]
    },
    "7 Days": {
        labels: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
        activity: [32, 48, 39, 72, 56, 85, 94],
        users: [22, 35, 30, 49, 43, 66, 77],
        requests: [40, 57, 48, 78, 68, 91, 98]
    },
    "30 Days": {
        labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
        activity: [28, 43, 38, 61, 54, 79, 96],
        users: [19, 31, 29, 45, 41, 61, 82],
        requests: [37, 52, 46, 70, 65, 88, 99]
    }
};

const EVENTS = [
    {
        id: "EV-1048",
        user: "Alex Morgan",
        initials: "AM",
        event: "Authentication successful",
        module: "Security",
        type: "Auth",
        time: "12:42:08",
        status: "Success",
        color: "purple"
    },
    {
        id: "EV-1047",
        user: "Emily Carter",
        initials: "EC",
        event: "New account registered",
        module: "Accounts",
        type: "User",
        time: "12:40:31",
        status: "Success",
        color: "cyan"
    },
    {
        id: "EV-1046",
        user: "Daniel Wilson",
        initials: "DW",
        event: "API request processed",
        module: "API Gateway",
        type: "API",
        time: "12:38:19",
        status: "Success",
        color: "green"
    },
    {
        id: "EV-1045",
        user: "Sophia Anderson",
        initials: "SA",
        event: "Document updated",
        module: "Documentation",
        type: "Content",
        time: "12:35:42",
        status: "Success",
        color: "pink"
    },
    {
        id: "EV-1044",
        user: "James Miller",
        initials: "JM",
        event: "Permission verification",
        module: "Admin Panel",
        type: "Security",
        time: "12:31:16",
        status: "Warning",
        color: "orange"
    },
    {
        id: "EV-1043",
        user: "Olivia Brown",
        initials: "OB",
        event: "Message synchronized",
        module: "Collaboration",
        type: "Communication",
        time: "12:27:53",
        status: "Success",
        color: "purple"
    }
];

const HEATMAP = [
    [2, 3, 1, 4, 3, 2, 1, 4, 3, 2, 1, 3],
    [1, 2, 3, 4, 2, 3, 4, 2, 1, 3, 2, 4],
    [3, 4, 2, 3, 4, 1, 2, 3, 4, 2, 3, 1],
    [2, 1, 4, 3, 2, 4, 3, 1, 2, 4, 3, 2],
    [4, 3, 2, 1, 3, 2, 4, 3, 1, 2, 4, 3],
    [1, 2, 3, 2, 4, 3, 1, 4, 2, 3, 1, 4],
    [3, 2, 4, 3, 1, 2, 3, 4, 2, 1, 3, 2]
];

const NETWORK = [
    { name: "Web Client", code: "WEB-01", status: "Online", icon: FiGlobe, latency: "24 ms" },
    { name: "API Gateway", code: "API-02", status: "Online", icon: FiZap, latency: "38 ms" },
    { name: "Application Server", code: "APP-03", status: "Online", icon: FiServer, latency: "42 ms" },
    { name: "MongoDB Cluster", code: "DB-04", status: "Online", icon: FiDatabase, latency: "18 ms" }
];

const METRICS = [
    {
        title: "Total users",
        value: "1,248",
        change: "+12.8%",
        positive: true,
        icon: FiUsers,
        detail: "Registered accounts"
    },
    {
        title: "Active sessions",
        value: "864",
        change: "+8.2%",
        positive: true,
        icon: FiActivity,
        detail: "Currently active"
    },
    {
        title: "API requests",
        value: "48.2K",
        change: "+16.4%",
        positive: true,
        icon: FiZap,
        detail: "Processed requests"
    },
    {
        title: "Response time",
        value: "42ms",
        change: "-5.3%",
        positive: true,
        icon: FiCpu,
        detail: "Average latency"
    }
];

const COLORS = {
    purple: {
        text: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20"
    },
    cyan: {
        text: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/20"
    },
    green: {
        text: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20"
    },
    pink: {
        text: "text-pink-400",
        bg: "bg-pink-500/10",
        border: "border-pink-500/20"
    },
    orange: {
        text: "text-orange-400",
        bg: "bg-orange-500/10",
        border: "border-orange-500/20"
    }
};

function TelemetryChart({ data, labels, selected }) {
    const width = 720;
    const height = 230;
    const padding = 12;

    const makePoints = (values) => {
        return values.map((value, index) => {
            const x = padding +
                (index / (values.length - 1)) *
                (width - padding * 2);

            const y = height -
                (value / 110) * height;

            return `${x},${y}`;
        }).join(" ");
    };

    const selectedPoints = makePoints(data);

    const areaPoints =
        `${padding},${height} ${selectedPoints} ${width - padding},${height}`;

    return (
        <div className="w-full">
            <svg
                viewBox={`0 0 ${width} ${height + 30}`}
                className="w-full overflow-visible"
                preserveAspectRatio="none"
                role="img"
                aria-label={`${selected} analytics chart`}
            >
                <defs>
                    <linearGradient id="telemetryFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#9875ff" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#9875ff" stopOpacity="0" />
                    </linearGradient>

                    <linearGradient id="telemetryLine" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6c63ff" />
                        <stop offset="100%" stopColor="#b78cff" />
                    </linearGradient>
                </defs>

                {[0, 25, 50, 75, 100].map(value => {
                    const y = height - (value / 110) * height;

                    return (
                        <g key={value}>
                            <line
                                x1="0"
                                y1={y}
                                x2={width}
                                y2={y}
                                stroke="#ffffff"
                                strokeOpacity="0.07"
                                strokeDasharray="4 6"
                            />
                            <text
                                x="0"
                                y={y - 7}
                                fill="#77718d"
                                fontSize="10"
                            >
                                {value}
                            </text>
                        </g>
                    );
                })}

                <polygon
                    points={areaPoints}
                    fill="url(#telemetryFill)"
                />

                <polyline
                    points={selectedPoints}
                    fill="none"
                    stroke="url(#telemetryLine)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {data.map((value, index) => {
                    const x = padding +
                        (index / (data.length - 1)) *
                        (width - padding * 2);

                    const y = height - (value / 110) * height;

                    return (
                        <g key={index}>
                            <circle
                                cx={x}
                                cy={y}
                                r="5"
                                fill="#0e0b19"
                                stroke="#a78bfa"
                                strokeWidth="2"
                            />
                            <circle
                                cx={x}
                                cy={y}
                                r="2"
                                fill="#ffffff"
                            />
                            <text
                                x={x}
                                y={height + 22}
                                textAnchor="middle"
                                fill="#77718d"
                                fontSize="10"
                            >
                                {labels[index]}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}

const AnalyticsDashboard = () => {
    const [period, setPeriod] = useState("24 Hours");
    const [metric, setMetric] = useState("activity");
    const [search, setSearch] = useState("");
    const [eventFilter, setEventFilter] = useState("All");
    const [lastRefresh, setLastRefresh] = useState(new Date());

    const chart = SERIES[period];

    const currentData = chart[metric];

    const filteredEvents = useMemo(() => {
        return EVENTS.filter(event => {
            const matchesSearch =
                `${event.id} ${event.user} ${event.event} ${event.module}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesFilter =
                eventFilter === "All" ||
                event.status === eventFilter;

            return matchesSearch && matchesFilter;
        });
    }, [search, eventFilter]);

    const exportReport = () => {
        const rows = [
            ["Brainwave Telemetry Report"],
            ["Period", period],
            ["Metric", metric],
            ["Generated", new Date().toISOString()],
            [],
            ["Metric", "Value"],
            ...METRICS.map(item => [item.title, item.value]),
            [],
            ["Event ID", "User", "Event", "Module", "Time", "Status"],
            ...filteredEvents.map(event => [
                event.id,
                event.user,
                event.event,
                event.module,
                event.time,
                event.status
            ])
        ];

        const csv = rows.map(row =>
            row.map(value =>
                `"${String(value ?? "").replace(/"/g, '""')}"`
            ).join(",")
        ).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "brainwave-telemetry-report.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <main
            id="dashboard"
            className="min-h-screen bg-[#090711] text-white px-4 py-6 md:px-7 lg:px-10"
        >
            <div className="max-w-[1700px] mx-auto space-y-7">

                <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-5">

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-purple-900/30">
                            <FiCommand size={21} />
                        </div>

                        <div>
                            <h2 className="font-bold tracking-wide">
                                BRAINWAVE
                            </h2>
                            <p className="text-[10px] tracking-[0.25em] text-gray-500">
                                INTELLIGENCE SYSTEM
                            </p>
                        </div>

                        <div className="hidden sm:block h-8 w-px bg-white/10 mx-3" />

                        <div className="hidden sm:block">
                            <p className="text-xs text-gray-500">
                                Workspace
                            </p>
                            <p className="text-sm font-medium">
                                Neural Operations
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-[#151222] border border-white/[0.07]">
                            <FiSearch className="text-gray-500" />
                            <span className="text-xs text-gray-500">
                                Analytics workspace
                            </span>
                            <span className="text-[10px] text-gray-600 ml-5">
                                CTRL + K
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={() => setLastRefresh(new Date())}
                            className="w-10 h-10 rounded-lg bg-[#151222] border border-white/[0.07] flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500/40 transition-all"
                            aria-label="Refresh dashboard timestamp"
                        >
                            <FiRefreshCw size={17} />
                        </button>

                        <button
                            type="button"
                            className="relative w-10 h-10 rounded-lg bg-[#151222] border border-white/[0.07] flex items-center justify-center text-gray-400"
                            aria-label="Notifications"
                        >
                            <FiBell size={18} />
                            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-purple-400" />
                        </button>

                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center font-bold text-sm">
                            AD
                        </div>
                    </div>
                </header>


                <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">

                    <div className="xl:col-span-8 relative overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-[#21173b] via-[#151025] to-[#100d1c] p-6 md:p-9">

                        <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border border-purple-400/10" />
                        <div className="absolute -right-10 -top-20 w-72 h-72 rounded-full border border-purple-400/10" />
                        <div className="absolute right-12 top-5 w-52 h-52 rounded-full bg-purple-500/10 blur-[90px]" />

                        <div className="relative z-10">

                            <div className="flex items-center gap-2 text-purple-300 text-xs font-semibold tracking-[0.18em] uppercase">
                                <FiRadio />
                                Intelligence & Monitoring
                            </div>

                            <h1 className="text-3xl md:text-5xl font-bold mt-5 tracking-tight leading-tight">
                                Neural
                                <span className="text-purple-400"> Analytics</span>
                                <br />
                                Control Center
                            </h1>

                            <p className="max-w-xl text-gray-400 text-sm md:text-base mt-4 leading-relaxed">
                                A centralized environment for monitoring user
                                behavior, processing telemetry events and
                                analyzing the Brainwave information system.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 mt-7">

                                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-400/10 border border-green-400/20">
                                    <span className="w-2 h-2 bg-green-400 rounded-full" />
                                    <span className="text-xs text-green-400 font-medium">
                                        Monitoring enabled
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.07]">
                                    <FiClock className="text-gray-500" size={13} />
                                    <span className="text-xs text-gray-400">
                                        Updated {lastRefresh.toLocaleTimeString()}
                                    </span>
                                </div>
                            </div>

                        </div>
                    </div>


                    <div className="xl:col-span-4 bg-[#13101f] border border-white/[0.07] rounded-3xl p-6 flex flex-col justify-between">

                        <div>
                            <div className="flex items-center justify-between">
                                <p className="text-xs text-gray-500 tracking-widest uppercase">
                                    Telemetry throughput
                                </p>
                                <FiActivity className="text-purple-400" />
                            </div>

                            <div className="mt-7">
                                <div className="flex items-end gap-2">
                                    <span className="text-5xl font-bold tracking-tight">
                                        2.84
                                    </span>
                                    <span className="text-gray-500 text-sm mb-2">
                                        K events/min
                                    </span>
                                </div>

                                <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
                                    <FiArrowUpRight />
                                    +14.6% compared to previous period
                                </p>
                            </div>
                        </div>

                        <div className="flex items-end gap-1.5 h-20 mt-8">
                            {[30, 45, 36, 60, 48, 72, 56, 85, 62, 76, 95, 69, 88, 100, 78, 91, 73, 96, 82, 100].map((value, index) => (
                                <div key={index} className="flex-1 rounded-t-sm bg-gradient-to-t from-purple-700/30 to-purple-400" style={{ height: `${value}%`, opacity: 0.45 + value / 200 }} />
                            ))}
                        </div>

                        <div className="flex justify-between text-[10px] text-gray-600 mt-3">
                            <span>12:00</span>
                            <span>12:15</span>
                            <span>12:30</span>
                            <span>12:45</span>
                        </div>
                    </div>
                </section>


                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">

                    {METRICS.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <article key={item.title} className="relative bg-[#13101f] border border-white/[0.07] rounded-2xl p-5 hover:border-purple-500/30 transition-all">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider">
                                        <Icon size={15} />
                                        {item.title}
                                    </div>

                                    <span className="text-gray-700">
                                        <FiMoreHorizontal />
                                    </span>
                                </div>

                                <div className="flex items-end justify-between mt-6">
                                    <div>
                                        <h2 className="text-3xl font-bold">
                                            {item.value}
                                        </h2>
                                        <p className="text-xs text-gray-600 mt-2">
                                            {item.detail}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <span className="flex items-center gap-1 text-xs text-green-400">
                                            {item.positive
                                                ? <FiArrowUpRight />
                                                : <FiArrowDownRight />}
                                            {item.change}
                                        </span>
                                        <p className="text-[10px] text-gray-600 mt-2">
                                            vs previous
                                        </p>
                                    </div>
                                </div>

                                <div className={`absolute bottom-0 left-5 right-5 h-[2px] ${
                                    index === 0 ? "bg-purple-500" :
                                        index === 1 ? "bg-cyan-400" :
                                            index === 2 ? "bg-pink-400" :
                                                "bg-emerald-400"
                                } opacity-50`} />
                            </article>
                        );
                    })}

                </section>


                <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">

                    <article className="xl:col-span-8 bg-[#13101f] border border-white/[0.07] rounded-3xl p-5 md:p-7">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                            <div>
                                <div className="flex items-center gap-2 text-purple-400 text-xs uppercase tracking-widest">
                                    <FiActivity />
                                    Performance intelligence
                                </div>

                                <h2 className="text-xl font-bold mt-2">
                                    System Activity
                                </h2>

                                <p className="text-gray-500 text-xs mt-1">
                                    Telemetry behavior across the platform
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-1 bg-[#0d0b17] border border-white/[0.06] p-1 rounded-xl">
                                {PERIODS.map(item => (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => setPeriod(item)}
                                        aria-pressed={period === item}
                                        className={`px-3 py-2 rounded-lg text-xs transition-all ${
                                            period === item
                                                ? "bg-purple-500/20 text-purple-300"
                                                : "text-gray-500 hover:text-white"
                                        }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-5 mt-7 pb-5 border-b border-white/[0.06]">

                            {[
                                { id: "activity", label: "User Activity", color: "bg-purple-400" },
                                { id: "users", label: "Active Users", color: "bg-cyan-400" },
                                { id: "requests", label: "API Requests", color: "bg-pink-400" }
                            ].map(item => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setMetric(item.id)}
                                    className={`flex items-center gap-2 text-xs transition-all ${
                                        metric === item.id
                                            ? "text-white"
                                            : "text-gray-500 hover:text-gray-300"
                                    }`}
                                >
                                    <span className={`w-2 h-2 rounded-full ${item.color}`} />
                                    {item.label}
                                </button>
                            ))}

                        </div>

                        <div className="mt-7">
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <p className="text-3xl font-bold">
                                        {metric === "activity" ? "94.8%" :
                                            metric === "users" ? "864" : "48.2K"}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {metric === "activity" ? "Activity index" :
                                            metric === "users" ? "Active user accounts" :
                                                "Processed API requests"}
                                    </p>
                                </div>

                                <div className="text-xs text-gray-500 flex items-center gap-2">
                                    <FiCalendar />
                                    {period}
                                </div>
                            </div>

                            <TelemetryChart
                                data={currentData}
                                labels={chart.labels}
                                selected={metric}
                            />
                        </div>

                    </article>


                    <article className="xl:col-span-4 bg-[#13101f] border border-white/[0.07] rounded-3xl p-5 md:p-6">

                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-xs text-cyan-400 uppercase tracking-widest">
                                    Infrastructure
                                </div>
                                <h2 className="text-xl font-bold mt-2">
                                    Network Nodes
                                </h2>
                            </div>

                            <FiLayers className="text-cyan-400" size={21} />
                        </div>

                        <div className="relative mt-7 space-y-0">

                            {NETWORK.map((node, index) => {
                                const Icon = node.icon;

                                return (
                                    <div key={node.code} className="relative flex gap-4">

                                        <div className="relative flex flex-col items-center">
                                            <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 z-10">
                                                <Icon size={19} />
                                            </div>

                                            {index !== NETWORK.length - 1 && (
                                                <div className="w-px h-14 bg-gradient-to-b from-cyan-500/50 to-purple-500/20" />
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0 pb-6">
                                            <div className="flex items-center justify-between gap-2">
                                                <p className="text-sm font-semibold">
                                                    {node.name}
                                                </p>

                                                <span className="text-[10px] text-green-400 flex items-center gap-1">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                                                    {node.status}
                                                </span>
                                            </div>

                                            <div className="flex justify-between mt-2 text-[10px] text-gray-500">
                                                <span>{node.code}</span>
                                                <span>{node.latency}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                        </div>

                        <div className="mt-1 p-3 rounded-xl bg-cyan-500/[0.06] border border-cyan-500/10 flex items-center gap-3">
                            <FiCheckCircle className="text-cyan-400" size={18} />
                            <div>
                                <p className="text-xs text-cyan-300 font-semibold">
                                    Infrastructure operational
                                </p>
                                <p className="text-[10px] text-gray-500 mt-1">
                                    Demonstration node statuses
                                </p>
                            </div>
                        </div>
                    </article>
                </section>


                <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">

                    <article className="xl:col-span-5 bg-[#13101f] border border-white/[0.07] rounded-3xl p-5 md:p-6">

                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-xs text-purple-400 uppercase tracking-widest">
                                    Behavioral analytics
                                </div>
                                <h2 className="text-xl font-bold mt-2">
                                    Activity Heatmap
                                </h2>
                                <p className="text-xs text-gray-500 mt-1">
                                    Distribution of platform interactions
                                </p>
                            </div>

                            <FiActivity className="text-purple-400" size={20} />
                        </div>

                        <div className="mt-7">
                            <div className="flex justify-between text-[10px] text-gray-600 mb-3">
                                {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map(day => (
                                    <span key={day}>{day}</span>
                                ))}
                            </div>

                            <div className="grid grid-cols-12 gap-1.5">
                                {HEATMAP.flatMap((row, rowIndex) =>
                                    row.map((value, colIndex) => (
                                        <div
                                            key={`${rowIndex}-${colIndex}`}
                                            title={`Activity intensity: ${value}/4`}
                                            className={`aspect-square rounded-sm transition-all hover:scale-110 ${
                                                value === 1 ? "bg-purple-950" :
                                                    value === 2 ? "bg-purple-800/70" :
                                                        value === 3 ? "bg-purple-500/70" :
                                                            "bg-purple-300"
                                            }`}
                                        />
                                    ))
                                )}
                            </div>

                            <div className="flex items-center justify-end gap-2 mt-5 text-[10px] text-gray-500">
                                Less
                                {["bg-purple-950", "bg-purple-800/70", "bg-purple-500/70", "bg-purple-300"].map(color => (
                                    <span key={color} className={`w-3 h-3 rounded-sm ${color}`} />
                                ))}
                                More
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-white/[0.06]">
                            <div>
                                <p className="text-2xl font-bold">6.8K</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    Weekly interactions
                                </p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-purple-400">78%</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    Average engagement
                                </p>
                            </div>
                        </div>

                    </article>


                    <article className="xl:col-span-7 bg-[#13101f] border border-white/[0.07] rounded-3xl p-5 md:p-6">

                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <div className="text-xs text-pink-400 uppercase tracking-widest">
                                    Event classification
                                </div>
                                <h2 className="text-xl font-bold mt-2">
                                    Telemetry Breakdown
                                </h2>
                            </div>

                            <FiTerminal className="text-pink-400" size={22} />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-7">
                            {[
                                { label: "Authentication", value: "2,841", width: "82%", color: "bg-purple-500" },
                                { label: "User Actions", value: "4,205", width: "94%", color: "bg-cyan-400" },
                                { label: "API Events", value: "8,120", width: "100%", color: "bg-pink-400" },
                                { label: "System Events", value: "1,420", width: "47%", color: "bg-orange-400" }
                            ].map(item => (
                                <div key={item.label} className="bg-[#0d0b17] border border-white/[0.05] rounded-xl p-3">
                                    <p className="text-[10px] text-gray-500 leading-relaxed min-h-7">
                                        {item.label}
                                    </p>
                                    <p className="text-xl font-bold mt-2">
                                        {item.value}
                                    </p>
                                    <div className="h-1 bg-white/5 rounded-full mt-4 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${item.color}`}
                                            style={{ width: item.width }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 p-4 bg-[#0d0b17] rounded-xl border border-white/[0.05]">
                            <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
                                <FiShield className="text-purple-400" />
                                Event processing overview
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="flex-1 h-2 rounded-full bg-purple-500" />
                                <div className="flex-1 h-2 rounded-full bg-cyan-400" />
                                <div className="flex-1 h-2 rounded-full bg-pink-400" />
                                <div className="flex-1 h-2 rounded-full bg-orange-400" />
                            </div>

                            <div className="flex justify-between gap-2 text-[10px] text-gray-500 mt-3">
                                <span>Collected</span>
                                <span>Validated</span>
                                <span>Processed</span>
                                <span>Stored</span>
                            </div>
                        </div>
                    </article>
                </section>


                <section className="bg-[#13101f] border border-white/[0.07] rounded-3xl overflow-hidden">

                    <div className="p-5 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">

                        <div>
                            <div className="text-xs text-purple-400 uppercase tracking-widest">
                                System observability
                            </div>
                            <h2 className="text-xl font-bold mt-2">
                                Telemetry Event Log
                            </h2>
                            <p className="text-xs text-gray-500 mt-1">
                                Search and inspect recorded system events
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">

                            <div className="relative flex-1 min-w-[180px]">
                                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    value={search}
                                    onChange={event => setSearch(event.target.value)}
                                    placeholder="Search events..."
                                    className="w-full bg-[#0d0b17] border border-white/[0.08] rounded-xl pl-9 pr-3 py-3 text-xs outline-none focus:border-purple-500/50"
                                />
                            </div>

                            <div className="relative">
                                <select
                                    value={eventFilter}
                                    onChange={event => setEventFilter(event.target.value)}
                                    className="appearance-none bg-[#0d0b17] border border-white/[0.08] rounded-xl pl-3 pr-9 py-3 text-xs text-gray-300 outline-none focus:border-purple-500/50"
                                >
                                    <option value="All">All events</option>
                                    <option value="Success">Success</option>
                                    <option value="Warning">Warning</option>
                                </select>
                                <FiFilter className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={13} />
                            </div>

                            <button
                                type="button"
                                onClick={exportReport}
                                className="flex items-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-500 rounded-xl text-xs font-semibold transition-all"
                            >
                                <FiDownload />
                                Export
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left min-w-[760px]">
                            <thead>
                            <tr className="bg-[#0d0b17] border-y border-white/[0.06] text-[10px] uppercase tracking-widest text-gray-500">
                                <th className="px-6 py-4 font-medium">Event ID</th>
                                <th className="px-6 py-4 font-medium">User</th>
                                <th className="px-6 py-4 font-medium">Event description</th>
                                <th className="px-6 py-4 font-medium">Module</th>
                                <th className="px-6 py-4 font-medium">Timestamp</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-white/[0.05]">
                            {filteredEvents.map(event => {
                                const color = COLORS[event.color];

                                return (
                                    <tr
                                        key={event.id}
                                        className="hover:bg-white/[0.02] transition-colors"
                                    >
                                        <td className="px-6 py-4 text-xs font-mono text-purple-300">
                                            {event.id}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-[10px] font-semibold">
                                                    {event.initials}
                                                </div>
                                                <span className="text-xs font-medium whitespace-nowrap">
                                                        {event.user}
                                                    </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-xs text-gray-300">
                                            {event.event}
                                        </td>

                                        <td className="px-6 py-4">
                                                <span className={`text-[10px] px-2.5 py-1 rounded-md border ${color.text} ${color.bg} ${color.border}`}>
                                                    {event.module}
                                                </span>
                                        </td>

                                        <td className="px-6 py-4 text-xs text-gray-500 font-mono">
                                            {event.time}
                                        </td>

                                        <td className="px-6 py-4">
                                                <span className={`flex items-center gap-2 text-xs ${
                                                    event.status === "Success"
                                                        ? "text-green-400"
                                                        : "text-orange-400"
                                                }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                                        event.status === "Success"
                                                            ? "bg-green-400"
                                                            : "bg-orange-400"
                                                    }`} />
                                                    {event.status}
                                                </span>
                                        </td>
                                    </tr>
                                );
                            })}
                            </tbody>
                        </table>

                        {filteredEvents.length === 0 && (
                            <div className="py-12 text-center text-sm text-gray-500">
                                No telemetry events found.
                            </div>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-white/[0.06]">
                        <p className="text-xs text-gray-500">
                            Showing {filteredEvents.length} of {EVENTS.length} events
                        </p>

                        <span className="text-xs text-purple-400 flex items-center gap-2">
                            <FiRadio />
                            Demo event stream
                        </span>
                    </div>
                </section>


                <footer className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 pb-5 border-t border-white/[0.06]">
                    <div>
                        <p className="text-xs text-gray-400 font-semibold tracking-widest">
                            BRAINWAVE INTELLIGENCE
                        </p>
                        <p className="text-[10px] text-gray-600 mt-1">
                            Analytics & Telemetry Environment © 2026
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-[10px] text-gray-500">
                        <span>React Interface</span>
                        <span className="text-gray-700">•</span>
                        <span>Telemetry Dashboard</span>
                        <span className="text-gray-700">•</span>
                        <span className="text-purple-400">v2.0</span>
                    </div>
                </footer>

            </div>
        </main>
    );
};

export default AnalyticsDashboard;