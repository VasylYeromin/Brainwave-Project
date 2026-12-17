
import React, { useEffect, useMemo, useState } from "react";

import {
    FiActivity,
    FiAlertCircle,
    FiArrowDown,
    FiArrowRight,
    FiArrowUpRight,
    FiCheck,
    FiCheckCircle,
    FiChevronDown,
    FiClock,
    FiCode,
    FiCopy,
    FiCpu,
    FiDatabase,
    FiFilter,
    FiGlobe,
    FiLayers,
    FiRefreshCw,
    FiSearch,
    FiServer,
    FiSettings,
    FiTerminal,
    FiWifi,
    FiZap,
    FiX,
} from "react-icons/fi";

const initialIntegrations = [
    {
        id: 1,
        name: "React Frontend",
        category: "Frontend",
        description:
            "Main user interface responsible for dashboards, navigation, user interaction and application data presentation.",
        technology: "React.js",
        version: "18.x",
        status: "Configured",
        address: "localhost:3000",
        icon: FiCode,
        color: "purple",
        details: [
            "Interactive dashboard components",
            "Client-side navigation",
            "REST API communication",
        ],
    },
    {
        id: 2,
        name: "Node.js Backend",
        category: "Backend",
        description:
            "Server-side application responsible for API routes, business logic and communication between application layers.",
        technology: "Node.js / Express",
        version: "Express",
        status: "Configured",
        address: "localhost:3000/api",
        icon: FiServer,
        color: "green",
        details: [
            "Express application server",
            "REST API endpoints",
            "Request and response processing",
        ],
    },
    {
        id: 3,
        name: "MongoDB Database",
        category: "Database",
        description:
            "Database layer used to store and manage application information through MongoDB and Mongoose.",
        technology: "MongoDB",
        version: "Mongoose",
        status: "Configured",
        address: "Brainwave Cluster",
        icon: FiDatabase,
        color: "emerald",
        details: [
            "Persistent application data",
            "Mongoose data models",
            "Database queries and operations",
        ],
    },
    {
        id: 4,
        name: "C++ Telemetry Engine",
        category: "Native Module",
        description:
            "Native C++ and MFC module designed to collect, process and display telemetry samples.",
        technology: "C++ / MFC",
        version: "Native",
        status: "Demo",
        address: "Local native module",
        icon: FiCpu,
        color: "cyan",
        details: [
            "Telemetry sample processing",
            "Native Windows application",
            "System monitoring interface",
        ],
    },
    {
        id: 5,
        name: "OpenGL Renderer",
        category: "Visualization",
        description:
            "C++ visualization module designed for rendering and displaying 3D system representations.",
        technology: "OpenGL / C++",
        version: "OpenGL",
        status: "Demo",
        address: "Local rendering module",
        icon: FiLayers,
        color: "blue",
        details: [
            "3D scene representation",
            "Graphics rendering",
            "Visualization of system structures",
        ],
    },
];

const endpoints = [
    {
        method: "GET",
        path: "/api/dashboard",
        description: "Retrieve dashboard statistics",
        category: "Dashboard",
    },
    {
        method: "GET",
        path: "/api/posts",
        description: "Retrieve application posts",
        category: "Content",
    },
    {
        method: "GET",
        path: "/api/tickets",
        description: "Retrieve support tickets",
        category: "Support",
    },
    {
        method: "GET",
        path: "/api/users",
        description: "Retrieve user information",
        category: "Users",
    },
    {
        method: "GET",
        path: "/api/updates",
        description: "Retrieve system updates",
        category: "Updates",
    },
];

const logs = [
    {
        id: 1,
        type: "success",
        title: "Frontend module initialized",
        description: "React interface is included in the application architecture.",
        time: "Initialization",
    },
    {
        id: 2,
        type: "success",
        title: "Backend configuration loaded",
        description: "Express API routes are listed in the integration registry.",
        time: "Configuration",
    },
    {
        id: 3,
        type: "info",
        title: "Database integration configured",
        description: "MongoDB and Mongoose are included in the application stack.",
        time: "Configuration",
    },
    {
        id: 4,
        type: "warning",
        title: "Native telemetry verification pending",
        description: "The native C++ module connection has not been verified by this interface.",
        time: "Verification",
    },
];

