import React, {
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import {
    FiActivity,
    FiArrowDown,
    FiArrowRight,
    FiArrowUp,
    FiBook,
    FiBookOpen,
    FiBox,
    FiCheck,
    FiChevronDown,
    FiChevronRight,
    FiCode,
    FiCommand,
    FiCpu,
    FiDatabase,
    FiFileText,
    FiGitBranch,
    FiGlobe,
    FiGrid,
    FiLayers,
    FiMenu,
    FiMessageSquare,
    FiMonitor,
    FiRadio,
    FiSearch,
    FiServer,
    FiSettings,
    FiShield,
    FiTerminal,
    FiUsers,
    FiX,
    FiZap,
} from "react-icons/fi";

const chapters = [
    {
        id: "doc-overview",
        title: "Overview",
        icon: FiBookOpen,
        group: "Getting started",
    },
    {
        id: "features",
        title: "Platform modules",
        icon: FiGrid,
        group: "Getting started",
    },
    {
        id: "structure",
        title: "Application structure",
        icon: FiLayers,
        group: "Getting started",
    },
    {
        id: "architecture",
        title: "System architecture",
        icon: FiGitBranch,
        group: "Technical reference",
    },
    {
        id: "technologies",
        title: "Technology stack",
        icon: FiCode,
        group: "Technical reference",
    },
    {
        id: "api-reference",
        title: "API reference",
        icon: FiTerminal,
        group: "Technical reference",
    },
    {
        id: "telemetry-guide",
        title: "Telemetry system",
        icon: FiActivity,
        group: "Advanced modules",
    },
    {
        id: "graphics-module",
        title: "3D visualization",
        icon: FiBox,
        group: "Advanced modules",
    },
];

const categories = [
    "All",
    "Administration",
    "Core experience",
    "Platform systems",
    "Advanced modules",
];

const modules = [
    {
        id: "01",
        title: "User Management",
        category: "Administration",
        icon: FiUsers,
        tone: "violet",
        description:
            "Centralized account administration and user profile management.",
        details: [
            "Account overview",
            "Profile information",
            "User administration",
        ],
        purpose:
            "Provide a unified interface for reviewing and managing user accounts within the platform.",
        technologies: ["React", "Express", "MongoDB"],
    },
    {
        id: "02",
        title: "Global Search",
        category: "Core experience",
        icon: FiSearch,
        tone: "cyan",
        description:
            "Search and discover relevant platform sections and information.",
        details: [
            "Section discovery",
            "Search filtering",
            "Navigation assistance",
        ],
        purpose:
            "Reduce the time required to locate application sections through a centralized search interface.",
        technologies: ["React", "JavaScript"],
    },
    {
        id: "03",
        title: "Communication",
        category: "Core experience",
        icon: FiMessageSquare,
        tone: "pink",
        description:
            "Communication interfaces and user contact workflows.",
        details: [
            "Contact forms",
            "Message interfaces",
            "Information exchange",
        ],
        purpose:
            "Support interaction between platform users and application services through dedicated communication components.",
        technologies: ["React", "Express"],
    },
    {
        id: "04",
        title: "Access Management",
        category: "Administration",
        icon: FiShield,
        tone: "emerald",
        description:
            "Role-oriented administration and access management interfaces.",
        details: [
            "Account roles",
            "Administrative controls",
            "Account status",
        ],
        purpose:
            "Organize administrative workflows around account roles and statuses. Server-side authorization must be enforced independently of the interface.",
        technologies: ["React", "Node.js", "MongoDB"],
    },
    {
        id: "05",
        title: "Responsive Interface",
        category: "Core experience",
        icon: FiMonitor,
        tone: "blue",
        description:
            "Adaptive layouts and reusable interface components.",
        details: [
            "Responsive grids",
            "Adaptive navigation",
            "Reusable components",
        ],
        purpose:
            "Maintain a consistent user experience across different screen sizes using responsive layout utilities.",
        technologies: ["HTML5", "Tailwind CSS", "React"],
    },
    {
        id: "06",
        title: "Backend Services",
        category: "Platform systems",
        icon: FiDatabase,
        tone: "amber",
        description:
            "Server-side routes, data processing and database access.",
        details: [
            "REST endpoints",
            "Express routes",
            "MongoDB integration",
        ],
        purpose:
            "Separate server-side data operations from the presentation layer through HTTP endpoints.",
        technologies: ["Node.js", "Express", "Mongoose"],
    },
    {
        id: "07",
        title: "Activity & System Status",
        category: "Platform systems",
        icon: FiActivity,
        tone: "emerald",
        description:
            "Application activity records and system status interfaces.",
        details: [
            "Activity log",
            "System status",
            "Notifications",
        ],
        purpose:
            "Present application events and service information in dedicated monitoring interfaces.",
        technologies: ["React", "Express"],
    },
    {
        id: "08",
        title: "Collaboration",
        category: "Core experience",
        icon: FiGitBranch,
        tone: "violet",
        description:
            "A dedicated workspace for collaborative platform activities.",
        details: [
            "Shared workspace",
            "Team-oriented tools",
            "Information exchange",
        ],
        purpose:
            "Bring collaboration-related interfaces together within the Brainwave application.",
        technologies: ["React", "JavaScript"],
    },
    {
        id: "09",
        title: "3D Visualization",
        category: "Advanced modules",
        icon: FiBox,
        tone: "pink",
        description:
            "Native interactive graphics and three-dimensional scene rendering.",
        details: [
            "OpenGL rendering",
            "Camera navigation",
            "Interactive 3D scenes",
        ],
        purpose:
            "Extend the project with a separate native graphics module implemented using C++ and OpenGL.",
        technologies: ["C++", "OpenGL", "MFC"],
    },
    {
        id: "10",
        title: "Application Telemetry",
        category: "Advanced modules",
        icon: FiRadio,
        tone: "cyan",
        description:
            "Session information, application events and usage metrics.",
        details: [
            "Session tracking",
            "Event collection",
            "Telemetry visualization",
        ],
        purpose:
            "Collect application-level events and organize telemetry information for monitoring and analysis.",
        technologies: ["React", "Express", "C++"],
    },
    {
        id: "11",
        title: "Documentation & Updates",
        category: "Platform systems",
        icon: FiBook,
        tone: "blue",
        description:
            "Technical documentation, platform guides and project updates.",
        details: [
            "Knowledge center",
            "Module reference",
            "Project updates",
        ],
        purpose:
            "Describe the application structure, technology stack and functional modules in a centralized documentation workspace.",
        technologies: ["React", "Tailwind CSS"],
    },
];

const layers = [
    {
        number: "01",
        title: "Presentation layer",
        icon: FiMonitor,
        tone: "violet",
        technologies: ["React", "JavaScript", "Tailwind CSS"],
        description:
            "Renders the web interface, manages component state and provides interactive navigation.",
    },
    {
        number: "02",
        title: "Application layer",
        icon: FiServer,
        tone: "cyan",
        technologies: ["Node.js", "Express", "REST API"],
        description:
            "Processes HTTP requests, executes application logic and provides routes for data operations.",
    },
    {
        number: "03",
        title: "Data layer",
        icon: FiDatabase,
        tone: "emerald",
        technologies: ["MongoDB", "Mongoose"],
        description:
            "Organizes persistent application data using document-oriented collections and backend models.",
    },
    {
        number: "04",
        title: "Native desktop layer",
        icon: FiCpu,
        tone: "pink",
        technologies: ["C++", "MFC", "OpenGL"],
        description:
            "Provides separate desktop components for telemetry processing and interactive 3D graphics.",
    },
];

const technologies = [
    {
        name: "React",
        group: "Frontend",
        icon: FiLayers,
        tone: "cyan",
        description: "Component-based user interfaces.",
    },
    {
        name: "JavaScript",
        group: "Frontend",
        icon: FiCode,
        tone: "amber",
        description: "Application logic and interaction.",
    },
    {
        name: "HTML5",
        group: "Frontend",
        icon: FiFileText,
        tone: "pink",
        description: "Semantic document structure.",
    },
    {
        name: "Tailwind CSS",
        group: "Frontend",
        icon: FiMonitor,
        tone: "blue",
        description: "Responsive utility-first styling.",
    },
    {
        name: "Node.js",
        group: "Backend",
        icon: FiTerminal,
        tone: "emerald",
        description: "Server-side JavaScript runtime.",
    },
    {
        name: "Express",
        group: "Backend",
        icon: FiServer,
        tone: "violet",
        description: "HTTP routes and API services.",
    },
    {
        name: "MongoDB",
        group: "Database",
        icon: FiDatabase,
        tone: "emerald",
        description: "Document-oriented data storage.",
    },
    {
        name: "Mongoose",
        group: "Database",
        icon: FiLayers,
        tone: "amber",
        description: "Database models and schemas.",
    },
    {
        name: "C++",
        group: "Native",
        icon: FiCode,
        tone: "blue",
        description: "Native desktop application logic.",
    },
    {
        name: "MFC",
        group: "Native",
        icon: FiMonitor,
        tone: "violet",
        description: "Windows desktop interfaces.",
    },
    {
        name: "OpenGL",
        group: "Native",
        icon: FiBox,
        tone: "pink",
        description: "Interactive 3D graphics rendering.",
    },
];

const sections = [
    ["Global Search", "Search platform content", FiSearch, "Navigation"],
    ["System Status", "Review service information", FiActivity, "Monitoring"],
    ["Activity Log", "Review application events", FiTerminal, "Monitoring"],
    ["Notification Center", "View platform notifications", FiMessageSquare, "Communication"],
    ["Admin Panel", "Open administrative tools", FiShield, "Administration"],
    ["User Telemetry", "Review session and usage information", FiRadio, "Monitoring"],
    ["Documentation", "Explore technical reference", FiBookOpen, "Information"],
    ["Dashboard", "Open the main workspace", FiGrid, "Workspace"],
    ["Collaboration", "Explore collaborative tools", FiGitBranch, "Workspace"],
    ["OpenGL", "Explore the native graphics module", FiBox, "Advanced modules"],
    ["Updates", "Review project changes", FiZap, "Information"],
    ["IntegrationHub", "Explore integration-related information", FiDatabase, "Platform systems"],
    ["Account", "Manage profile information", FiUsers, "Account"],
    ["Messages", "Open communication interfaces", FiMessageSquare, "Communication"],
    ["Farewell", "View the closing project section", FiBook, "Information"],
    ["Footer", "Find supplementary information", FiGlobe, "Navigation"],
].map(([name, description, icon, group], index) => ({
    id: String(index + 1).padStart(2, "0"),
    name,
    description,
    icon,
    group,
}));

const apiEndpoints = [
    {
        method: "GET",
        path: "/api/posts",
        description: "Retrieve application posts.",
    },
    {
        method: "GET",
        path: "/api/tickets",
        description: "Retrieve support ticket information.",
    },
    {
        method: "GET",
        path: "/api/dashboard",
        description: "Retrieve dashboard-related information.",
    },
];

const telemetrySteps = [
    {
        title: "Event collection",
        icon: FiRadio,
        description:
            "Application interactions and session events are collected by the telemetry component.",
    },
    {
        title: "Processing",
        icon: FiCpu,
        description:
            "Events are organized into structured records and used to calculate usage metrics.",
    },
    {
        title: "Visualization",
        icon: FiActivity,
        description:
            "Telemetry information is presented through monitoring interfaces and desktop visualizations.",
    },
    {
        title: "Export",
        icon: FiFileText,
        description:
            "Supported monitoring components can export collected information for further analysis.",
    },
];

const tones = {
    violet: {
        text: "text-violet-300",
        surface: "border-violet-400/25 bg-violet-500/10",
        border: "hover:border-violet-400/50",
        dot: "bg-violet-400",
        glow: "shadow-[0_0_28px_rgba(139,92,246,0.12)]",
    },
    cyan: {
        text: "text-cyan-300",
        surface: "border-cyan-400/25 bg-cyan-500/10",
        border: "hover:border-cyan-400/50",
        dot: "bg-cyan-400",
        glow: "shadow-[0_0_28px_rgba(34,211,238,0.12)]",
    },
    pink: {
        text: "text-pink-300",
        surface: "border-pink-400/25 bg-pink-500/10",
        border: "hover:border-pink-400/50",
        dot: "bg-pink-400",
        glow: "shadow-[0_0_28px_rgba(236,72,153,0.12)]",
    },
    emerald: {
        text: "text-emerald-300",
        surface: "border-emerald-400/25 bg-emerald-500/10",
        border: "hover:border-emerald-400/50",
        dot: "bg-emerald-400",
        glow: "shadow-[0_0_28px_rgba(52,211,153,0.12)]",
    },
    blue: {
        text: "text-blue-300",
        surface: "border-blue-400/25 bg-blue-500/10",
        border: "hover:border-blue-400/50",
        dot: "bg-blue-400",
        glow: "shadow-[0_0_28px_rgba(96,165,250,0.12)]",
    },
    amber: {
        text: "text-amber-300",
        surface: "border-amber-400/25 bg-amber-500/10",
        border: "hover:border-amber-400/50",
        dot: "bg-amber-400",
        glow: "shadow-[0_0_28px_rgba(251,191,36,0.12)]",
    },
};

const panelClass =
    "rounded-2xl border border-white/[0.08] bg-[#11121e]";

const IconTile = ({ icon: Icon, tone = "violet", size = "normal" }) => {
    const style = tones[tone] || tones.violet;

    return (
        <span className={`inline-flex shrink-0 items-center justify-center rounded-xl border${size === "large" ? "h-14 w-14 text-2xl" : "h-11 w-11 text-xl"}${style.surface} ${style.text}`}>
            <Icon aria-hidden="true" />
        </span>
    );
};

const ChapterHeading = ({ number, label, title, description }) => (
    <div className="mb-7">
        <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-violet-400" />

            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-violet-300">
                {number} / {label}
            </span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            {title}
        </h2>

        {description && (
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400 md:text-base">
                {description}
            </p>
        )}
    </div>
);

const Tag = ({ children }) => (
    <span className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] text-slate-300">
        {children}
    </span>
);

