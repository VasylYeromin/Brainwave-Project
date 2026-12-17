import React, { useMemo, useState } from "react";
import {
    FiActivity,
    FiArrowDown,
    FiArrowUpRight,
    FiBookOpen,
    FiChevronRight,
    FiCode,
    FiCpu,
    FiDatabase,
    FiGitBranch,
    FiGlobe,
    FiLayers,
    FiLayout,
    FiMessageSquare,
    FiMonitor,
    FiSearch,
    FiServer,
    FiShield,
    FiTerminal,
    FiUsers,
    FiZap,
    FiBox,
    FiCommand,
} from "react-icons/fi";

const features = [
    {
        number: "01",
        title: "User Management",
        category: "Administration",
        description:
            "Work with user accounts, profile information and account-related actions through a centralized interface.",
        details: [
            "Account overview",
            "Profile information",
            "User administration",
        ],
        icon: FiUsers,
        color: "violet",
    },
    {
        number: "02",
        title: "Search & Discovery",
        category: "Core experience",
        description:
            "Find platform content and move between relevant information using a unified search experience.",
        details: [
            "Global search",
            "Content discovery",
            "Faster navigation",
        ],
        icon: FiSearch,
        color: "cyan",
    },
    {
        number: "03",
        title: "Communication",
        category: "Core experience",
        description:
            "Use messaging and contact interfaces to support communication between users and platform services.",
        details: [
            "Messages",
            "Contact forms",
            "Community interaction",
        ],
        icon: FiMessageSquare,
        color: "pink",
    },
    {
        number: "04",
        title: "Access Management",
        category: "Administration",
        description:
            "Organize access-related interface functions and provide a foundation for role-based administration.",
        details: [
            "Account roles",
            "Access controls",
            "Administrative workflows",
        ],
        icon: FiShield,
        color: "emerald",
    },
    {
        number: "05",
        title: "Responsive Interface",
        category: "Core experience",
        description:
            "Present platform content through adaptable layouts for desktop, tablet and mobile screen sizes.",
        details: [
            "Responsive layouts",
            "Reusable components",
            "Consistent navigation",
        ],
        icon: FiMonitor,
        color: "blue",
    },
    {
        number: "06",
        title: "Data & Backend Services",
        category: "Platform systems",
        description:
            "Connect the user interface with backend endpoints and organize application data through server-side services.",
        details: [
            "Node.js and Express",
            "REST API endpoints",
            "MongoDB data storage",
        ],
        icon: FiDatabase,
        color: "orange",
    },
    {
        number: "07",
        title: "Activity & System Status",
        category: "Platform systems",
        description:
            "Provide interface areas for reviewing application activity, notifications and system availability information.",
        details: [
            "Activity log",
            "Notifications",
            "Service status",
        ],
        icon: FiActivity,
        color: "lime",
    },
    {
        number: "08",
        title: "Collaboration",
        category: "Core experience",
        description:
            "Bring collaboration-related tools and shared information into a dedicated workspace.",
        details: [
            "Shared workspace",
            "Team-oriented tools",
            "Information exchange",
        ],
        icon: FiGitBranch,
        color: "indigo",
    },
    {
        number: "09",
        title: "3D Visualization",
        category: "Advanced modules",
        description:
            "Explore a separate native graphics module based on C++ and OpenGL for rendering interactive 3D scenes.",
        details: [
            "C++",
            "OpenGL rendering",
            "3D scene visualization",
        ],
        icon: FiCpu,
        color: "rose",
    },
    {
        number: "10",
        title: "Application Telemetry",
        category: "Advanced modules",
        description:
            "Provide a dedicated area for collecting and presenting application usage and session-related events.",
        details: [
            "Application events",
            "Session information",
            "Usage metrics",
        ],
        icon: FiZap,
        color: "amber",
    },
    {
        number: "11",
        title: "Documentation & Updates",
        category: "Platform systems",
        description:
            "Explain the platform structure, describe available modules and communicate changes to users.",
        details: [
            "Knowledge center",
            "Platform guides",
            "Project updates",
        ],
        icon: FiBookOpen,
        color: "fuchsia",
    },
];

