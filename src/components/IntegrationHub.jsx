
import React, { useMemo, useState } from "react";
import {
    FiActivity,
    FiAlertCircle,
    FiArrowDown,
    FiArrowRight,
    FiCheckCircle,
    FiChevronDown,
    FiChevronRight,
    FiCode,
    FiCopy,
    FiDatabase,
    FiFilter,
    FiLayers,
    FiSearch,
    FiServer,
    FiShield,
    FiTerminal,
    FiZap,
} from "react-icons/fi";

const modules = [
    {
        id: "frontend",
        name: "React Frontend",
        category: "Frontend",
        description:
            "The main user interface responsible for navigation, visualization, analytics and user interaction.",
        technology: "React.js",
        status: "Configured",
        icon: FiLayers,
        color: "purple",
        details: [
            "Component-based architecture",
            "Interactive dashboard",
            "Responsive interface",
            "Client-side state management",
        ],
    },
    {
        id: "backend",
        name: "Node.js Backend",
        category: "Backend",
        description:
            "The server-side layer responsible for processing requests and connecting application modules.",
        technology: "Node.js / Express",
        status: "Configured",
        icon: FiServer,
        color: "cyan",
        details: [
            "REST API architecture",
            "HTTP request handling",
            "Application data processing",
            "Frontend communication",
        ],
    },
    {
        id: "database",
        name: "MongoDB Database",
        category: "Database",
        description:
            "The database layer used for storing and managing application information.",
        technology: "MongoDB / Mongoose",
        status: "Configured",
        icon: FiDatabase,
        color: "emerald",
        details: [
            "Document-oriented storage",
            "Mongoose data models",
            "Persistent application data",
            "Backend database connection",
        ],
    },
    {
        id: "telemetry",
        name: "C++ Telemetry Engine",
        category: "Native Module",
        description:
            "A native module concept for collecting, processing and preparing telemetry samples.",
        technology: "C++ / MFC",
        status: "Demo",
        icon: FiActivity,
        color: "orange",
        details: [
            "Telemetry sample processing",
            "Metric collection",
            "Threshold monitoring",
            "CSV export concept",
        ],
    },
    {
        id: "renderer",
        name: "OpenGL Renderer",
        category: "Visualization",
        description:
            "A native visualization module designed to display telemetry-related data in a 3D environment.",
        technology: "C++ / OpenGL",
        status: "Demo",
        icon: FiCode,
        color: "pink",
        details: [
            "3D object rendering",
            "Scene visualization",
            "Interactive camera concept",
            "Telemetry visualization concept",
        ],
    },
];

const endpoints = [
    {
        method: "GET",
        path: "/api/dashboard",
        description: "Dashboard statistics and overview information.",
        group: "Dashboard",
    },
    {
        method: "GET",
        path: "/api/posts",
        description: "Retrieve application posts.",
        group: "Content",
    },
    {
        method: "POST",
        path: "/api/posts",
        description: "Create a new application post.",
        group: "Content",
    },
    {
        method: "GET",
        path: "/api/tickets",
        description: "Retrieve support tickets.",
        group: "Support",
    },
    {
        method: "POST",
        path: "/api/tickets",
        description: "Create a support ticket.",
        group: "Support",
    },
    {
        method: "GET",
        path: "/api/users",
        description: "Retrieve user information.",
        group: "Users",
    },
    {
        method: "GET",
        path: "/api/updates",
        description: "Retrieve application updates.",
        group: "Updates",
    },
];

const activityItems = [
    {
        title: "Frontend module initialized",
        description: "React interface module is represented in the architecture.",
        time: "Architecture",
        type: "success",
    },
    {
        title: "Backend communication layer",
        description: "Express REST API is included in the application architecture.",
        time: "Architecture",
        type: "info",
    },
    {
        title: "Database module configured",
        description: "MongoDB is used as the application's database layer.",
        time: "Architecture",
        type: "success",
    },
    {
        title: "Telemetry module demonstration",
        description: "Native telemetry functionality is represented as a separate module.",
        time: "Demo",
        type: "warning",
    },
    {
        title: "3D visualization demonstration",
        description: "OpenGL is represented as a native visualization module.",
        time: "Demo",
        type: "warning",
    },
];