const scrollToChapter = (id) => {
    const element = document.getElementById(id);

    if (element) {
        element.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "start",
        });
    }
};

const ArchitectureDiagram = ({ onNavigate }) => (
    <div className="relative overflow-hidden rounded-2xl border border-violet-400/20 bg-[#0b0d19] p-5 md:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40[background-image:linear-gradient(rgba(139,92,246,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.12)_1px,transparent_1px)][background-size:24px_24px]" />

        <div className="relative">
            <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-violet-300">
                    System model
                </span>

                <FiGitBranch className="text-lg text-violet-400" />
            </div>

            <button type="button" onClick={() => onNavigate("architecture")} className="mx-auto flex w-full max-w-sm items-center gap-3 rounded-xl border border-violet-400/35 bg-[#21183a] p-4 text-left transition hover:border-violet-300">
                <IconTile icon={FiMonitor} tone="violet" />

                <span className="flex-1">
                    <span className="block font-bold text-white">
                        Web application
                    </span>
                    <span className="text-xs text-violet-200">
                        React / Tailwind CSS
                    </span>
                </span>

                <FiChevronRight className="text-violet-300" />
            </button>

            <div className="flex h-9 items-center justify-center text-cyan-300">
                <FiArrowDown />
            </div>

            <div className="mx-auto flex max-w-sm items-center gap-3 rounded-xl border border-cyan-400/30 bg-[#10242d] p-4">
                <IconTile icon={FiServer} tone="cyan" />

                <div>
                    <p className="font-bold text-white">
                        Backend services
                    </p>
                    <p className="text-xs text-cyan-200">
                        Node.js / Express
                    </p>
                </div>
            </div>

            <div className="flex h-9 items-center justify-center text-emerald-300">
                <FiArrowDown />
            </div>

            <div className="mx-auto flex max-w-sm items-center gap-3 rounded-xl border border-emerald-400/30 bg-[#10251f] p-4">
                <IconTile icon={FiDatabase} tone="emerald" />

                <div>
                    <p className="font-bold text-white">
                        Data storage
                    </p>
                    <p className="text-xs text-emerald-200">
                        MongoDB / Mongoose
                    </p>
                </div>
            </div>

            <div className="mt-5 border-t border-dashed border-white/15 pt-5">
                <button type="button" onClick={() => onNavigate("graphics-module")} className="flex w-full items-center gap-3 rounded-xl border border-pink-400/25 bg-pink-500/[0.07] p-4 text-left transition hover:border-pink-400/50">
                    <IconTile icon={FiCpu} tone="pink" />

                    <span className="flex-1">
                        <span className="block font-bold text-white">
                            Native modules
                        </span>
                        <span className="text-xs text-pink-200">
                            C++ / MFC / OpenGL
                        </span>
                    </span>

                    <FiArrowRight className="text-pink-300" />
                </button>

                <p className="mt-3 text-center text-[11px] text-slate-500">
                    Separate desktop components
                </p>
            </div>
        </div>
    </div>
);