const colorStyles = {
    purple: {
        icon: "bg-purple-500/10 text-purple-300 border-purple-500/20",
        border: "hover:border-purple-500/30",
    },
    green: {
        icon: "bg-green-500/10 text-green-300 border-green-500/20",
        border: "hover:border-green-500/30",
    },
    emerald: {
        icon: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
        border: "hover:border-emerald-500/30",
    },
    cyan: {
        icon: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
        border: "hover:border-cyan-500/30",
    },
    blue: {
        icon: "bg-blue-500/10 text-blue-300 border-blue-500/20",
        border: "hover:border-blue-500/30",
    },
};

const tabs = [
    "Overview",
    "Modules",
    "API Endpoints",
    "Activity Logs",
];

const StatusBadge = ({ status }) => {
    const configured = status === "Configured";

    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                configured
                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                    : "border-amber-500/20 bg-amber-500/10 text-amber-300"
            }`}
        >
            <span
                className={`h-1.5 w-1.5 rounded-full ${
                    configured ? "bg-emerald-400" : "bg-amber-400"
                }`}
            />

            {status}
        </span>
    );
};

const SectionHeading = ({ eyebrow, title, description }) => (
    <div className="mb-6">
        {eyebrow && (
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-purple-400">
                {eyebrow}
            </p>
        )}

        <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {title}
        </h2>

        {description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
                {description}
            </p>
        )}
    </div>
);

const IntegrationHub = () => {
    const [integrations] = useState(initialIntegrations);

    const [activeTab, setActiveTab] = useState("Overview");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [expanded, setExpanded] = useState(null);

    const [refreshing, setRefreshing] = useState(false);
    const [copied, setCopied] = useState("");
    const [notifications, setNotifications] = useState([]);

    const configuredCount = integrations.filter(
        (item) => item.status === "Configured"
    ).length;

    const demoCount = integrations.filter(
        (item) => item.status === "Demo"
    ).length;

    const filteredIntegrations = useMemo(() => {
        return integrations.filter((item) => {
            const query = search.toLowerCase().trim();

            const matchesSearch =
                item.name.toLowerCase().includes(query) ||
                item.technology.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);

            const matchesFilter = filter === "All" || item.status === filter;

            return matchesSearch && matchesFilter;
        });
    }, [integrations, search, filter]);

    const showNotification = (message) => {
        const id = Date.now() + Math.random();

        setNotifications((previous) => [
            ...previous.slice(-2),
            { id, message },
        ]);
    };

    const dismissNotification = (id) => {
        setNotifications((previous) =>
            previous.filter((item) => item.id !== id)
        );
    };

    useEffect(() => {
        if (notifications.length === 0) return;

        const timer = window.setTimeout(() => {
            setNotifications((previous) => previous.slice(1));
        }, 4500);

        return () => window.clearTimeout(timer);
    }, [notifications]);

    const refreshIntegrations = () => {
        if (refreshing) return;

        setRefreshing(true);

        window.setTimeout(() => {
            setRefreshing(false);
            showNotification("Integration overview refreshed.");
        }, 800);
    };

    const copyEndpoint = async (path) => {
        try {
            await navigator.clipboard.writeText(path);

            setCopied(path);
            showNotification("Endpoint copied to clipboard.");

            window.setTimeout(() => {
                setCopied((current) =>
                    current === path ? "" : current
                );
            }, 1800);
        } catch {
            showNotification("Clipboard access is unavailable.");
        }
    };

    const selectTab = (tab) => {
        setActiveTab(tab);
        setExpanded(null);
    };

    const stats = [
        {
            label: "Total Modules",
            value: integrations.length,
            description: "Registered components",
            icon: FiLayers,
            color: "text-purple-300",
            border: "border-purple-500/20",
        },
        {
            label: "Configured",
            value: configuredCount,
            description: "Configured components",
            icon: FiCheckCircle,
            color: "text-emerald-300",
            border: "border-emerald-500/20",
        },
        {
            label: "Demo Modules",
            value: demoCount,
            description: "Awaiting verification",
            icon: FiActivity,
            color: "text-amber-300",
            border: "border-amber-500/20",
        },
        {
            label: "API Endpoints",
            value: endpoints.length,
            description: "Listed backend routes",
            icon: FiGlobe,
            color: "text-cyan-300",
            border: "border-cyan-500/20",
        },
    ];

    return (
        <section id="integration-hub" className="relative isolate scroll-mt-24 overflow-hidden bg-[#080914] px-4 py-24 text-white sm:px-6 lg:px-10">

            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

            <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

            <div className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/[0.06] blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl">

                <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/[0.08] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-purple-300">
                            <FiLayers size={14} />
                            Brainwave Architecture
                        </div>

                        <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Integration{" "}
                            <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                                Hub
                            </span>
                        </h1>

                        <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                            A centralized overview of the Brainwave
                            application architecture. Explore frontend
                            components, backend services, database
                            configuration, native telemetry and 3D
                            visualization modules.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                            {[
                                "React",
                                "Node.js",
                                "MongoDB",
                                "C++",
                                "OpenGL",
                            ].map((technology) => (
                                <span
                                    key={technology}
                                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-gray-400"
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                            <span className="h-2 w-2 rounded-full bg-purple-400" />

                            <span className="text-xs font-medium text-gray-400">
                                Architecture overview
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={refreshIntegrations}
                            disabled={refreshing}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-purple-900/20 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
                        >
                            <FiRefreshCw
                                className={
                                    refreshing ? "animate-spin" : ""
                                }
                            />

                            {refreshing ? "Refreshing..." : "Refresh View"}
                        </button>
                    </div>
                </div>

                <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className={`group relative overflow-hidden rounded-2xl border ${stat.border} bg-[#111321]/80 p-5 transition duration-300 hover:-translate-y-1 hover:bg-[#15182a]`}
                            >
                                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/[0.02] blur-2xl transition group-hover:bg-white/[0.05]" />

                                <div className="relative flex items-center justify-between">
                                    <p className="text-xs font-medium text-gray-500">
                                        {stat.label}
                                    </p>

                                    <Icon
                                        className={stat.color}
                                        size={20}
                                    />
                                </div>

                                <div className="relative mt-5 flex items-end gap-2">
                                    <span className="text-4xl font-black tracking-tight text-white">
                                        {stat.value}
                                    </span>

                                    <span className="mb-1 text-xs text-gray-600">
                                        items
                                    </span>
                                </div>

                                <p className="relative mt-2 text-xs text-gray-500">
                                    {stat.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                <div className="mb-9 border-b border-white/[0.08]">
                    <div className="flex gap-2 overflow-x-auto pb-3">
                        {tabs.map((tab) => {
                            const active = activeTab === tab;

                            return (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => selectTab(tab)}
                                    aria-pressed={active}
                                    className={`shrink-0 rounded-xl px-4 py-3 text-xs font-semibold transition sm:text-sm ${
                                        active
                                            ? "border border-purple-500/20 bg-purple-500/10 text-purple-300"
                                            : "border border-transparent text-gray-500 hover:border-white/[0.06] hover:bg-white/[0.04] hover:text-white"
                                    }`}
                                >
                                    {tab}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {activeTab === "Overview" && (
                    <div className="space-y-10">

                        <div className="rounded-3xl border border-white/[0.08] bg-[#111321]/80 p-5 sm:p-8">

                            <SectionHeading
                                eyebrow="System structure"
                                title="Integration Architecture"
                                description="Logical representation of the Brainwave application layers and their responsibilities."
                            />

                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">

                                <div className="rounded-2xl border border-purple-500/20 bg-purple-500/[0.05] p-5">
                                    <div className="mb-5 flex items-center gap-3">
                                        <div className="rounded-xl border border-purple-500/20 bg-purple-500/10 p-3 text-purple-300">
                                            <FiCode size={23} />
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-white">
                                                Frontend Layer
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                React Application
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        {[
                                            "User Interface",
                                            "Analytics Dashboard",
                                            "Telemetry Interface",
                                            "Data Presentation",
                                        ].map((item) => (
                                            <div
                                                key={item}
                                                className="rounded-lg border border-white/[0.05] bg-black/20 px-3 py-2.5 text-xs text-gray-400"
                                            >
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col items-center justify-center gap-2 py-3 text-center">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
                                        Communication
                                    </span>

                                    <FiArrowRight
                                        size={27}
                                        className="hidden text-purple-300 lg:block"
                                    />

                                    <FiArrowDown
                                        size={25}
                                        className="text-purple-300 lg:hidden"
                                    />

                                    <span className="rounded-full border border-purple-500/20 bg-purple-500/[0.06] px-3 py-1.5 text-[10px] text-purple-300">
                                        HTTP / REST API
                                    </span>
                                </div>

                                <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.05] p-5">
                                    <div className="mb-5 flex items-center gap-3">
                                        <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-cyan-300">
                                            <FiServer size={23} />
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-white">
                                                Backend Layer
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                Node.js / Express
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        {[
                                            "REST API",
                                            "Business Logic",
                                            "Request Processing",
                                            "Database Operations",
                                        ].map((item) => (
                                            <div
                                                key={item}
                                                className="rounded-lg border border-white/[0.05] bg-black/20 px-3 py-2.5 text-xs text-gray-400"
                                            >
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="my-6 flex flex-col items-center gap-2">
                                <div className="h-8 w-px bg-gradient-to-b from-cyan-400/60 to-emerald-400/60" />

                                <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                                    Data and Native Modules
                                </span>

                                <div className="h-8 w-px bg-gradient-to-b from-emerald-400/60 to-purple-400/60" />
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                {[
                                    {
                                        title: "MongoDB",
                                        subtitle: "Persistent Storage",
                                        description: "Application data management",
                                        icon: FiDatabase,
                                        color: "emerald",
                                    },
                                    {
                                        title: "C++ Telemetry",
                                        subtitle: "Native Processing",
                                        description: "Telemetry sample processing",
                                        icon: FiCpu,
                                        color: "blue",
                                    },
                                    {
                                        title: "OpenGL",
                                        subtitle: "3D Visualization",
                                        description: "Graphics rendering",
                                        icon: FiLayers,
                                        color: "cyan",
                                    },
                                ].map((module) => {
                                    const Icon = module.icon;
                                    const style = colorStyles[module.color];

                                    return (
                                        <div
                                            key={module.title}
                                            className="rounded-2xl border border-white/[0.07] bg-black/20 p-4 transition hover:border-white/15"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`rounded-xl border p-3 ${style.icon}`}>
                                                    <Icon size={21} />
                                                </div>

                                                <div>
                                                    <h3 className="text-sm font-bold text-white">
                                                        {module.title}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {module.subtitle}
                                                    </p>
                                                </div>
                                            </div>

                                            <p className="mt-4 text-xs text-gray-500">
                                                {module.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            <p className="mt-6 text-center text-[10px] leading-5 text-gray-600">
                                Conceptual architecture diagram. It represents
                                the intended system structure and does not
                                independently verify communication between modules.
                            </p>
                        </div>

                        <div>
                            <SectionHeading
                                eyebrow="Technology stack"
                                title="Core System Modules"
                                description="The primary technologies and components used in the Brainwave application."
                            />

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {integrations.map((item) => {
                                    const Icon = item.icon;
                                    const style = colorStyles[item.color];

                                    return (
                                        <div
                                            key={item.id}
                                            className={`group rounded-2xl border border-white/[0.08] bg-[#111321]/80 p-5 transition duration-300 hover:-translate-y-1 ${style.border}`}
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div className={`rounded-xl border p-3 ${style.icon}`}>
                                                    <Icon size={22} />
                                                </div>

                                                <StatusBadge status={item.status} />
                                            </div>

                                            <h3 className="mt-5 text-base font-bold text-white">
                                                {item.name}
                                            </h3>

                                            <p className="mt-2 min-h-[60px] text-xs leading-6 text-gray-500">
                                                {item.description}
                                            </p>

                                            <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4">
                                                <span className="text-xs text-gray-500">
                                                    {item.technology}
                                                </span>

                                                <span className="text-xs text-gray-400">
                                                    {item.version}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/[0.08] bg-[#111321]/80 p-5 sm:p-7">
                            <div className="mb-6 flex items-center justify-between gap-4">
                                <div>
                                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                                        Backend communication
                                    </p>

                                    <h2 className="text-lg font-bold text-white">
                                        API Endpoint Preview
                                    </h2>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Registered backend routes
                                    </p>
                                </div>

                                <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-cyan-300">
                                    <FiTerminal size={22} />
                                </div>
                            </div>

                            <div className="space-y-3">
                                {endpoints.slice(0, 3).map((endpoint) => (
                                    <div
                                        key={endpoint.path}
                                        className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.06] bg-black/20 p-4 sm:flex-row sm:items-center"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                                                {endpoint.method}
                                            </span>

                                            <code className="text-xs text-cyan-300">
                                                {endpoint.path}
                                            </code>
                                        </div>

                                        <span className="text-xs text-gray-500">
                                            {endpoint.description}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={() => selectTab("API Endpoints")}
                                className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-purple-300 transition hover:text-purple-200"
                            >
                                Explore all endpoints
                                <FiArrowUpRight />
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === "Modules" && (
                    <div>
                        <SectionHeading
                            eyebrow="Module registry"
                            title="System Module Management"
                            description="Search and inspect the technologies registered in the Brainwave architecture."
                        />

                        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                            <div className="relative flex-1">
                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search modules, technologies or categories..."
                                    aria-label="Search modules"
                                    className="w-full rounded-xl border border-white/10 bg-[#111321] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500/50"
                                />
                            </div>

                            <div className="relative">
                                <FiFilter className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />

                                <select
                                    value={filter}
                                    onChange={(event) => setFilter(event.target.value)}
                                    aria-label="Filter modules by status"
                                    className="w-full appearance-none rounded-xl border border-white/10 bg-[#111321] py-3.5 pl-10 pr-10 text-sm text-gray-300 outline-none transition focus:border-purple-500/50 sm:w-48"
                                >
                                    <option value="All">All statuses</option>
                                    <option value="Configured">Configured</option>
                                    <option value="Demo">Demo</option>
                                </select>

                                <FiChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                            </div>
                        </div>

                        <div className="mb-4 flex items-center justify-between">
                            <p className="text-xs text-gray-500">
                                Showing{" "}
                                <span className="font-bold text-white">
                                    {filteredIntegrations.length}
                                </span>{" "}
                                of {integrations.length} modules
                            </p>

                            {(search || filter !== "All") && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setFilter("All");
                                    }}
                                    className="text-xs font-semibold text-purple-300 transition hover:text-white"
                                >
                                    Clear filters
                                </button>
                            )}
                        </div>

                        <div className="space-y-3">
                            {filteredIntegrations.map((item) => {
                                const Icon = item.icon;
                                const style = colorStyles[item.color];
                                const isExpanded = expanded === item.id;

                                return (
                                    <div
                                        key={item.id}
                                        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111321]/80 transition hover:border-purple-500/20"
                                    >
                                        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                                            <div className="flex items-center gap-4">
                                                <div className={`rounded-xl border p-3 ${style.icon}`}>
                                                    <Icon size={23} />
                                                </div>

                                                <div>
                                                    <h3 className="font-bold text-white">
                                                        {item.name}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {item.category} · {item.technology}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-3">
                                                <StatusBadge status={item.status} />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setExpanded(
                                                            isExpanded ? null : item.id
                                                        )
                                                    }
                                                    aria-expanded={isExpanded}
                                                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-400 transition hover:border-purple-500/40 hover:text-white"
                                                >
                                                    {isExpanded ? "Hide details" : "View details"}

                                                    <FiChevronDown
                                                        className={`transition ${isExpanded ? "rotate-180" : ""}`}
                                                    />
                                                </button>
                                            </div>
                                        </div>

                                        {isExpanded && (
                                            <div className="grid grid-cols-1 gap-6 border-t border-white/[0.07] bg-black/20 p-5 md:grid-cols-2">
                                                <div>
                                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
                                                        Module description
                                                    </p>

                                                    <p className="mt-2 text-sm leading-6 text-gray-400">
                                                        {item.description}
                                                    </p>

                                                    <p className="mt-5 text-[10px] font-bold uppercase tracking-widest text-gray-600">
                                                        Module address
                                                    </p>

                                                    <p className="mt-2 break-all text-sm text-cyan-300">
                                                        {item.address}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
                                                        Module capabilities
                                                    </p>

                                                    <div className="mt-3 space-y-2">
                                                        {item.details.map((detail) => (
                                                            <div
                                                                key={detail}
                                                                className="flex items-center gap-2 text-xs text-gray-400"
                                                            >
                                                                <FiCheck className="shrink-0 text-purple-400" />

                                                                {detail}
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                                                        <p className="text-[10px] uppercase tracking-widest text-gray-600">
                                                            Verification status
                                                        </p>

                                                        <div className="mt-2">
                                                            <StatusBadge status={item.status} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}

                            {filteredIntegrations.length === 0 && (
                                <div className="rounded-2xl border border-white/10 bg-[#111321] px-5 py-14 text-center">
                                    <FiSearch
                                        className="mx-auto mb-4 text-gray-600"
                                        size={28}
                                    />

                                    <h3 className="font-bold text-white">
                                        No modules found
                                    </h3>

                                    <p className="mt-2 text-xs text-gray-500">
                                        Try another search term or change the selected filter.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === "API Endpoints" && (
                    <div>
                        <SectionHeading
                            eyebrow="Backend registry"
                            title="API Endpoint Registry"
                            description="Reference list of the backend routes used by the Brainwave application."
                        />

                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#111321]/80 p-5">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3 text-cyan-300">
                                    <FiTerminal size={21} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-white">
                                        API Base URL
                                    </p>

                                    <code className="mt-1 block text-xs text-cyan-300">
                                        http://localhost:3000
                                    </code>
                                </div>
                            </div>

                            <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                Local development
                            </span>
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111321]/80">
                            <div className="hidden grid-cols-[100px_1.2fr_1.5fr_100px] gap-4 border-b border-white/10 bg-white/[0.03] px-5 py-4 text-[10px] font-bold uppercase tracking-widest text-gray-500 md:grid">
                                <span>Method</span>
                                <span>Endpoint</span>
                                <span>Description</span>
                                <span>Action</span>
                            </div>

                            {endpoints.map((endpoint) => (
                                <div
                                    key={endpoint.path}
                                    className="grid grid-cols-1 gap-3 border-b border-white/[0.06] px-5 py-5 last:border-0 md:grid-cols-[100px_1.2fr_1.5fr_100px] md:items-center md:gap-4"
                                >
                                    <div>
                                        <span className="inline-flex rounded-md bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                                            {endpoint.method}
                                        </span>
                                    </div>

                                    <code className="break-all text-xs text-cyan-300">
                                        {endpoint.path}
                                    </code>

                                    <div>
                                        <p className="text-sm text-gray-300">
                                            {endpoint.description}
                                        </p>

                                        <p className="mt-1 text-[10px] text-gray-600">
                                            {endpoint.category}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => copyEndpoint(endpoint.path)}
                                        className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400 transition hover:border-purple-500/40 hover:text-white"
                                    >
                                        {copied === endpoint.path ? (
                                            <FiCheck className="text-emerald-400" />
                                        ) : (
                                            <FiCopy />
                                        )}

                                        {copied === endpoint.path ? "Copied" : "Copy"}
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 rounded-2xl border border-cyan-500/15 bg-cyan-500/[0.04] p-5">
                            <div className="flex items-center gap-3">
                                <FiAlertCircle
                                    className="text-cyan-300"
                                    size={20}
                                />

                                <h3 className="text-sm font-bold text-white">
                                    API Configuration
                                </h3>
                            </div>

                            <p className="mt-3 text-xs leading-6 text-gray-500">
                                The addresses above are route references for
                                the local application. Their availability
                                depends on the backend server and the
                                corresponding route implementations.
                            </p>
                        </div>
                    </div>
                )}

                {activeTab === "Activity Logs" && (
                    <div>
                        <SectionHeading
                            eyebrow="System events"
                            title="Integration Activity"
                            description="Illustrative events describing module configuration and verification status."
                        />

                        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-amber-500/15 bg-amber-500/[0.04] p-4">
                            <FiAlertCircle
                                className="shrink-0 text-amber-300"
                                size={19}
                            />

                            <p className="text-xs leading-5 text-gray-400">
                                These are example interface records, not a
                                live server log or a real-time event stream.
                            </p>
                        </div>

                        <div className="space-y-3">
                            {logs.map((log) => (
                                <div
                                    key={log.id}
                                    className="flex gap-4 rounded-2xl border border-white/[0.08] bg-[#111321]/80 p-5 transition hover:border-white/[0.14]"
                                >
                                    <div
                                        className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                                            log.type === "success"
                                                ? "bg-emerald-500/10 text-emerald-300"
                                                : log.type === "warning"
                                                    ? "bg-amber-500/10 text-amber-300"
                                                    : "bg-cyan-500/10 text-cyan-300"
                                        }`}
                                    >
                                        {log.type === "success" ? (
                                            <FiCheckCircle size={19} />
                                        ) : log.type === "warning" ? (
                                            <FiAlertCircle size={19} />
                                        ) : (
                                            <FiActivity size={19} />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap justify-between gap-2">
                                            <h3 className="text-sm font-bold text-white">
                                                {log.title}
                                            </h3>

                                            <span className="inline-flex items-center gap-1.5 text-[10px] text-gray-600">
                                                <FiClock />
                                                {log.time}
                                            </span>
                                        </div>

                                        <p className="mt-2 text-xs leading-6 text-gray-500">
                                            {log.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">

                    <div className="rounded-2xl border border-white/[0.07] bg-[#111321]/70 p-5 transition hover:border-cyan-500/20">
                        <div className="mb-4 inline-flex rounded-xl bg-cyan-500/10 p-3 text-cyan-300">
                            <FiWifi size={21} />
                        </div>

                        <h3 className="text-sm font-bold text-white">
                            Communication Layer
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-gray-500">
                            REST-based communication between the React
                            frontend and the Node.js backend.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-[#111321]/70 p-5 transition hover:border-purple-500/20">
                        <div className="mb-4 inline-flex rounded-xl bg-purple-500/10 p-3 text-purple-300">
                            <FiZap size={21} />
                        </div>

                        <h3 className="text-sm font-bold text-white">
                            Data Processing
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-gray-500">
                            Structured handling of application information,
                            database records and telemetry data.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-[#111321]/70 p-5 transition hover:border-emerald-500/20">
                        <div className="mb-4 inline-flex rounded-xl bg-emerald-500/10 p-3 text-emerald-300">
                            <FiSettings size={21} />
                        </div>

                        <h3 className="text-sm font-bold text-white">
                            Modular Architecture
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-gray-500">
                            Independent application components designed to
                            support maintainability and future extension.
                        </p>
                    </div>
                </div>

                <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 text-[10px] text-gray-600 sm:flex-row sm:items-center">
                    <span>
                        Brainwave Integration Hub · System Architecture
                    </span>

                    <span className="flex items-center gap-2">
                        <FiActivity className="text-purple-400" />
                        Application integration overview
                    </span>
                </div>
            </div>

            <div className="fixed bottom-5 right-5 z-[100] flex w-[calc(100%-40px)] max-w-sm flex-col gap-2" aria-live="polite">
                {notifications.map((notification) => (
                    <div
                        key={notification.id}
                        className="flex items-center gap-3 rounded-xl border border-purple-500/20 bg-[#17172a] px-4 py-3 text-xs text-gray-200 shadow-xl shadow-black/30"
                    >
                        <FiCheckCircle className="shrink-0 text-emerald-400" />

                        <span className="flex-1">
                            {notification.message}
                        </span>

                        <button
                            type="button"
                            onClick={() => dismissNotification(notification.id)}
                            aria-label="Dismiss notification"
                            className="text-gray-500 transition hover:text-white"
                        >
                            <FiX size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default IntegrationHub;