const colorStyles = {
    purple: {
        icon: "text-purple-300",
        iconBg: "bg-purple-500/10",
        border: "border-purple-500/20",
        badge: "bg-purple-500/10 text-purple-300 border-purple-500/20",
        bar: "bg-purple-400",
    },
    cyan: {
        icon: "text-cyan-300",
        iconBg: "bg-cyan-500/10",
        border: "border-cyan-500/20",
        badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
        bar: "bg-cyan-400",
    },
    emerald: {
        icon: "text-emerald-300",
        iconBg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
        badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
        bar: "bg-emerald-400",
    },
    orange: {
        icon: "text-orange-300",
        iconBg: "bg-orange-500/10",
        border: "border-orange-500/20",
        badge: "bg-orange-500/10 text-orange-300 border-orange-500/20",
        bar: "bg-orange-400",
    },
    pink: {
        icon: "text-pink-300",
        iconBg: "bg-pink-500/10",
        border: "border-pink-500/20",
        badge: "bg-pink-500/10 text-pink-300 border-pink-500/20",
        bar: "bg-pink-400",
    },
};

const getColorStyle = (color) => {
    return colorStyles[color] || colorStyles.purple;
};

const statusStyles = {
    Configured: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    Demo: "bg-orange-500/10 text-orange-300 border-orange-500/20",
    Planned: "bg-slate-500/10 text-slate-300 border-slate-500/20",
};

const getStatusStyle = (status) => {
    return statusStyles[status] || statusStyles.Planned;
};

const MetricCard = ({ title, value, description, icon: Icon, color }) => {
    const style = getColorStyle(color);
    const MetricIcon = Icon || FiActivity;

    return (
        <div className="rounded-2xl border border-white/10 bg-[#10111e] p-5 transition-colors duration-200 hover:border-white/20">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm text-slate-400">{title}</p>
                    <p className="mt-3 text-3xl font-bold text-white">{value}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                        {description}
                    </p>
                </div>

                <div className={`rounded-xl p-3 ${style.iconBg}`}>
                    <MetricIcon className={`h-5 w-5 ${style.icon}`} />
                </div>
            </div>
        </div>
    );
};