const technologies = [
    {
        name: "React",
        category: "Frontend library",
        description: "Component-based user interface",
        icon: FiLayers,
        color: "cyan",
    },
    {
        name: "JavaScript",
        category: "Programming language",
        description: "Client-side application logic",
        icon: FiCode,
        color: "amber",
    },
    {
        name: "HTML5",
        category: "Markup",
        description: "Semantic page structure",
        icon: FiLayout,
        color: "orange",
    },
    {
        name: "Tailwind CSS",
        category: "Styling",
        description: "Utility-first responsive design",
        icon: FiMonitor,
        color: "teal",
    },
    {
        name: "Node.js",
        category: "Runtime",
        description: "Server-side JavaScript environment",
        icon: FiTerminal,
        color: "emerald",
    },
    {
        name: "Express",
        category: "Backend framework",
        description: "HTTP routes and API services",
        icon: FiServer,
        color: "violet",
    },
    {
        name: "MongoDB",
        category: "Database",
        description: "Document-oriented data storage",
        icon: FiDatabase,
        color: "green",
    },
    {
        name: "C++ / OpenGL",
        category: "Graphics",
        description: "Native 3D rendering module",
        icon: FiCpu,
        color: "pink",
    },
];

const sections = [
    ["Global Search", "Search across platform content", FiSearch, "Navigation"],
    ["System Status", "Review system status information", FiActivity, "Monitoring"],
    ["Activity Log", "Review recorded application activity", FiZap, "Monitoring"],
    ["Notification Center", "View platform notifications", FiMessageSquare, "Communication"],
    ["Admin Panel", "Access administrative tools", FiShield, "Administration"],
    ["User Activity Monitoring", "Review application usage telemetry", FiCpu, "Monitoring"],
    ["Documentation", "Read platform guides and information", FiBookOpen, "Information"],
    ["Dashboard", "Open the main workspace", FiLayout, "Workspace"],
    ["Collaboration", "Use collaboration-related tools", FiGitBranch, "Workspace"],
    ["OpenGL", "Explore the native 3D module", FiBox, "Advanced modules"],
    ["Updates", "Review project changes and news", FiZap, "Information"],
    ["IntegrationHub", "View plan and service information", FiDatabase, "Information"],
    ["Account", "Manage profile-related information", FiUsers, "Account"],
    ["Messages", "Open the communication interface", FiMessageSquare, "Communication"],
    ["Farewell", "The End of the project", FiBookOpen, 'End'],
    ["Footer", "Find supplementary links and details", FiGlobe, "Navigation"],
].map(([name, description, icon, group]) => ({
    name,
    description,
    icon,
    group,
}));

const architecture = [
    {
        number: "01",
        title: "Presentation layer",
        subtitle: "User interface",
        description: "The React application renders pages and reusable components. Tailwind CSS provides responsive layouts, visual styling and consistent interface elements.",
        technologies: ["React", "JavaScript", "Tailwind CSS"],
        icon: FiMonitor,
        color: "violet",
    },
    {
        number: "02",
        title: "Application & API layer",
        subtitle: "Business logic",
        description: "The application layer handles interface interactions and communicates with backend endpoints. The server exposes API routes for working with application data.",
        technologies: ["React state", "Node.js", "Express"],
        icon: FiServer,
        color: "cyan",
    },
    {
        number: "03",
        title: "Data layer",
        subtitle: "Persistence",
        description: "MongoDB is used as the document-oriented database for application information. Backend services provide the access point between the interface and stored data.",
        technologies: ["MongoDB", "Mongoose", "REST API"],
        icon: FiDatabase,
        color: "emerald",
    },
    {
        number: "04",
        title: "Native graphics module",
        subtitle: "3D visualization",
        description: "A separate C++ module using OpenGL is intended for native 3D rendering. It complements the web application as a graphics-focused component.",
        technologies: ["C++", "MFC", "OpenGL"],
        icon: FiCpu,
        color: "pink",
    },
];