const DocumentationApp = () => {
    const [activeChapter, setActiveChapter] = useState("doc-overview");
    const [mobileMenu, setMobileMenu] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [moduleSearch, setModuleSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [expandedModule, setExpandedModule] = useState(null);
    const [structureGroup, setStructureGroup] = useState("All");
    const [technologyGroup, setTechnologyGroup] = useState("All");

    const searchRef = useRef(null);
    const searchTriggerRef = useRef(null);

    const navigate = (id) => {
        setActiveChapter(id);
        setMobileMenu(false);
        setSearchOpen(false);
        setSearch("");

        scrollToChapter(id);
    };

    useEffect(() => {
        const handleKeyDown = (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                setSearchOpen((previous) => !previous);
                setMobileMenu(false);
            }

            if (event.key === "Escape") {
                setSearchOpen(false);
                setMobileMenu(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    useEffect(() => {
        if (searchOpen && searchRef.current) {
            searchRef.current.focus();
        }
    }, [searchOpen]);

    useEffect(() => {
        let frame = null;

        const updateChapter = () => {
            let current = chapters[0].id;

            chapters.forEach((chapter) => {
                const element = document.getElementById(chapter.id);

                if (element && element.getBoundingClientRect().top <= 180) {
                    current = chapter.id;
                }
            });

            setActiveChapter(current);
            frame = null;
        };

        const handleScroll = () => {
            if (frame === null) {
                frame = window.requestAnimationFrame(updateChapter);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        updateChapter();

        return () => {
            window.removeEventListener("scroll", handleScroll);

            if (frame !== null) {
                window.cancelAnimationFrame(frame);
            }
        };
    }, []);

    const filteredModules = useMemo(() => {
        const query = moduleSearch.trim().toLowerCase();

        return modules.filter((item) => {
            const matchesCategory = category === "All" || item.category === category;

            const content = [
                item.title,
                item.description,
                item.category,
                item.purpose,
                ...item.details,
                ...item.technologies,
            ].join(" ").toLowerCase();

            return matchesCategory && content.includes(query);
        });
    }, [moduleSearch, category]);

    const structureGroups = [
        "All",
        ...new Set(sections.map((item) => item.group)),
    ];

    const filteredSections = sections.filter(
        (item) => structureGroup === "All" || item.group === structureGroup
    );

    const technologyGroups = [
        "All",
        ...new Set(technologies.map((item) => item.group)),
    ];

    const filteredTechnologies = technologies.filter(
        (item) => technologyGroup === "All" || item.group === technologyGroup
    );

    const searchResults = useMemo(() => {
        const query = search.trim().toLowerCase();

        const entries = [
            ...chapters.map((chapter) => ({
                title: chapter.title,
                description: chapter.group,
                target: chapter.id,
                icon: chapter.icon,
                type: "Chapter",
            })),
            ...modules.map((item) => ({
                title: item.title,
                description: `${item.description} ${item.details.join(" ")}`,
                target: "features",
                moduleId: item.id,
                icon: item.icon,
                type: "Module",
            })),
            ...technologies.map((item) => ({
                title: item.name,
                description: item.description,
                target: "technologies",
                icon: item.icon,
                type: "Technology",
            })),
            ...apiEndpoints.map((item) => ({
                title: `${item.method} ${item.path}`,
                description: item.description,
                target: "api-reference",
                icon: FiTerminal,
                type: "API",
            })),
        ];

        return entries.filter((item) =>
            `${item.title} ${item.description} ${item.type}`
                .toLowerCase()
                .includes(query)
        );
    }, [search]);

    const openSearchResult = (result) => {
        if (result.moduleId) {
            setCategory("All");
            setModuleSearch("");
            setExpandedModule(result.moduleId);
        }

        if (result.target === "technologies") {
            setTechnologyGroup("All");
        }

        navigate(result.target);
    };

    const stats = [
        {
            value: modules.length,
            label: "Platform modules",
            icon: FiGrid,
            tone: "violet",
        },
        {
            value: sections.length,
            label: "Application sections",
            icon: FiLayers,
            tone: "cyan",
        },
        {
            value: technologies.length,
            label: "Technologies",
            icon: FiCode,
            tone: "pink",
        },
        {
            value: layers.length,
            label: "Architecture layers",
            icon: FiDatabase,
            tone: "emerald",
        },
    ];

    const sidebarContent = (
        <>
            <div className="mb-6 flex items-center gap-3 border-b border-white/[0.08] pb-5">
                <IconTile icon={FiBookOpen} tone="violet" />

                <div>
                    <p className="font-bold text-white">
                        Documentation
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-violet-300">
                        Knowledge center
                    </p>
                </div>
            </div>

            {["Getting started", "Technical reference", "Advanced modules"].map(
                (group) => (
                    <div key={group} className="mb-6">
                        <p className="mb-3 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                            {group}
                        </p>

                        <nav className="space-y-1" aria-label={group}>
                            {chapters
                                .filter((chapter) => chapter.group === group)
                                .map((chapter) => {
                                    const Icon = chapter.icon;
                                    const selected = activeChapter === chapter.id;

                                    return (
                                        <button
                                            key={chapter.id}
                                            type="button"
                                            onClick={() => navigate(chapter.id)}
                                            aria-current={selected ? "location" : undefined}
                                            className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition
                                                ${selected ? "border-violet-400/25 bg-violet-500/15 font-semibold text-violet-200" : "border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white"
                                            }`}
                                        >
                                            <Icon className="shrink-0 text-base" />

                                            <span className="flex-1">
                                                {chapter.title}
                                            </span>

                                            {selected && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-violet-300 shadow-[0_0_10px_#a78bfa]" />
                                            )}
                                        </button>
                                    );
                                })}
                        </nav>
                    </div>
                )
            )}

            <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4">
                <FiCommand className="mb-3 text-lg text-cyan-300" />

                <p className="text-xs font-semibold text-slate-200">
                    Quick search
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                    Press Ctrl + K or ⌘ + K to search the documentation.
                </p>
            </div>
        </>
    );

    return (
        <main id="documentation" className="relative isolate min-h-screen overflow-hidden bg-[#070711] px-4 pb-16 pt-24 text-white sm:px-6 lg:px-8">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-violet-600/15 blur-[140px]" />

                <div className="absolute -right-48 top-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]" />

                <div className="absolute inset-0 opacity-40
                    [background-image:linear-gradient(rgba(139,92,246,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.06)_1px,transparent_1px)]
                    [background-size:48px_48px]
                    [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
                />
            </div>

            <div className="mx-auto max-w-[1600px]">

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                            <FiBookOpen />
                        </span>

                        <div>
                            <p className="font-bold tracking-tight">
                                Brainwave
                            </p>
                            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                                Technical documentation
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button ref={searchTriggerRef} type="button" onClick={() => setSearchOpen(true)} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11121e] px-4 py-2.5 text-sm text-slate-300 transition hover:border-violet-400/40">
                            <FiSearch className="text-violet-300" />
                            <span>Search docs</span>

                            <kbd className="hidden rounded-md border border-white/10 bg-black/20 px-2 py-1 font-mono text-[10px] text-slate-500 sm:inline">
                                Ctrl K
                            </kbd>
                        </button>

                        <button type="button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle documentation navigation" aria-expanded={mobileMenu} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#11121e] text-xl text-violet-300 lg:hidden">
                            {mobileMenu ? <FiX /> : <FiMenu />}
                        </button>
                    </div>
                </div>

                {mobileMenu && (
                    <aside className={`${panelClass} mb-6 p-5 lg:hidden`}>
                        {sidebarContent}
                    </aside>
                )}

                <div className="grid items-start gap-6 lg:grid-cols-[245px_minmax(0,1fr)] xl:gap-8">

                    <aside className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#0e101b]/95 p-4 lg:block">
                        {sidebarContent}
                    </aside>

                    <div className="min-w-0 space-y-16">

                        <section id="doc-overview" className="scroll-mt-28">
                            <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-[#11111f] p-6 md:p-9 xl:p-10">
                                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-[90px]" />

                                <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-cyan-500/10 blur-[80px]" />

                                <div className="relative grid items-center gap-8 xl:grid-cols-[1.05fr_0.95fr]">
                                    <div>
                                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-2">
                                            <FiBookOpen className="text-violet-300" />

                                            <span className="font-mono text-[10px] uppercase tracking-widest text-violet-200">
                                                Project reference
                                            </span>
                                        </div>

                                        <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
                                            Brainwave

                                            <span className="mt-2 block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                                                Documentation
                                            </span>
                                        </h1>

                                        <p className="mt-5 text-sm leading-7 text-slate-400 md:text-base">
                                            Technical knowledge center for the
                                            Brainwave information platform.
                                            Explore application modules,
                                            architecture, backend services,
                                            telemetry and native 3D visualization.
                                        </p>

                                        <div className="mt-7 flex flex-wrap gap-3">
                                            <button type="button" onClick={() => navigate("features")} className="inline-flex items-center gap-3 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(139,92,246,0.25)] transition hover:bg-violet-500">
                                                Explore modules
                                                <FiArrowDown />
                                            </button>

                                            <button type="button" onClick={() => navigate("architecture")} className="inline-flex items-center gap-3 rounded-xl border border-cyan-400/25 bg-cyan-500/[0.06] px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/10">
                                                <FiGitBranch />
                                                Architecture
                                            </button>
                                        </div>
                                    </div>

                                    <ArchitectureDiagram onNavigate={navigate} />
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
                                {stats.map((stat) => {
                                    const style = tones[stat.tone];

                                    return (
                                        <article key={stat.label} className={`${panelClass} p-4 transition hover:border-white/20`}>
                                            <div className="mb-4 flex items-center justify-between">
                                                <IconTile
                                                    icon={stat.icon}
                                                    tone={stat.tone}
                                                />

                                                <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                                            </div>

                                            <p className={`text-3xl font-black ${style.text}`}>
                                                {String(stat.value).padStart(2, "0")}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-400">
                                                {stat.label}
                                            </p>
                                        </article>
                                    );
                                })}
                            </div>

                            <article className={`${panelClass} mt-5 p-6 md:p-8`}>
                                <ChapterHeading
                                    number="01"
                                    label="Project overview"
                                    title="About Brainwave"
                                    description="An interactive information platform with modular web services, application telemetry and native graphics components."
                                />

                                <div className="grid gap-5 md:grid-cols-2">
                                    <div>
                                        <h3 className="mb-3 font-bold text-violet-200">
                                            Project objective
                                        </h3>

                                        <p className="text-sm leading-7 text-slate-400">
                                            The project brings together user
                                            management, information discovery,
                                            communication and administrative
                                            tools within a unified web
                                            application. Its modular structure
                                            separates interface components,
                                            backend logic and data storage.
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="mb-3 font-bold text-cyan-200">
                                            Technical direction
                                        </h3>

                                        <p className="text-sm leading-7 text-slate-400">
                                            React provides the web interface,
                                            while Node.js, Express and MongoDB
                                            support server-side operations.
                                            Separate C++ and MFC components
                                            extend the project with desktop
                                            telemetry and OpenGL visualization.
                                        </p>
                                    </div>
                                </div>
                            </article>
                        </section>

                        <section id="features" className="scroll-mt-28">
                            <ChapterHeading
                                number="02"
                                label="Functional reference"
                                title="Platform modules"
                                description="Explore the functional components of Brainwave. Expand a module to view its purpose and technologies."
                            />

                            <div className={`${panelClass} mb-5 p-4`}>
                                <label htmlFor="module-search" className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-slate-500">
                                    Module search
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#090b14] px-4 py-3 focus-within:border-violet-400/50">
                                    <FiSearch className="shrink-0 text-violet-300" />

                                    <input id="module-search" type="search" value={moduleSearch} onChange={(event) => setModuleSearch(event.target.value)} placeholder="Search by module, function or technology..." className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600" />
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {categories.map((item) => (
                                        <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-lg border px-3 py-2 text-xs font-semibold transition${category === item ? "border-violet-400/40 bg-violet-500/15 text-violet-200" : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"}`}>
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-4 flex items-center justify-between gap-3">
                                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                                    {filteredModules.length} / {modules.length} modules
                                </p>

                                {(moduleSearch || category !== "All") && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setModuleSearch("");
                                            setCategory("All");
                                        }}
                                        className="text-xs text-cyan-300 hover:text-cyan-200"
                                    >
                                        Clear filters
                                    </button>
                                )}
                            </div>

                            <div className="grid items-start gap-4 xl:grid-cols-2">
                                {filteredModules.map((item) => {
                                    const style = tones[item.tone];
                                    const expanded = expandedModule === item.id;

                                    return (
                                        <article key={item.id} className={`${panelClass} overflow-hidden transition ${style.border}`}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setExpandedModule(expanded ? null : item.id)
                                                }
                                                aria-expanded={expanded}
                                                aria-controls={`module-detail-${item.id}`}
                                                className="block w-full p-5 text-left md:p-6"
                                            >
                                                <div className="mb-5 flex items-center justify-between">
                                                    <IconTile icon={item.icon} tone={item.tone} />

                                                    <span className="font-mono text-[10px] text-slate-500">
                                                        MOD / {item.id}
                                                    </span>
                                                </div>

                                                <p className={`mb-2 font-mono text-[10px] uppercase tracking-widest ${style.text}`}>
                                                    {item.category}
                                                </p>

                                                <h3 className="text-xl font-bold text-white">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-2 text-sm leading-6 text-slate-400">
                                                    {item.description}
                                                </p>

                                                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                                                    <span className={`text-xs font-semibold ${style.text}`}>
                                                        {expanded ? "Hide reference" : "Module reference"}
                                                    </span>

                                                    <FiChevronDown className={`text-slate-400 transition-transform ${expanded ? "rotate-180" : ""}`} />
                                                </div>
                                            </button>

                                            {expanded && (
                                                <div id={`module-detail-${item.id}`} className="border-t border-white/[0.08] bg-black/15 p-5 md:p-6">
                                                    <h4 className="mb-2 text-sm font-bold text-white">
                                                        Purpose
                                                    </h4>

                                                    <p className="text-sm leading-6 text-slate-400">
                                                        {item.purpose}
                                                    </p>

                                                    <h4 className="mb-3 mt-5 text-sm font-bold text-white">
                                                        Functional scope
                                                    </h4>

                                                    <ul className="space-y-2">
                                                        {item.details.map((detail) => (
                                                            <li
                                                                key={detail}
                                                                className="flex items-center gap-2 text-sm text-slate-400"
                                                            >
                                                                <FiCheck className={`shrink-0 ${style.text}`} />
                                                                {detail}
                                                            </li>
                                                        ))}
                                                    </ul>

                                                    <div className="mt-5 flex flex-wrap gap-2">
                                                        {item.technologies.map((tech) => (
                                                            <Tag key={tech}>{tech}</Tag>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </article>
                                    );
                                })}
                            </div>

                            {filteredModules.length === 0 && (
                                <div className={`${panelClass} p-8 text-center`}>
                                    <FiSearch className="mx-auto mb-3 text-2xl text-slate-500" />

                                    <h3 className="font-bold">No modules found</h3>

                                    <p className="mt-2 text-sm text-slate-400">
                                        Change the search term or category.
                                    </p>
                                </div>
                            )}
                        </section>

                        <section id="structure" className="scroll-mt-28">
                            <ChapterHeading
                                number="03"
                                label="Navigation directory"
                                title="Application structure"
                                description="A categorized directory of the main application sections and their responsibilities."
                            />

                            <div className="mb-5 flex flex-wrap gap-2">
                                {structureGroups.map((group) => (
                                    <button
                                        key={group}
                                        type="button"
                                        onClick={() => setStructureGroup(group)}
                                        aria-pressed={structureGroup === group}
                                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition
                                            ${structureGroup === group ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-200" : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-white"
                                        }`}
                                    >
                                        {group}
                                    </button>
                                ))}
                            </div>

                            <div className={`${panelClass} overflow-hidden`}>
                                {filteredSections.map((item, index) => {
                                    const Icon = item.icon;

                                    return (
                                        <article key={item.id} className={`flex items-center gap-4 p-4 transition hover:bg-cyan-500/[0.035] md:p-5 ${index > 0 ? "border-t border-white/[0.07]" : ""}`}>
                                            <IconTile icon={Icon} tone="cyan" />

                                            <div className="min-w-0 flex-1">
                                                <h3 className="font-semibold text-white">
                                                    {item.name}
                                                </h3>

                                                <p className="mt-1 text-xs leading-5 text-slate-400">
                                                    {item.description}
                                                </p>
                                            </div>

                                            <div className="hidden text-right sm:block">
                                                <p className="font-mono text-[10px] uppercase text-cyan-300">
                                                    {item.group}
                                                </p>

                                                <p className="mt-1 font-mono text-[10px] text-slate-600">
                                                    SEC / {item.id}
                                                </p>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </section>

                        <section id="architecture" className="scroll-mt-28">

                            <ChapterHeading
                                number="04"
                                label="System design"
                                title="Application architecture"
                                description="The project is organized into distinct layers, each responsible for a specific part of the application."
                            />

                            <div className="space-y-4">
                                {layers.map((layer) => {
                                    const style = tones[layer.tone];

                                    return (
                                        <article key={layer.number} className={`${panelClass} relative overflow-hidden p-5 md:p-7 ${style.border}`}>
                                            <div className={`absolute inset-y-0 left-0 w-1 ${style.dot}`} />

                                            <div className="flex items-start gap-4">

                                                <IconTile icon={layer.icon} tone={layer.tone} size="large" />

                                                <div className="min-w-0 flex-1">
                                                    <p className={`mb-2 font-mono text-[10px] uppercase tracking-widest ${style.text}`}>
                                                        Layer / {layer.number}
                                                    </p>

                                                    <h3 className="text-xl font-bold">
                                                        {layer.title}
                                                    </h3>

                                                    <p className="mt-3 text-sm leading-7 text-slate-400">
                                                        {layer.description}
                                                    </p>

                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        {layer.technologies.map((tech) => (
                                                            <Tag key={tech}>{tech}</Tag>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>

                            <div className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-500/[0.05] p-5">
                                <h3 className="mb-2 flex items-center gap-2 font-semibold text-cyan-200">
                                    <FiGitBranch />
                                    Data flow
                                </h3>

                                <p className="font-mono text-xs leading-7 text-slate-300">
                                    React interface → HTTP request → Express route
                                    → MongoDB operation → JSON response → React state
                                </p>

                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                    The native desktop modules are documented
                                    separately from the web request pipeline.
                                </p>
                            </div>
                        </section>

                        <section id="technologies" className="scroll-mt-28">
                            <ChapterHeading
                                number="05"
                                label="Development stack"
                                title="Core technologies"
                                description="The technologies used across the frontend, backend, database and native desktop components."
                            />

                            <div className="mb-5 flex flex-wrap gap-2">
                                {technologyGroups.map((group) => (
                                    <button
                                        key={group}
                                        type="button"
                                        onClick={() => setTechnologyGroup(group)}
                                        aria-pressed={technologyGroup === group}
                                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition
                                            ${technologyGroup === group
                                            ? "border-violet-400/40 bg-violet-500/15 text-violet-200"
                                            : "border-white/10 text-slate-400 hover:text-white"
                                        }`}
                                    >
                                        {group}
                                    </button>
                                ))}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {filteredTechnologies.map((item) => (

                                    <article key={item.name} className={`${panelClass} p-5 transition ${tones[item.tone].border}`}>
                                        <div className="mb-4 flex items-center justify-between gap-2">
                                            <IconTile
                                                icon={item.icon}
                                                tone={item.tone}
                                            />

                                            <span className={`font-mono text-[10px] uppercase tracking-wider ${tones[item.tone].text}`}>
                                                {item.group}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold">
                                            {item.name}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-slate-400">
                                            {item.description}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section id="api-reference" className="scroll-mt-28">
                            <ChapterHeading
                                number="06"
                                label="Backend reference"
                                title="API endpoints"
                                description="Reference routes for the Brainwave backend. This documentation describes the API structure and does not perform live availability checks."
                            />

                            <div className="mb-4 rounded-xl border border-cyan-400/20 bg-cyan-500/[0.05] p-4">
                                <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                                    Local development base URL
                                </p>

                                <code className="break-all text-sm text-slate-200">
                                    http://localhost:3000
                                </code>
                            </div>

                            <div className={`${panelClass} overflow-hidden`}>
                                {apiEndpoints.map((endpoint, index) => (
                                    <article key={endpoint.path} className={`p-5 ${index > 0 ? "border-t border-white/[0.08]" : ""}`}>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-bold text-emerald-300">
                                                {endpoint.method}
                                            </span>

                                            <code className="break-all text-sm font-semibold text-white">
                                                {endpoint.path}
                                            </code>
                                        </div>

                                        <p className="mt-3 text-sm leading-6 text-slate-400">
                                            {endpoint.description}
                                        </p>
                                    </article>
                                ))}
                            </div>

                            <div className="mt-4 rounded-xl border border-white/10 bg-[#0b0d18] p-5">
                                <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-violet-300">
                                    Example client request
                                </p>

                                <pre className="overflow-x-auto text-xs leading-7 text-cyan-200">
                                    <code>{`const response = await fetch("http://localhost:3000/api/posts");
if (!response.ok) {
    throw new Error("Request failed");
}

const posts = await response.json();`}</code>
                                </pre>
                            </div>
                        </section>

                        <section id="telemetry-guide" className="scroll-mt-28">
                            <ChapterHeading
                                number="07"
                                label="Advanced module"
                                title="Telemetry system"
                                description="The telemetry direction focuses on collecting application events, processing session information and presenting monitoring data."
                            />

                            <div className="grid gap-4 md:grid-cols-2">
                                {telemetrySteps.map((step, index) => (
                                    <article
                                        key={step.title}
                                        className={`${panelClass} p-5 md:p-6`}
                                    >
                                        <div className="mb-4 flex items-center justify-between">

                                            <IconTile icon={step.icon} tone={index % 2 === 0 ? "cyan" : "violet"} />

                                            <span className="font-mono text-xs text-slate-600">
                                                0{index + 1}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold">
                                            {step.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-7 text-slate-400">
                                            {step.description}
                                        </p>
                                    </article>
                                ))}
                            </div>

                            <div className="mt-5 rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] p-6">
                                <div className="mb-4 flex items-center gap-3">
                                    <FiMonitor className="text-xl text-violet-300" />

                                    <h3 className="text-lg font-bold">
                                        Desktop telemetry workstation
                                    </h3>
                                </div>

                                <p className="text-sm leading-7 text-slate-400">
                                    The C++ / MFC telemetry workstation
                                    provides a native interface for monitoring
                                    metrics, managing collection controls and
                                    reviewing recorded telemetry information.
                                </p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    <Tag>C++</Tag>
                                    <Tag>MFC</Tag>
                                    <Tag>Metrics</Tag>
                                    <Tag>Event log</Tag>
                                    <Tag>Export</Tag>
                                </div>
                            </div>
                        </section>

                        <section id="graphics-module" className="scroll-mt-28">
                            <ChapterHeading
                                number="08"
                                label="Native graphics"
                                title="3D visualization module"
                                description="A separate native graphics component designed to render interactive three-dimensional scenes using C++ and OpenGL."
                            />

                            <div className="relative overflow-hidden rounded-3xl border border-pink-400/20 bg-[#100d1e] p-6 md:p-8">

                                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-pink-500/15 blur-[90px]" />

                                <div className="relative grid gap-6 md:grid-cols-2">
                                    <div>
                                        <IconTile
                                            icon={FiBox}
                                            tone="pink"
                                            size="large"
                                        />

                                        <h3 className="mt-5 text-2xl font-bold">
                                            Native rendering
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-400">
                                            The OpenGL component extends
                                            Brainwave with a desktop
                                            visualization environment.
                                            It demonstrates scene rendering,
                                            camera movement and interactive
                                            graphical objects.
                                        </p>
                                    </div>

                                    <div className="space-y-3">
                                        {[
                                            ["Scene rendering", "Three-dimensional graphical objects"],
                                            ["Camera navigation", "Interactive scene exploration"],
                                            ["Visual elements", "Nodes, rings and data-flow effects"],
                                            ["Desktop interface", "Native C++ / MFC environment"],
                                        ].map(([title, description]) => (
                                            <div key={title} className="rounded-xl border border-pink-400/15 bg-black/20 p-4">
                                                <p className="flex items-center gap-2 text-sm font-semibold text-pink-200">
                                                    <FiCheck />
                                                    {title}
                                                </p>

                                                <p className="mt-1 text-xs leading-5 text-slate-400">
                                                    {description}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        <footer className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 via-[#11121e] to-cyan-500/[0.05] p-6 md:p-8">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-violet-300">
                                        Brainwave / Knowledge center
                                    </p>

                                    <h2 className="text-2xl font-bold">
                                        Documentation reference
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        Platform modules, architecture,
                                        technologies and native components.
                                    </p>
                                </div>

                                <button type="button" onClick={() => navigate("doc-overview")} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/20">
                                    <FiArrowUp />
                                    Back to overview
                                </button>
                            </div>
                        </footer>
                    </div>
                </div>
            </div>

            {searchOpen && (
                <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSearchOpen(false);
                        }
                    }}
                >
                    <div role="dialog" aria-modal="true" aria-label="Search documentation" className="w-full max-w-2xl overflow-hidden rounded-2xl border border-violet-400/30 bg-[#10111d] shadow-[0_0_70px_rgba(139,92,246,0.18)]">
                        <div className="flex items-center gap-3 border-b border-white/10 p-4">
                            <FiSearch className="shrink-0 text-xl text-violet-300" />

                            <input ref={searchRef} type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search chapters, modules, technologies..." className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500" />

                            <button
                                type="button"
                                onClick={() => {
                                    setSearchOpen(false);
                                    searchTriggerRef.current?.focus();
                                }}
                                aria-label="Close search"
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:text-white"
                            >
                                <FiX />
                            </button>
                        </div>

                        <div className="max-h-[55vh] overflow-y-auto p-3">
                            <p className="px-3 pb-3 pt-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                                {search ? `${searchResults.length} results` : "Documentation index"}
                            </p>

                            {searchResults.map((result) => {
                                const Icon = result.icon;

                                return (
                                    <button key={`${result.type}-${result.title}`} type="button" onClick={() => openSearchResult(result)} className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-violet-500/10">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                                            <Icon />
                                        </span>

                                        <span className="min-w-0 flex-1">
                                            <span className="block text-sm font-semibold text-white">
                                                {result.title}
                                            </span>

                                            <span className="mt-1 block truncate text-xs text-slate-500">
                                                {result.description}
                                            </span>
                                        </span>

                                        <span className="hidden font-mono text-[10px] uppercase text-violet-300 sm:block">
                                            {result.type}
                                        </span>

                                        <FiChevronRight className="shrink-0 text-slate-600" />
                                    </button>
                                );
                            })}

                            {searchResults.length === 0 && (
                                <div className="py-10 text-center">
                                    <FiSearch className="mx-auto mb-3 text-2xl text-slate-600" />

                                    <p className="font-semibold text-white">
                                        No results found
                                    </p>

                                    <p className="mt-2 text-sm text-slate-500">
                                        Try another keyword.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                            <span className="font-mono text-[10px] text-slate-500">
                                Brainwave documentation
                            </span>

                            <span className="font-mono text-[10px] text-slate-500">
                                ESC to close
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default DocumentationApp;