const StatusBadge = ({ status }) => {
    return (
        <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(
                status
            )}`}
        >
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
            {status || "Planned"}
        </span>
    );
};

const SectionHeading = ({ eyebrow, title, description }) => {
    return (
        <div className="mb-6">
            {eyebrow && (
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
                    {eyebrow}
                </p>
            )}

            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                {title}
            </h2>

            {description && (
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                    {description}
                </p>
            )}
        </div>
    );
};

const ArchitectureNode = ({icon: Icon, title, subtitle, color = "purple", status,}) => {
    const style = getColorStyle(color);
    const NodeIcon = Icon || FiLayers;

    return (
        <div className="min-w-0 rounded-2xl border border-white/10 bg-[#121321] p-4 transition-colors hover:border-white/20">
            <div className="flex items-center gap-3">
                <div className={`rounded-xl p-3 ${style.iconBg}`}>
                    <NodeIcon className={`h-5 w-5 ${style.icon}`} />
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-white">
                        {title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
                </div>
            </div>

            {status && (
                <div className="mt-4">
                    <StatusBadge status={status} />
                </div>
            )}
        </div>
    );
};

const ModuleCard = ({ module, expanded, onToggle }) => {
    const style = getColorStyle(module.color);
    const ModuleIcon = module.icon || FiLayers;

    return (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#10111e] transition-colors hover:border-white/20">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                className="flex w-full items-center gap-4 p-5 text-left"
            >
                <div className={`rounded-xl p-3 ${style.iconBg}`}>
                    <ModuleIcon className={`h-5 w-5 ${style.icon}`} />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-white">
                            {module.name}
                        </h3>
                        <StatusBadge status={module.status} />
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                        {module.technology}
                    </p>
                </div>

                {expanded ? (
                    <FiChevronDown className="h-5 w-5 shrink-0 text-slate-500" />
                ) : (
                    <FiChevronRight className="h-5 w-5 shrink-0 text-slate-500" />
                )}
            </button>

            {expanded && (
                <div className="border-t border-white/10 px-5 pb-5 pt-4">
                    <p className="text-sm leading-7 text-slate-400">
                        {module.description}
                    </p>

                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {module.details.map((detail) => (
                            <div
                                key={detail}
                                className="flex items-center gap-2 text-sm text-slate-400"
                            >
                                <FiCheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                                {detail}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const EndpointRow = ({ endpoint, onCopy, copied }) => {
    const methodStyle =
        endpoint.method === "POST"
            ? "bg-orange-500/10 text-orange-300"
            : "bg-emerald-500/10 text-emerald-300";

    return (
        <div className="flex flex-col gap-3 border-b border-white/5 px-4 py-4 last:border-0 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 sm:w-24">
                <span
                    className={`rounded-md px-2 py-1 text-[10px] font-bold tracking-wider ${methodStyle}`}
                >
                    {endpoint.method}
                </span>
            </div>

            <div className="min-w-0 flex-1">
                <p className="break-all font-mono text-sm text-white">
                    {endpoint.path}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                    {endpoint.description}
                </p>
            </div>

            <button
                type="button"
                onClick={() => onCopy(endpoint.path)}
                className="inline-flex items-center gap-2 self-start rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition-colors hover:bg-white/5 sm:self-center"
                aria-label={`Copy ${endpoint.path}`}
            >
                {copied ? (
                    <FiCheckCircle className="h-4 w-4 text-emerald-400" />
                ) : (
                    <FiCopy className="h-4 w-4" />
                )}
                {copied ? "Copied" : "Copy"}
            </button>
        </div>
    );
};

const IntegrationHub = () => {
    const [activeTab, setActiveTab] = useState("Overview");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [expandedModule, setExpandedModule] = useState("frontend");
    const [copiedEndpoint, setCopiedEndpoint] = useState("");
    const [showAllActivity, setShowAllActivity] = useState(false);
    const [copyMessage, setCopyMessage] = useState("");

    const tabs = ["Overview", "Modules", "API Endpoints", "Activity Logs"];

    const categories = [
        "All",
        "Frontend",
        "Backend",
        "Database",
        "Native Module",
        "Visualization",
    ];

    const filteredModules = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return modules.filter((module) => {
            const matchesCategory =
                selectedCategory === "All" ||
                module.category === selectedCategory;

            const matchesSearch =
                !query ||
                module.name.toLowerCase().includes(query) ||
                module.description.toLowerCase().includes(query) ||
                module.technology.toLowerCase().includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [searchTerm, selectedCategory]);

    const filteredEndpoints = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return endpoints.filter((endpoint) => {
            return (
                endpoint.path.toLowerCase().includes(query) ||
                endpoint.description.toLowerCase().includes(query) ||
                endpoint.method.toLowerCase().includes(query)
            );
        });
    }, [searchTerm]);

    const handleCopy = async (value) => {
        try {
            if (
                navigator.clipboard &&
                typeof navigator.clipboard.writeText === "function"
            ) {
                await navigator.clipboard.writeText(value);
                setCopiedEndpoint(value);
                setCopyMessage("");
                window.setTimeout(() => setCopiedEndpoint(""), 1800);
            } else {
                setCopyMessage(
                    "Clipboard access is unavailable in this browser."
                );
            }
        } catch (error) {
            setCopyMessage("Unable to copy. Please copy the endpoint manually.");
        }
    };

    const handleCopyAll = async () => {
        const content = endpoints
            .map((endpoint) => `${endpoint.method} ${endpoint.path}`)
            .join("\n");

        await handleCopy(content);
    };

    const configuredCount = modules.filter(
        (module) => module.status === "Configured"
    ).length;

    const demoCount = modules.filter(
        (module) => module.status === "Demo"
    ).length;

    const visibleActivity = showAllActivity
        ? activityItems
        : activityItems.slice(0, 3);

    return (
        <section
            id="integration-hub"
            className="relative overflow-hidden bg-[#080914] px-4 py-20 text-white sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-7xl">

                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#10111f] p-6 sm:p-10 lg:p-12">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

                    <div className="relative z-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
                                <FiLayers className="h-4 w-4" />
                                System Architecture
                            </div>

                            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                Integration{" "}
                                <span className="text-purple-300">Hub</span>
                            </h1>

                            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
                                A centralized overview of the Brainwave
                                application architecture, technology stack,
                                backend API structure, database layer and
                                native visualization modules.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab("Modules")}
                                    className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
                                >
                                    Explore modules
                                    <FiArrowRight className="h-4 w-4" />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setActiveTab("API Endpoints")}
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
                                >
                                    View API endpoints
                                    <FiTerminal className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        <div className="relative rounded-2xl border border-white/10 bg-[#0b0c18] p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-500">
                                        Architecture overview
                                    </p>
                                    <h3 className="mt-2 text-lg font-semibold text-white">
                                        Brainwave System
                                    </h3>
                                </div>
                                <div className="rounded-xl bg-purple-500/10 p-3 text-purple-300">
                                    <FiZap className="h-6 w-6" />
                                </div>
                            </div>

                            <div className="mt-7 space-y-3">
                                <div className="flex items-center gap-3 rounded-xl border border-purple-500/20 bg-purple-500/5 p-3">
                                    <FiLayers className="h-5 w-5 text-purple-300" />
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            React Frontend
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            User interface
                                        </p>
                                    </div>
                                </div>

                                <div className="flex justify-center">
                                    <FiArrowDown className="h-5 w-5 text-slate-600" />
                                </div>

                                <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3">
                                    <FiServer className="h-5 w-5 text-cyan-300" />
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            Node.js / Express
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            REST API
                                        </p>
                                    </div>
                                </div>

                                <div className="flex justify-center">
                                    <FiArrowDown className="h-5 w-5 text-slate-600" />
                                </div>

                                <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                                    <FiDatabase className="h-5 w-5 text-emerald-300" />
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            MongoDB
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Persistent data storage
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-3">
                                    <p className="text-xs font-semibold text-orange-300">
                                        C++ Telemetry
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-500">
                                        Native module · Demo
                                    </p>
                                </div>

                                <div className="rounded-xl border border-pink-500/20 bg-pink-500/5 p-3">
                                    <p className="text-xs font-semibold text-pink-300">
                                        OpenGL Renderer
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-500">
                                        3D module · Demo
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <MetricCard
                        title="Architecture modules"
                        value={modules.length}
                        description="Components represented in the system architecture."
                        icon={FiLayers}
                        color="purple"
                    />

                    <MetricCard
                        title="Configured modules"
                        value={configuredCount}
                        description="Frontend, backend and database layers."
                        icon={FiCheckCircle}
                        color="emerald"
                    />

                    <MetricCard
                        title="Demonstration modules"
                        value={demoCount}
                        description="Native telemetry and 3D visualization concepts."
                        icon={FiActivity}
                        color="orange"
                    />

                    <MetricCard
                        title="API definitions"
                        value={endpoints.length}
                        description="REST endpoint entries listed in this overview."
                        icon={FiServer}
                        color="cyan"
                    />
                </div>


                <div className="mt-14 border-b border-white/10">
                    <div className="flex gap-2 overflow-x-auto pb-px">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => {
                                    setActiveTab(tab);
                                    setSearchTerm("");
                                }}
                                className={`whitespace-nowrap border-b-2 px-4 py-4 text-sm font-medium transition-colors ${
                                    activeTab === tab
                                        ? "border-purple-400 text-purple-300"
                                        : "border-transparent text-slate-500 hover:text-slate-200"
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>


                {activeTab === "Overview" && (
                    <div className="mt-10 space-y-12">
                        <div>
                            <SectionHeading
                                eyebrow="System design"
                                title="Application architecture"
                                description="The application is organized into separate layers. The frontend communicates with the backend through HTTP endpoints, while the backend is responsible for application data and database operations."
                            />

                            <div className="grid gap-4 lg:grid-cols-3">
                                <ArchitectureNode
                                    icon={FiLayers}
                                    title="Presentation Layer"
                                    subtitle="React.js interface"
                                    color="purple"
                                    status="Configured"
                                />

                                <ArchitectureNode
                                    icon={FiServer}
                                    title="Application Layer"
                                    subtitle="Node.js and Express REST API"
                                    color="cyan"
                                    status="Configured"
                                />

                                <ArchitectureNode
                                    icon={FiDatabase}
                                    title="Data Layer"
                                    subtitle="MongoDB and Mongoose"
                                    color="emerald"
                                    status="Configured"
                                />
                            </div>

                            <div className="my-5 flex items-center justify-center gap-3 text-xs text-slate-500">
                                <span className="h-px flex-1 bg-white/10" />
                                Native modules
                                <span className="h-px flex-1 bg-white/10" />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <ArchitectureNode
                                    icon={FiActivity}
                                    title="C++ Telemetry Engine"
                                    subtitle="Native data processing module"
                                    color="orange"
                                    status="Demo"
                                />

                                <ArchitectureNode
                                    icon={FiCode}
                                    title="OpenGL Visualization"
                                    subtitle="Native 3D rendering module"
                                    color="pink"
                                    status="Demo"
                                />
                            </div>
                        </div>

                        <div>
                            <SectionHeading
                                eyebrow="Technology stack"
                                title="Core technologies"
                                description="The main technologies used or represented in the Brainwave project."
                            />

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {[
                                    {
                                        name: "React.js",
                                        type: "Frontend framework",
                                        icon: FiLayers,
                                        color: "purple",
                                    },
                                    {
                                        name: "Node.js",
                                        type: "JavaScript runtime",
                                        icon: FiServer,
                                        color: "emerald",
                                    },
                                    {
                                        name: "Express.js",
                                        type: "Backend framework",
                                        icon: FiCode,
                                        color: "cyan",
                                    },
                                    {
                                        name: "MongoDB",
                                        type: "NoSQL database",
                                        icon: FiDatabase,
                                        color: "emerald",
                                    },
                                    {
                                        name: "C++ / MFC",
                                        type: "Native application",
                                        icon: FiTerminal,
                                        color: "orange",
                                    },
                                    {
                                        name: "OpenGL",
                                        type: "3D graphics technology",
                                        icon: FiActivity,
                                        color: "pink",
                                    },
                                ].map((tech) => {
                                    const style = getColorStyle(tech.color);
                                    const TechIcon = tech.icon;

                                    return (
                                        <div
                                            key={tech.name}
                                            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#10111e] p-5"
                                        >
                                            <div
                                                className={`rounded-xl p-3 ${style.iconBg}`}
                                            >
                                                <TechIcon
                                                    className={`h-5 w-5 ${style.icon}`}
                                                />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-white">
                                                    {tech.name}
                                                </h3>
                                                <p className="mt-1 text-xs text-slate-500">
                                                    {tech.type}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-6">
                            <div className="flex items-start gap-4">
                                <div className="rounded-xl bg-purple-500/10 p-3 text-purple-300">
                                    <FiShield className="h-5 w-5" />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-white">
                                        Integration status clarification
                                    </h3>
                                    <p className="mt-2 text-sm leading-7 text-slate-400">
                                        The React, Node.js and MongoDB layers
                                        are represented as configured project
                                        components. The C++ telemetry engine
                                        and OpenGL renderer are marked as
                                        demonstration modules. Their presence
                                        in this architecture does not imply
                                        that a live connection between all
                                        modules has already been implemented.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


                {activeTab === "Modules" && (
                    <div className="mt-10">
                        <SectionHeading
                            eyebrow="Component registry"
                            title="System modules"
                            description="Explore the application components, their responsibilities, technologies and current representation status."
                        />

                        <div className="mb-6 flex flex-col gap-4 lg:flex-row">
                            <div className="relative flex-1">
                                <FiSearch className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(event.target.value)
                                    }
                                    placeholder="Search modules..."
                                    className="w-full rounded-xl border border-white/10 bg-[#10111e] py-3 pl-11 pr-4 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-purple-500/50"
                                />
                            </div>

                            <div className="relative lg:w-64">
                                <FiFilter className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <select
                                    value={selectedCategory}
                                    onChange={(event) =>
                                        setSelectedCategory(event.target.value)
                                    }
                                    className="w-full appearance-none rounded-xl border border-white/10 bg-[#10111e] py-3 pl-11 pr-10 text-sm text-slate-300 outline-none focus:border-purple-500/50"
                                >
                                    {categories.map((category) => (
                                        <option
                                            key={category}
                                            value={category}
                                            className="bg-[#10111e]"
                                        >
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="mb-5 text-xs text-slate-500">
                            Showing {filteredModules.length} of {modules.length}{" "}
                            modules
                        </div>

                        <div className="space-y-3">
                            {filteredModules.map((module) => (
                                <ModuleCard
                                    key={module.id}
                                    module={module}
                                    expanded={expandedModule === module.id}
                                    onToggle={() =>
                                        setExpandedModule(
                                            expandedModule === module.id
                                                ? ""
                                                : module.id
                                        )
                                    }
                                />
                            ))}
                        </div>

                        {filteredModules.length === 0 && (
                            <div className="rounded-2xl border border-white/10 bg-[#10111e] p-10 text-center">
                                <FiSearch className="mx-auto h-8 w-8 text-slate-600" />
                                <p className="mt-4 font-medium text-white">
                                    No modules found
                                </p>
                                <p className="mt-2 text-sm text-slate-500">
                                    Try another search term or category.
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "API Endpoints" && (
                    <div className="mt-10">
                        <SectionHeading
                            eyebrow="Backend communication"
                            title="REST API endpoints"
                            description="An overview of the API routes used or planned in the Brainwave backend architecture."
                        />

                        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="relative flex-1">
                                <FiSearch className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(event.target.value)
                                    }
                                    placeholder="Search endpoints..."
                                    className="w-full rounded-xl border border-white/10 bg-[#10111e] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-purple-500/50"
                                />
                            </div>

                            <button
                                type="button"
                                onClick={handleCopyAll}
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition-colors hover:bg-white/10"
                            >
                                <FiCopy className="h-4 w-4" />
                                Copy all endpoints
                            </button>
                        </div>

                        {copyMessage && (
                            <p
                                role="status"
                                className="mb-4 text-sm text-orange-300"
                            >
                                {copyMessage}
                            </p>
                        )}

                        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#10111e]">
                            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                                <div>
                                    <h3 className="font-semibold text-white">
                                        Endpoint registry
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {filteredEndpoints.length} endpoint
                                        entries
                                    </p>
                                </div>

                                <span className="rounded-lg bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                                    REST API
                                </span>
                            </div>

                            {filteredEndpoints.map((endpoint) => (
                                <EndpointRow
                                    key={`${endpoint.method}-${endpoint.path}`}
                                    endpoint={endpoint}
                                    onCopy={handleCopy}
                                    copied={copiedEndpoint === endpoint.path}
                                />
                            ))}

                            {filteredEndpoints.length === 0 && (
                                <div className="p-10 text-center text-sm text-slate-500">
                                    No matching endpoints found.
                                </div>
                            )}
                        </div>

                        <div className="mt-5 flex items-start gap-3 rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
                            <FiAlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-orange-300" />
                            <p className="text-xs leading-6 text-slate-400">
                                This registry describes the project's API
                                structure. The actual availability of each
                                route and HTTP method must be verified against
                                the Express backend implementation.
                            </p>
                        </div>
                    </div>
                )}

                {activeTab === "Activity Logs" && (
                    <div className="mt-10">
                        <SectionHeading
                            eyebrow="System events"
                            title="Activity overview"
                            description="A presentation of the main architecture and module states. These entries are illustrative and are not live server logs."
                        />

                        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#10111e]">
                            <div className="flex items-center justify-between border-b border-white/10 p-5">
                                <div>
                                    <h3 className="font-semibold text-white">
                                        Architecture activity
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Illustrative entries
                                    </p>
                                </div>

                                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">
                                    {activityItems.length} entries
                                </span>
                            </div>

                            <div className="divide-y divide-white/5">
                                {visibleActivity.map((item, index) => (
                                    <div
                                        key={`${item.title}-${index}`}
                                        className="flex gap-4 p-5"
                                    >
                                        <div
                                            className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                                item.type === "success"
                                                    ? "bg-emerald-500/10 text-emerald-300"
                                                    : item.type === "warning"
                                                        ? "bg-orange-500/10 text-orange-300"
                                                        : "bg-cyan-500/10 text-cyan-300"
                                            }`}
                                        >
                                            {item.type === "success" ? (
                                                <FiCheckCircle className="h-4 w-4" />
                                            ) : item.type === "warning" ? (
                                                <FiAlertCircle className="h-4 w-4" />
                                            ) : (
                                                <FiActivity className="h-4 w-4" />
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <h4 className="text-sm font-semibold text-white">
                                                    {item.title}
                                                </h4>
                                                <span className="text-xs text-slate-500">
                                                    {item.time}
                                                </span>
                                            </div>

                                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {activityItems.length > 3 && (
                                <div className="border-t border-white/10 p-4 text-center">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowAllActivity(!showAllActivity)
                                        }
                                        className="inline-flex items-center gap-2 text-sm font-medium text-purple-300 transition-colors hover:text-purple-200"
                                    >
                                        {showAllActivity
                                            ? "Show less"
                                            : "Show all activity"}
                                        <FiChevronDown
                                            className={`h-4 w-4 transition-transform ${
                                                showAllActivity
                                                    ? "rotate-180"
                                                    : ""
                                            }`}
                                        />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div className="mt-14 border-t border-white/10 pt-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="flex items-center gap-2">
                                <div className="rounded-lg bg-purple-500/10 p-2 text-purple-300">
                                    <FiLayers className="h-4 w-4" />
                                </div>
                                <span className="font-semibold text-white">
                                    Brainwave Integration Hub
                                </span>
                            </div>

                            <p className="mt-3 max-w-xl text-xs leading-6 text-slate-500">
                                A unified architecture overview for frontend,
                                backend, database, telemetry and 3D
                                visualization components.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                                React
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                                Node.js
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                                MongoDB
                            </span>
                            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                                C++ / OpenGL
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IntegrationHub;