const colorStyles = {
    violet: [
        "text-violet-300",
        "border-violet-400/20 group-hover:border-violet-300/50",
        "bg-violet-400/10 border-violet-300/20",
        "from-violet-500/15",
        "bg-violet-300",
    ],
    cyan: [
        "text-cyan-300",
        "border-cyan-400/20 group-hover:border-cyan-300/50",
        "bg-cyan-400/10 border-cyan-300/20",
        "from-cyan-500/15",
        "bg-cyan-300",
    ],
    pink: [
        "text-pink-300",
        "border-pink-400/20 group-hover:border-pink-300/50",
        "bg-pink-400/10 border-pink-300/20",
        "from-pink-500/15",
        "bg-pink-300",
    ],
    emerald: [
        "text-emerald-300",
        "border-emerald-400/20 group-hover:border-emerald-300/50",
        "bg-emerald-400/10 border-emerald-300/20",
        "from-emerald-500/15",
        "bg-emerald-300",
    ],
    blue: [
        "text-blue-300",
        "border-blue-400/20 group-hover:border-blue-300/50",
        "bg-blue-400/10 border-blue-300/20",
        "from-blue-500/15",
        "bg-blue-300",
    ],
    orange: [
        "text-orange-300",
        "border-orange-400/20 group-hover:border-orange-300/50",
        "bg-orange-400/10 border-orange-300/20",
        "from-orange-500/15",
        "bg-orange-300",
    ],
    lime: [
        "text-lime-300",
        "border-lime-400/20 group-hover:border-lime-300/50",
        "bg-lime-400/10 border-lime-300/20",
        "from-lime-500/15",
        "bg-lime-300",
    ],
    indigo: [
        "text-indigo-300",
        "border-indigo-400/20 group-hover:border-indigo-300/50",
        "bg-indigo-400/10 border-indigo-300/20",
        "from-indigo-500/15",
        "bg-indigo-300",
    ],
    rose: [
        "text-rose-300",
        "border-rose-400/20 group-hover:border-rose-300/50",
        "bg-rose-400/10 border-rose-300/20",
        "from-rose-500/15",
        "bg-rose-300",
    ],
    amber: [
        "text-amber-300",
        "border-amber-400/20 group-hover:border-amber-300/50",
        "bg-amber-400/10 border-amber-300/20",
        "from-amber-500/15",
        "bg-amber-300",
    ],
    fuchsia: [
        "text-fuchsia-300",
        "border-fuchsia-400/20 group-hover:border-fuchsia-300/50",
        "bg-fuchsia-400/10 border-fuchsia-300/20",
        "from-fuchsia-500/15",
        "bg-fuchsia-300",
    ],
    teal: [
        "text-teal-300",
        "border-teal-400/20 group-hover:border-teal-300/50",
        "bg-teal-400/10 border-teal-300/20",
        "from-teal-500/15",
        "bg-teal-300",
    ],
    green: [
        "text-green-300",
        "border-green-400/20 group-hover:border-green-300/50",
        "bg-green-400/10 border-green-300/20",
        "from-green-500/15",
        "bg-green-300",
    ],
};

const SectionLabel = ({ number, children, color = "purple" }) => (
    <div className="mb-4 flex items-center gap-3">
        <span
            className={`h-px w-9 ${
                color === "cyan"
                    ? "bg-cyan-400"
                    : color === "pink"
                        ? "bg-pink-400"
                        : "bg-violet-400"
            }`}
        />

        <span
            className={`font-mono text-[10px] font-bold uppercase tracking-[0.24em] ${
                color === "cyan"
                    ? "text-cyan-300"
                    : color === "pink"
                        ? "text-pink-300"
                        : "text-violet-300"
            }`}
        >
            {number} / {children}
        </span>
    </div>
);

const DocumentationApp = () => {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = [
        "All",
        ...new Set(features.map((item) => item.category)),
    ];

    const filteredFeatures = useMemo(() => {
        const query = search.trim().toLowerCase();

        return features.filter((item) => {
            const categoryMatch =
                activeCategory === "All" ||
                item.category === activeCategory;

            const text = [
                item.title,
                item.description,
                item.category,
                ...item.details,
            ]
                .join(" ")
                .toLowerCase();

            return categoryMatch && text.includes(query);
        });
    }, [search, activeCategory]);

    const stats = [
        [
            features.length,
            "Feature modules",
            FiLayers,
            "text-violet-300",
        ],
        [
            sections.length,
            "Application sections",
            FiGlobe,
            "text-cyan-300",
        ],
        [
            technologies.length,
            "Core technologies",
            FiCode,
            "text-pink-300",
        ],
        [
            architecture.length,
            "Architecture areas",
            FiDatabase,
            "text-emerald-300",
        ],
    ];

    return (
        <main id="documentation" className="relative isolate min-h-screen overflow-hidden bg-[#070711] px-4 pb-20 pt-24 text-white sm:px-6 md:px-8 md:pt-28 lg:px-12">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-48 top-0 h-[480px] w-[480px] rounded-full bg-violet-600/20 blur-[150px]" />

                <div className="absolute -right-48 top-[650px] h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[160px]" />

                <div className="absolute bottom-[500px] left-1/4 h-[420px] w-[420px] rounded-full bg-fuchsia-600/10 blur-[150px]" />

                <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(168,85,247,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.045)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#070711]/20 to-[#070711]" />
            </div>

            <div className="relative mx-auto max-w-7xl">

                <header className="mb-24">
                    <div className="mb-8 flex justify-center">
                        <div className="inline-flex items-center gap-3 rounded-full border border-violet-400/25 bg-violet-500/[0.08] px-4 py-2.5 shadow-[0_0_30px_rgba(168,85,247,0.10)] backdrop-blur-xl">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />
                                <span className="relative h-2 w-2 rounded-full bg-violet-300" />
                            </span>

                            <FiBookOpen className="text-violet-300" />

                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-violet-200 sm:text-xs">
                                Brainwave / Knowledge Center
                            </span>
                        </div>
                    </div>

                    <div className="mx-auto max-w-5xl text-center">
                        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.35em] text-cyan-400 sm:text-xs">
                            // Platform documentation
                        </p>

                        <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-7xl lg:text-[5.4rem]">
                            Understand the

                            <span className="mt-2 block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                                Brainwave ecosystem.
                            </span>
                        </h1>

                        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-400 md:text-base">
                            Explore the platform's modules, application
                            structure and technology stack. This knowledge
                            center describes how the web interface, backend
                            services and native 3D component fit into the
                            project.
                        </p>

                        <div className="mt-9 flex flex-wrap justify-center gap-3">
                            <a
                                href="#features"
                                className="group inline-flex items-center gap-3 rounded-xl border border-violet-300/40 bg-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_rgba(139,92,246,0.22)] transition hover:-translate-y-1 hover:bg-violet-500 hover:shadow-[0_0_38px_rgba(139,92,246,0.35)]"
                            >
                                Explore modules

                                <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>

                            <a
                                href="#architecture"
                                className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-400/[0.06] hover:text-cyan-200"
                            >
                                <FiCommand className="text-cyan-300" />
                                View architecture
                            </a>
                        </div>
                    </div>

                    <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                        {stats.map(([value, label, Icon, color]) => (
                            <article
                                key={label}
                                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11111f]/80 p-4 shadow-xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-400/40 sm:p-5"
                            >
                                <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent opacity-50 group-hover:opacity-100" />

                                <div className="mb-5 flex items-center justify-between">
                                    <Icon className={`text-xl ${color}`} />

                                    <span className="font-mono text-[9px] uppercase tracking-widest text-slate-600">
                                        Overview
                                    </span>
                                </div>

                                <p className={`text-3xl font-black tracking-tight ${color}`}>
                                    {String(value).padStart(2, "0")}
                                </p>

                                <p className="mt-2 text-xs font-medium text-slate-400 sm:text-sm">
                                    {label}
                                </p>
                            </article>
                        ))}
                    </div>
                </header>

                <section
                    className="mb-24"
                    aria-labelledby="overview-title"
                >
                    <SectionLabel number="01">
                        Overview
                    </SectionLabel>

                    <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">

                        <article className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-[#11111f]/90 p-7 shadow-2xl shadow-violet-950/20 md:p-10">
                            <div
                                aria-hidden="true"
                                className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/15 blur-[90px]"
                            />

                            <div className="relative">
                                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/25 bg-violet-400/10">
                                    <FiLayers className="text-2xl text-violet-300" />
                                </div>

                                <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-violet-300">
                                    Platform overview
                                </p>

                                <h2
                                    id="overview-title"
                                    className="mb-6 text-3xl font-black tracking-tight md:text-4xl"
                                >
                                    About Brainwave
                                </h2>

                                <div className="space-y-4 text-sm leading-8 text-slate-400 md:text-base">
                                    <p>
                                        Brainwave is an interactive information
                                        platform that brings together
                                        account-related tools, content
                                        discovery, communication and
                                        administrative interfaces in one
                                        application.
                                    </p>

                                    <p>
                                        The web part is built around reusable
                                        React components and communicates with
                                        backend services. MongoDB provides
                                        document-oriented data storage for the
                                        server-side part of the project.
                                    </p>

                                    <p>
                                        The project also includes a native
                                        C++ / OpenGL direction for 3D
                                        visualization. This graphics component
                                        is described separately from the
                                        browser-based interface.
                                    </p>
                                </div>

                                <div className="mt-8 flex flex-wrap gap-2">
                                    {[
                                        "Modular interface",
                                        "Backend services",
                                        "Data-driven",
                                        "3D graphics",
                                    ].map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-lg border border-violet-300/20 bg-violet-400/[0.06] px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-violet-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">

                            <article className="rounded-3xl border border-cyan-400/20 bg-[#0d1820]/90 p-7 transition hover:border-cyan-300/40">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10">
                                    <FiGlobe className="text-xl text-cyan-300" />
                                </div>

                                <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                                    01 / Purpose
                                </p>

                                <h3 className="mb-3 text-xl font-bold">
                                    Unified experience
                                </h3>

                                <p className="text-sm leading-7 text-slate-400">
                                    Organize information services and platform
                                    tools in a consistent, accessible and
                                    responsive environment.
                                </p>
                            </article>

                            <article className="rounded-3xl border border-pink-400/20 bg-[#1a101d]/90 p-7 transition hover:border-pink-300/40">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-pink-300/20 bg-pink-400/10">
                                    <FiTerminal className="text-xl text-pink-300" />
                                </div>

                                <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-pink-400">
                                    02 / Approach
                                </p>

                                <h3 className="mb-3 text-xl font-bold">
                                    Modular development
                                </h3>

                                <p className="text-sm leading-7 text-slate-400">
                                    Separate interface, server-side logic,
                                    data storage and native graphics
                                    responsibilities into understandable
                                    parts.
                                </p>
                            </article>
                        </div>
                    </div>
                </section>

                <section
                    id="features"
                    className="mb-24 scroll-mt-28"
                    aria-labelledby="features-title"
                >
                    <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <SectionLabel number="02" color="pink">
                                Capabilities
                            </SectionLabel>

                            <h2
                                id="features-title"
                                className="text-3xl font-black tracking-tight md:text-5xl"
                            >
                                Platform modules
                            </h2>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
                                Browse the main functional areas. Use search
                                or category filters to find a module.
                            </p>
                        </div>

                        <div className="w-full lg:max-w-xs">
                            <label
                                htmlFor="module-search"
                                className="sr-only"
                            >
                                Search modules
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11111f] px-4 py-3 transition focus-within:border-violet-400/50">
                                <FiSearch className="shrink-0 text-slate-500" />

                                <input
                                    id="module-search"
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Search modules..."
                                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                                />

                                <span className="font-mono text-[9px] text-slate-600">
                                    ⌘ K
                                </span>
                            </div>
                        </div>
                    </div>

                    <div
                        className="mb-7 flex flex-wrap gap-2"
                        aria-label="Filter modules by category"
                    >
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() =>
                                    setActiveCategory(category)
                                }
                                aria-pressed={
                                    activeCategory === category
                                }
                                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                                    activeCategory === category
                                        ? "border-violet-300/40 bg-violet-500/15 text-violet-200 shadow-[0_0_18px_rgba(139,92,246,0.10)]"
                                        : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="mb-4 flex items-center justify-between">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                            Showing {filteredFeatures.length} of{" "}
                            {features.length} modules
                        </p>

                        {(search || activeCategory !== "All") && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setActiveCategory("All");
                                }}
                                className="text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>

                    {filteredFeatures.length ? (
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {filteredFeatures.map((feature) => {
                                const Icon = feature.icon;

                                const [
                                    text,
                                    border,
                                    iconBg,
                                    glow,
                                    dot,
                                ] = colorStyles[feature.color];

                                return (
                                    <article
                                        key={feature.number}
                                        className={`group relative overflow-hidden rounded-2xl border bg-[#11111f]/90 p-6 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${border}`}
                                    >
                                        <div
                                            aria-hidden="true"
                                            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glow} via-transparent to-transparent opacity-40 transition group-hover:opacity-100`}
                                        />

                                        <div className="relative">
                                            <div className="mb-7 flex items-start justify-between">
                                                <div
                                                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${iconBg}`}
                                                >
                                                    <Icon
                                                        className={`text-xl ${text}`}
                                                    />
                                                </div>

                                                <span className="font-mono text-xs text-slate-600">
                                                    MODULE / {feature.number}
                                                </span>
                                            </div>

                                            <span
                                                className={`mb-3 inline-flex rounded-md border border-white/[0.08] bg-black/20 px-2 py-1 font-mono text-[9px] uppercase tracking-wider ${text}`}
                                            >
                                                {feature.category}
                                            </span>

                                            <h3 className="mb-3 text-lg font-bold text-white">
                                                {feature.title}
                                            </h3>

                                            <p className="min-h-[72px] text-sm leading-7 text-slate-400">
                                                {feature.description}
                                            </p>

                                            <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-5">
                                                {feature.details.map(
                                                    (detail) => (
                                                        <li
                                                            key={detail}
                                                            className="flex items-center gap-2 text-xs text-slate-500"
                                                        >
                                                            <span
                                                                className={`h-1.5 w-1.5 rounded-full ${dot}`}
                                                            />
                                                            {detail}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-14 text-center">
                            <FiSearch className="mx-auto mb-4 text-2xl text-slate-600" />

                            <h3 className="font-semibold text-white">
                                No modules found
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Try another search term or select a different
                                category.
                            </p>
                        </div>
                    )}
                </section>

                <section
                    id="structure"
                    className="mb-24 scroll-mt-28"
                    aria-labelledby="structure-title"
                >
                    <SectionLabel number="03" color="cyan">
                        Navigation
                    </SectionLabel>

                    <div className="mb-9">
                        <h2
                            id="structure-title"
                            className="text-3xl font-black tracking-tight md:text-5xl"
                        >
                            Application structure
                        </h2>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
                            A directory of the main sections available in
                            the Brainwave interface. The list describes
                            navigation structure rather than system
                            availability.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {sections.map((section, index) => {
                            const Icon = section.icon;

                            return (
                                <article
                                    key={section.name}
                                    className="group flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#11111f]/80 p-4 transition hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-cyan-500/[0.035]"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06]">
                                        <Icon className="text-lg text-cyan-300" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="mb-1 flex items-center gap-2">
                                            <h3 className="truncate text-sm font-bold text-white">
                                                {section.name}
                                            </h3>

                                            <span className="font-mono text-[9px] text-slate-600">
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0"
                                                )}
                                            </span>
                                        </div>

                                        <p className="text-xs leading-5 text-slate-500">
                                            {section.description}
                                        </p>

                                        <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-cyan-500/70">
                                            {section.group}
                                        </p>
                                    </div>

                                    <FiChevronRight className="shrink-0 text-slate-700 transition group-hover:translate-x-1 group-hover:text-cyan-300" />
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section
                    id="technologies"
                    className="mb-24 scroll-mt-28"
                    aria-labelledby="technologies-title"
                >
                    <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-[#11111f]/90 shadow-2xl shadow-violet-950/20">
                        <div
                            aria-hidden="true"
                            className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]"
                        />

                        <div className="relative border-b border-white/[0.08] p-7 md:p-10">
                            <SectionLabel number="04">
                                Technology stack
                            </SectionLabel>

                            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <h2
                                        id="technologies-title"
                                        className="text-3xl font-black md:text-4xl"
                                    >
                                        Tools behind the platform
                                    </h2>

                                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                                        The main technologies used across the
                                        web application, backend services and
                                        native graphics direction.
                                    </p>
                                </div>

                                <span className="w-fit rounded-full border border-violet-300/20 bg-violet-400/[0.06] px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-violet-200">
                                    {technologies.length} technologies
                                </span>
                            </div>
                        </div>

                        <div className="relative grid gap-3 p-5 sm:grid-cols-2 md:grid-cols-3 md:p-8 xl:grid-cols-4">
                            {technologies.map((technology, index) => {
                                const Icon = technology.icon;

                                const [
                                    text,
                                    border,
                                    iconBg,
                                ] =
                                colorStyles[technology.color] ||
                                colorStyles.violet;

                                return (
                                    <article
                                        key={technology.name}
                                        className={`group rounded-xl border bg-[#080812]/80 p-5 transition hover:-translate-y-1 ${border}`}
                                    >
                                        <div className="mb-5 flex items-center justify-between">
                                            <div
                                                className={`flex h-10 w-10 items-center justify-center rounded-xl border ${iconBg}`}
                                            >
                                                <Icon
                                                    className={`text-lg ${text}`}
                                                />
                                            </div>

                                            <span className="font-mono text-[10px] text-slate-600">
                                                0{index + 1}
                                            </span>
                                        </div>

                                        <h3 className="text-sm font-bold text-white">
                                            {technology.name}
                                        </h3>

                                        <p
                                            className={`mt-2 font-mono text-[9px] uppercase tracking-wider ${text}`}
                                        >
                                            {technology.category}
                                        </p>

                                        <p className="mt-3 text-xs leading-6 text-slate-500">
                                            {technology.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section
                    id="architecture"
                    className="mb-24 scroll-mt-28"
                    aria-labelledby="architecture-title"
                >
                    <SectionLabel number="05" color="pink">
                        System design
                    </SectionLabel>

                    <div className="mb-9">
                        <h2
                            id="architecture-title"
                            className="text-3xl font-black tracking-tight md:text-5xl"
                        >
                            Application architecture
                        </h2>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
                            The project can be viewed as several cooperating
                            areas. The native graphics component is shown as
                            a separate module rather than being presented as
                            a web server layer.
                        </p>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        {architecture.map((layer) => {
                            const Icon = layer.icon;

                            const [
                                text,
                                border,
                                iconBg,
                                glow,
                            ] = colorStyles[layer.color];

                            return (
                                <article
                                    key={layer.number}
                                    className={`group relative overflow-hidden rounded-2xl border bg-[#11111f]/90 p-6 transition duration-300 hover:-translate-y-1 ${border} md:p-8`}
                                >
                                    <div
                                        aria-hidden="true"
                                        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${glow} to-transparent blur-3xl opacity-70`}
                                    />

                                    <div className="relative">
                                        <div className="mb-7 flex items-center justify-between">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-xl border ${iconBg}`}
                                            >
                                                <Icon
                                                    className={`text-xl ${text}`}
                                                />
                                            </div>

                                            <span className="font-mono text-[10px] tracking-widest text-slate-600">
                                                LAYER_{layer.number}
                                            </span>
                                        </div>

                                        <p
                                            className={`mb-2 font-mono text-[9px] font-bold uppercase tracking-[0.2em] ${text}`}
                                        >
                                            {layer.subtitle}
                                        </p>

                                        <h3 className="mb-3 text-xl font-black text-white">
                                            {layer.title}
                                        </h3>

                                        <p className="text-sm leading-7 text-slate-400">
                                            {layer.description}
                                        </p>

                                        <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                                            {layer.technologies.map(
                                                (technology) => (
                                                    <span
                                                        key={technology}
                                                        className={`rounded-lg border border-white/[0.08] bg-[#080812] px-3 py-2 font-mono text-[9px] ${text}`}
                                                    >
                                                        {technology}
                                                    </span>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-cyan-400/15 bg-cyan-500/[0.035] p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                            <FiArrowDown className="mt-1 shrink-0 text-cyan-300" />

                            <p className="text-xs leading-6 text-slate-400">
                                Web interface → API services → database.
                                The C++ / OpenGL component is maintained as
                                a distinct native graphics area.
                            </p>
                        </div>

                        <span className="shrink-0 font-mono text-[9px] uppercase tracking-widest text-cyan-300">
                            Project overview
                        </span>
                    </div>
                </section>

                <footer className="relative overflow-hidden rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-600/15 via-[#11111f] to-cyan-500/[0.08] p-7 shadow-2xl shadow-violet-950/20 md:p-11">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-violet-500/20 blur-[110px]"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-[100px]"
                    />

                    <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                        <div className="max-w-2xl">
                            <div className="mb-5 flex items-center gap-3">
                                <FiBookOpen className="text-xl text-violet-300" />

                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-violet-300">
                                    Knowledge center
                                </span>
                            </div>

                            <h2 className="text-3xl font-black leading-tight md:text-4xl">
                                One platform.

                                <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                                    Connected components.
                                </span>
                            </h2>

                            <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
                                This documentation provides an overview of
                                Brainwave's modules, technologies and
                                architectural direction.
                            </p>
                        </div>

                        <a
                            href="#documentation"
                            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl border border-violet-300/30 bg-[#080812]/70 px-6 py-4 text-sm font-bold text-violet-100 transition hover:-translate-y-1 hover:border-violet-200/60 hover:bg-violet-500/10"
                        >
                            Back to top

                            <FiArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </a>
                    </div>
                </footer>

                <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-slate-600">
                        Brainwave // Knowledge Center
                    </p>

                    <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
                        Project documentation
                    </div>
                </div>
            </div>
        </main>
    );
};

export default DocumentationApp;