import React, { useState, useMemo, useEffect, useRef } from "react";

import {
    FiSearch,
    FiActivity,
    FiShield,
    FiUsers,
    FiDatabase,
    FiBell,
    FiCpu,
    FiArrowUpRight,
    FiArrowRight,
    FiX,
    FiCode,
    FiZap,
    FiCommand,
    FiLayers,
    FiTerminal,
    FiBookOpen,
    FiGrid,
    FiBox,
    FiLink,
    FiClock,
    FiFilter,
    FiCrosshair,
    FiCheckCircle,
    FiBarChart2,
    FiSliders,
    FiMessageSquare,
    FiRefreshCw,
    FiServer,
    FiHash,
    FiCornerDownLeft
} from "react-icons/fi";

const SEARCH_COLORS = {
    violet: {
        icon: "text-violet-300",
        background: "bg-violet-500/10",
        border: "border-violet-400/25",
        badge: "border-violet-400/20 bg-violet-500/10 text-violet-300",
        hover: "hover:border-violet-400/40",
        line: "from-violet-400 to-purple-600"
    },

    cyan: {
        icon: "text-cyan-300",
        background: "bg-cyan-500/10",
        border: "border-cyan-400/25",
        badge: "border-cyan-400/20 bg-cyan-500/10 text-cyan-300",
        hover: "hover:border-cyan-400/40",
        line: "from-cyan-400 to-blue-500"
    },

    pink: {
        icon: "text-pink-300",
        background: "bg-pink-500/10",
        border: "border-pink-400/25",
        badge: "border-pink-400/20 bg-pink-500/10 text-pink-300",
        hover: "hover:border-pink-400/40",
        line: "from-pink-400 to-fuchsia-600"
    },

    emerald: {
        icon: "text-emerald-300",
        background: "bg-emerald-500/10",
        border: "border-emerald-400/25",
        badge: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
        hover: "hover:border-emerald-400/40",
        line: "from-emerald-400 to-teal-500"
    },

    amber: {
        icon: "text-amber-300",
        background: "bg-amber-500/10",
        border: "border-amber-400/25",
        badge: "border-amber-400/20 bg-amber-500/10 text-amber-300",
        hover: "hover:border-amber-400/40",
        line: "from-amber-400 to-orange-500"
    },

    blue: {
        icon: "text-blue-300",
        background: "bg-blue-500/10",
        border: "border-blue-400/25",
        badge: "border-blue-400/20 bg-blue-500/10 text-blue-300",
        hover: "hover:border-blue-400/40",
        line: "from-blue-400 to-indigo-500"
    }
};


const SEARCH_CATEGORIES = [
    {
        key: "all",
        label: "All modules",
        icon: FiLayers
    },
    {
        key: "documentation",
        label: "Documentation",
        icon: FiBookOpen
    },
    {
        key: "analytics",
        label: "Analytics",
        icon: FiBarChart2
    },
    {
        key: "telemetry",
        label: "Telemetry",
        icon: FiActivity
    },
    {
        key: "administration",
        label: "Administration",
        icon: FiShield
    },
    {
        key: "communication",
        label: "Communication",
        icon: FiMessageSquare
    },
    {
        key: "integration",
        label: "Integration",
        icon: FiLink
    },
    {
        key: "visualization",
        label: "Visualization",
        icon: FiBox
    }
];

const SEARCH_INDEX = [
    {
        id: "DOC-001",
        title: "Brainwave Documentation",
        category: "documentation",
        description:
            "Technical documentation describing the architecture, functionality and interaction of Brainwave platform modules.",
        sectionId: "documentation",
        icon: FiBookOpen,
        color: "violet",
        type: "Documentation",
        keywords: [
            "documentation",
            "guide",
            "architecture",
            "technical",
            "brainwave"
        ]
    },

    {
        id: "DOC-002",
        title: "Platform Architecture",
        category: "documentation",
        description:
            "Overview of the interaction between the React interface, Node.js server, Express API, MongoDB database and native desktop applications.",
        sectionId: "documentation",
        icon: FiLayers,
        color: "violet",
        type: "Architecture",
        keywords: [
            "react",
            "node.js",
            "express",
            "architecture",
            "frontend",
            "backend",
            "system"
        ]
    },

    {
        id: "DOC-003",
        title: "API Documentation",
        category: "documentation",
        description:
            "Reference information about HTTP requests, application endpoints, JSON responses and communication between the client and server.",
        sectionId: "documentation",
        icon: FiCode,
        color: "cyan",
        type: "API Reference",
        keywords: [
            "api",
            "rest",
            "http",
            "json",
            "fetch",
            "endpoint",
            "express"
        ]
    },

    {
        id: "ANA-001",
        title: "Analytics Dashboard",
        category: "analytics",
        description:
            "Central analytics workspace for monitoring platform activity, operational metrics and information system performance.",
        sectionId: "analytics-dashboard",
        icon: FiBarChart2,
        color: "cyan",
        type: "Dashboard",
        keywords: [
            "dashboard",
            "analytics",
            "statistics",
            "metrics",
            "performance",
            "charts"
        ]
    },

    {
        id: "ANA-002",
        title: "System Status Monitor",
        category: "analytics",
        description:
            "System monitoring interface for reviewing service availability, operational states and platform component health.",
        sectionId: "system-status",
        icon: FiServer,
        color: "emerald",
        type: "System Monitor",
        keywords: [
            "status",
            "system",
            "monitor",
            "health",
            "availability",
            "services"
        ]
    },

    {
        id: "TEL-001",
        title: "User Neural Telemetry",
        category: "telemetry",
        description:
            "Interactive telemetry module for visualizing user activity, dynamic indicators and analytical data streams.",
        sectionId: "user-neural-telemetry",
        icon: FiActivity,
        color: "pink",
        type: "Telemetry",
        keywords: [
            "telemetry",
            "neural",
            "user",
            "activity",
            "dynamic",
            "monitoring",
            "data"
        ]
    },

    {
        id: "TEL-002",
        title: "Activity Log",
        category: "telemetry",
        description:
            "Chronological event history for inspecting platform operations, application activity and recorded system events.",
        sectionId: "activity-log",
        icon: FiTerminal,
        color: "violet",
        type: "Event Log",
        keywords: [
            "log",
            "activity",
            "events",
            "history",
            "operations",
            "audit"
        ]
    },

    {
        id: "TEL-003",
        title: "Telemetry Metrics",
        category: "telemetry",
        description:
            "Explore telemetry indicators, measurement values, analytical visualization and dynamic system monitoring.",
        sectionId: "user-neural-telemetry",
        icon: FiSliders,
        color: "cyan",
        type: "Metrics",
        keywords: [
            "metrics",
            "measurement",
            "monitoring",
            "performance",
            "indicators",
            "telemetry"
        ]
    },

    {
        id: "ADM-001",
        title: "Administration Panel",
        category: "administration",
        description:
            "Administrative workspace for managing platform resources, user accounts and operational settings.",
        sectionId: "admin-panel",
        icon: FiShield,
        color: "violet",
        type: "Administration",
        keywords: [
            "admin",
            "administration",
            "management",
            "settings",
            "control"
        ]
    },

    {
        id: "ADM-002",
        title: "User Account Management",
        category: "administration",
        description:
            "Account management interface for reviewing user profiles, account statuses and platform roles.",
        sectionId: "accounts",
        icon: FiUsers,
        color: "blue",
        type: "User Management",
        keywords: [
            "users",
            "accounts",
            "profiles",
            "roles",
            "admin",
            "moderator",
            "active",
            "blocked"
        ]
    },

    {
        id: "COM-001",
        title: "Notification Center",
        category: "communication",
        description:
            "Centralized notification interface for reviewing platform messages, system announcements and user notifications.",
        sectionId: "notification-center",
        icon: FiBell,
        color: "amber",
        type: "Notifications",
        keywords: [
            "notifications",
            "alerts",
            "messages",
            "announcements",
            "notification"
        ]
    },

    {
        id: "COM-002",
        title: "Collaboration Workspace",
        category: "communication",
        description:
            "Collaborative platform module for interaction between users, shared information and team communication.",
        sectionId: "collaboration",
        icon: FiMessageSquare,
        color: "pink",
        type: "Collaboration",
        keywords: [
            "collaboration",
            "team",
            "workspace",
            "communication",
            "community",
            "discussion"
        ]
    },

    {
        id: "COM-003",
        title: "Send a Request",
        category: "communication",
        description:
            "Interactive submission form for sending user requests, feedback and support inquiries through the platform.",
        sectionId: "send-form",
        icon: FiArrowUpRight,
        color: "cyan",
        type: "Request Form",
        keywords: [
            "form",
            "request",
            "send",
            "feedback",
            "support",
            "ticket"
        ]
    },

    {
        id: "INT-001",
        title: "Integration Hub",
        category: "integration",
        description:
            "Integration workspace connecting information services, application modules and external system components.",
        sectionId: "integration-hub",
        icon: FiLink,
        color: "violet",
        type: "Integration",
        keywords: [
            "integration",
            "hub",
            "services",
            "connection",
            "modules",
            "interoperability"
        ]
    },

    {
        id: "INT-002",
        title: "MongoDB Data Layer",
        category: "integration",
        description:
            "Technical overview of the database layer used to store platform information through MongoDB and Mongoose.",
        sectionId: "documentation",
        icon: FiDatabase,
        color: "emerald",
        type: "Database",
        keywords: [
            "mongodb",
            "mongoose",
            "database",
            "storage",
            "collections",
            "backend"
        ]
    },

    {
        id: "INT-003",
        title: "Node.js & Express Backend",
        category: "integration",
        description:
            "Server-side application architecture responsible for processing requests, routing API operations and communicating with the database.",
        sectionId: "documentation",
        icon: FiServer,
        color: "cyan",
        type: "Backend",
        keywords: [
            "node",
            "node.js",
            "express",
            "backend",
            "server",
            "api",
            "rest"
        ]
    },

    {
        id: "VIS-001",
        title: "OpenGL 3D Visualization",
        category: "visualization",
        description:
            "Three-dimensional visualization module demonstrating interactive graphical representations of information system components.",
        sectionId: "opengl",
        icon: FiBox,
        color: "pink",
        type: "3D Graphics",
        keywords: [
            "opengl",
            "3d",
            "graphics",
            "visualization",
            "rendering",
            "scene",
            "neural"
        ]
    },

    {
        id: "VIS-002",
        title: "Neural Network Visualization",
        category: "visualization",
        description:
            "Explore the visual representation of connected nodes, information flows and neural-inspired system structures.",
        sectionId: "opengl",
        icon: FiCpu,
        color: "violet",
        type: "Visual Model",
        keywords: [
            "neural",
            "network",
            "nodes",
            "connections",
            "opengl",
            "3d",
            "visual"
        ]
    },

    {
        id: "SYS-001",
        title: "Platform Updates",
        category: "documentation",
        description:
            "Review platform development updates, module improvements and information about application changes.",
        sectionId: "updates",
        icon: FiRefreshCw,
        color: "blue",
        type: "Updates",
        keywords: [
            "updates",
            "version",
            "release",
            "changes",
            "development"
        ]
    }
];

const normalizeText = (value) => {
    return String(value || "").toLowerCase().trim();
};


const getCategoryLabel = (categoryKey) => {
    const category = SEARCH_CATEGORIES.find((item) => item.key === categoryKey);

    return category ? category.label : categoryKey;
};


const getSearchScore = (item, query) => {
    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery) {
        return 1;
    }

    const title = normalizeText(item.title);
    const description = normalizeText(item.description);
    const id = normalizeText(item.id);
    const type = normalizeText(item.type);
    const category = normalizeText(getCategoryLabel(item.category));

    const keywords = normalizeText(item.keywords.join(" "));

    const searchableText = [
        title,
        description,
        id,
        type,
        category,
        keywords
    ].join(" ");

    const terms = normalizedQuery.split(/\s+/).filter(Boolean);

    const matchesAllTerms = terms.every((term) => searchableText.includes(term));

    if (!matchesAllTerms) {
        return 0;
    }

    let score = 1;

    if (title === normalizedQuery) {
        score += 100;
    }

    if (title.includes(normalizedQuery)) {
        score += 40;
    }

    if (id === normalizedQuery) {
        score += 100;
    }

    if (keywords.includes(normalizedQuery)) {
        score += 20;
    }

    if (description.includes(normalizedQuery)) {
        score += 10;
    }

    terms.forEach((term) => {
        if (title.includes(term)) {
            score += 8;
        }

        if (keywords.includes(term)) {
            score += 4;
        }
    });

    return score;
};


const highlightText = (value, query) => {
    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery) {
        return value;
    }

    const escapedTerms = normalizedQuery
        .split(/\s+/)
        .filter(Boolean)
        .map((term) =>
            term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        );

    if (escapedTerms.length === 0) {
        return value;
    }

    const expression = new RegExp(
        `(${escapedTerms.join("|")})`,
        "gi"
    );

    const parts = value.split(expression);

    return parts.map((part, index) => {
        const isMatch = normalizedQuery.split(/\s+/).some((term) => normalizeText(part) === term);

        if (isMatch) {
            return (
                <mark key={index} className="rounded bg-cyan-400/15 px-0.5 text-cyan-200">
                    {part}
                </mark>
            );
        }

        return (
            <React.Fragment key={index}>
                {part}
            </React.Fragment>
        );
    });
};

const SearchBackground = () => {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            <div className="absolute -left-40 top-16 h-[480px] w-[480px] rounded-full bg-violet-600/15 blur-[130px]" />

            <div className="absolute -right-40 top-52 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]" />

            <div className="absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-fuchsia-600/10 blur-[140px]" />

            <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />

            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
        </div>
    );
};

const SearchResultCard = ({item, query, index, onSelect}) => {
    const Icon = item.icon;

    const colors = SEARCH_COLORS[item.color] || SEARCH_COLORS.violet;

    return (
        <button
            type="button"
            onClick={() => onSelect(item)}
            className={`
                group relative w-full overflow-hidden
                rounded-2xl border border-white/[0.08]
                bg-[#101020]/90 p-5 text-left
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-[#17162b]
                hover:shadow-[0_8px_35px_rgba(108,99,255,0.12)]
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-violet-400
                md:p-6
                ${colors.hover}
            `}
        >
            <div
                className={`
                    absolute inset-y-0 left-0 w-1
                    bg-gradient-to-b ${colors.line}
                    opacity-0 transition-opacity
                    group-hover:opacity-100
                `}
            />

            <div className="flex items-start gap-4 md:gap-5">
                <div
                    className={`
                        flex h-12 w-12 shrink-0
                        items-center justify-center
                        rounded-2xl border
                        transition-transform duration-300
                        group-hover:scale-110
                        md:h-14 md:w-14
                        ${colors.background}
                        ${colors.border}
                        ${colors.icon}
                    `}
                >
                    <Icon className="text-xl md:text-2xl" />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-bold tracking-wider text-slate-500">
                            {item.id}
                        </span>

                        <span className={`
                                rounded-md border px-2 py-1
                                text-[10px] font-semibold
                                uppercase tracking-wider
                                ${colors.badge}
                            `}
                        >
                            {item.type}
                        </span>
                    </div>

                    <h3 className="text-lg font-bold leading-snug text-slate-100 transition-colors group-hover:text-violet-200 md:text-xl">
                        {highlightText(item.title, query)}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        {highlightText(item.description, query)}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        <FiLayers className="text-xs text-slate-500" />

                        <span className="text-xs text-slate-500">
                            {getCategoryLabel(item.category)}
                        </span>
                    </div>
                </div>

                <div className="hidden shrink-0 flex-col items-end gap-4 sm:flex">
                    <span className="font-mono text-[10px] text-slate-600">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition group-hover:border-violet-400/40 group-hover:bg-violet-500/10 group-hover:text-violet-300">
                        <FiArrowUpRight className="text-lg" />
                    </span>
                </div>
            </div>
        </button>
    );
};

const ModulePreview = ({item, onClose, onNavigate}) => {
    const closeButtonRef = useRef(null);

    const Icon = item.icon;

    const colors = SEARCH_COLORS[item.color] || SEARCH_COLORS.violet;

    useEffect(() => {
        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        closeButtonRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;

            if (previousFocus instanceof HTMLElement) {
                previousFocus.focus();
            }
        };
    }, []);

    const handleModalKeyDown = (event) => {
        if (event.key === "Escape") {
            event.stopPropagation();
            onClose();
        }

        if (event.key === "Tab") {
            const focusable = event.currentTarget.querySelectorAll("button:not([disabled])");

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
            }
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md" onClick={onClose}>
            <div role="dialog" aria-modal="true" aria-labelledby="brainwave-search-preview-title" onClick={(event) => event.stopPropagation()} onKeyDown={handleModalKeyDown} className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-violet-400/25 bg-[#101020] p-6 shadow-[0_0_70px_rgba(108,99,255,0.18)] md:p-8">

                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/10 blur-[70px]" />

                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${colors.line}`} />

                <div className="relative">
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <FiCrosshair className="text-violet-400" />

                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-violet-300">
                                Module preview
                            </span>
                        </div>

                        <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close module preview" className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-pink-400/40 hover:text-pink-300">
                            <FiX className="text-lg" />
                        </button>
                    </div>

                    <div
                        className={`
                            mb-5 flex h-16 w-16
                            items-center justify-center
                            rounded-2xl border
                            ${colors.background}
                            ${colors.border}
                            ${colors.icon}
                        `}
                    >
                        <Icon className="text-3xl" />
                    </div>

                    <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-slate-500">
                            {item.id}
                        </span>

                        <span className={`rounded-lg border px-2.5 py-1 text-xs ${colors.badge}`}>
                            {item.type}
                        </span>
                    </div>

                    <h3 id="brainwave-search-preview-title" className="text-2xl font-black tracking-tight text-white md:text-3xl">
                        {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                        {item.description}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-white/[0.08] bg-[#0a0a16] p-4">
                            <div className="flex items-center gap-2 text-slate-500">
                                <FiLayers />

                                <span className="text-xs">
                                    Category
                                </span>
                            </div>

                            <p className="mt-2 text-sm font-semibold text-violet-300">
                                {getCategoryLabel(item.category)}
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/[0.08] bg-[#0a0a16] p-4">
                            <div className="flex items-center gap-2 text-slate-500">
                                <FiHash />

                                <span className="text-xs">
                                    Index identifier
                                </span>
                            </div>

                            <p className="mt-2 font-mono text-sm font-semibold text-cyan-300">
                                {item.id}
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#0a0a16] p-4">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Related keywords
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {item.keywords.map((keyword) => (
                                <span key={keyword} className="rounded-lg border border-violet-400/15 bg-violet-500/[0.06] px-2.5 py-1 text-xs text-violet-300">
                                    {keyword}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <button type="button" onClick={onClose} className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.07]">
                            Close
                        </button>

                        <button type="button" onClick={() => onNavigate(item)} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6c63ff] to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-[0_0_22px_rgba(108,99,255,0.25)] transition hover:brightness-110">
                            Open module
                            <FiArrowRight />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const GlobalSearchApp = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [activeResultItem, setActiveResultItem] = useState(null);
    const [recentSearches, setRecentSearches] = useState([]);

    const searchInputRef = useRef(null);

    const categories = useMemo(() => {
        return SEARCH_CATEGORIES.map((category) => ({
            ...category,

            count: SEARCH_INDEX.filter((item) => category.key === "all" || item.category === category.key).length
        }));
    }, []);

    const searchResults = useMemo(() => {
        return SEARCH_INDEX
            .filter((item) => {
                return (selectedCategory === "all" || item.category === selectedCategory);
            })
            .map((item) => ({
                ...item,
                score: getSearchScore(item, searchQuery)
            })).filter((item) => item.score > 0).sort((a, b) => b.score - a.score);
    }, [searchQuery, selectedCategory]);

    const moduleCount = SEARCH_INDEX.length;

    const categoryCount = SEARCH_CATEGORIES.length - 1;

    const hasQuery = searchQuery.trim().length > 0;

    const saveRecentSearch = (value) => {
        const query = value.trim();

        if (!query) {
            return;
        }

        setRecentSearches((previous) => [
            query,
            ...previous.filter(
                (item) => normalizeText(item) !== normalizeText(query)
            )
        ].slice(0, 5));
    };

    const resetSearch = () => {
        setSearchQuery("");
        setSelectedCategory("all");
        setActiveResultItem(null);

        searchInputRef.current?.focus();
    };

    const selectResult = (item) => {
        saveRecentSearch(searchQuery);
        setActiveResultItem(item);
    };

    const navigateToModule = (item) => {
        const target = document.getElementById(item.sectionId);

        if (target) {
            setActiveResultItem(null);

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            window.history.replaceState(
                null,
                "",
                `#${item.sectionId}`
            );
        } else {
            window.location.hash = item.sectionId;
            setActiveResultItem(null);
        }
    };

    useEffect(() => {
        const handleKeyDown = (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();

                setActiveResultItem(null);

                searchInputRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                searchInputRef.current?.focus({
                    preventScroll: true
                });
            }

            if (event.key === "Escape") {
                setActiveResultItem(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const quickSearches = [
        "Telemetry",
        "OpenGL",
        "MongoDB",
        "Administration",
        "Integration"
    ];

    const infrastructure = [
        {
            icon: FiZap,
            title: "Instant Search",
            description:
                "Search indexed Brainwave modules using live filtering, keyword matching and relevance-based result ordering.",
            color: "cyan"
        },
        {
            icon: FiLayers,
            title: "Unified Module Index",
            description:
                "Discover documentation, analytics, telemetry, administration and visualization modules from a single interface.",
            color: "violet"
        },
        {
            icon: FiCrosshair,
            title: "Module Navigation",
            description:
                "Inspect indexed module information and navigate directly to the corresponding platform section.",
            color: "pink"
        }
    ];

    return (
        <section id="global-search-suite" className="relative min-h-screen overflow-hidden bg-[#080812] px-4 pb-20 pt-24 text-white sm:px-6 md:pt-32 lg:px-10">
            <SearchBackground />

            <div className="relative z-10 mx-auto max-w-7xl">

                <header className="relative mb-8 overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-[#17132e] via-[#101020] to-[#0c1523] p-6 md:p-10">
                    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 hidden h-64 w-64 items-center justify-center rounded-full border border-violet-400/10 lg:flex">
                        <div className="flex h-48 w-48 items-center justify-center rounded-full border border-cyan-400/15">
                            <div className="flex h-32 w-32 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/[0.04]">
                                <FiSearch className="text-5xl text-violet-400/40" />
                            </div>
                        </div>
                    </div>

                    <div className="relative max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1.5">
                            <FiCommand className="text-violet-300" />

                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-200">
                                Brainwave Discovery System
                            </span>
                        </div>

                        <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                            Global Search

                            <span className="mt-1 block bg-gradient-to-r from-cyan-300 via-[#8b7dff] to-pink-400 bg-clip-text text-transparent">
                                Information Discovery
                            </span>
                        </h1>

                        <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 md:text-base md:leading-8">
                            Explore the Brainwave information system
                            through a unified search interface connecting
                            documentation, analytics, telemetry,
                            administration, integrations and 3D visualization.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] px-3 py-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                    <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                                </span>

                                <span className="text-xs font-medium text-emerald-300">
                                    Search engine ready
                                </span>
                            </span>

                            <span className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-500/[0.06] px-3 py-2 text-xs text-cyan-300">
                                <FiDatabase />
                                Local module index
                            </span>
                        </div>
                    </div>
                </header>

                <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                        {
                            label: "Indexed modules",
                            value: moduleCount,
                            icon: FiLayers,
                            color: "violet"
                        },
                        {
                            label: "Categories",
                            value: categoryCount,
                            icon: FiGrid,
                            color: "cyan"
                        },
                        {
                            label: "Matching results",
                            value: searchResults.length,
                            icon: FiSearch,
                            color: "pink"
                        },
                        {
                            label: "Search mode",
                            value: "Live",
                            icon: FiZap,
                            color: "emerald"
                        }
                    ].map((stat) => {
                        const Icon = stat.icon;
                        const colors = SEARCH_COLORS[stat.color];

                        return (
                            <div key={stat.label} className="rounded-2xl border border-white/[0.08] bg-[#101020]/85 p-4 md:p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs text-slate-400">
                                        {stat.label}
                                    </span>

                                    <div
                                        className={`
                                            flex h-8 w-8 items-center
                                            justify-center rounded-lg
                                            border
                                            ${colors.background}
                                            ${colors.border}
                                            ${colors.icon}
                                        `}
                                    >
                                        <Icon />
                                    </div>
                                </div>

                                <p className="mt-3 text-2xl font-black tracking-tight text-white md:text-3xl">
                                    {stat.value}
                                </p>
                            </div>
                        );
                    })}
                </div>

                <div className="mb-8 rounded-3xl border border-violet-400/20 bg-[#101020]/95 p-4 shadow-[0_0_35px_rgba(108,99,255,0.08)] md:p-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <label htmlFor="global-search-input" className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                            <FiSearch className="text-violet-400" />
                            Search platform modules
                        </label>

                        <div className="hidden items-center gap-2 sm:flex">
                            <FiCommand className="text-slate-500" />

                            <kbd className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-slate-400">
                                Ctrl / Cmd + K
                            </kbd>
                        </div>
                    </div>

                    <div className="group relative">
                        <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-cyan-500/40 via-violet-500/40 to-pink-500/40 opacity-50 blur-sm transition group-focus-within:opacity-100" />

                        <div className="relative flex items-center gap-3 rounded-2xl border border-violet-400/30 bg-[#0a0a17] px-4 transition focus-within:border-violet-300/60 md:px-5">
                            <FiSearch className="shrink-0 text-xl text-violet-300 md:text-2xl" />

                            <input
                                ref={searchInputRef}
                                id="global-search-input"
                                type="search"
                                value={searchQuery}
                                autoComplete="off"
                                placeholder="Search modules, telemetry, OpenGL..."
                                onChange={(event) =>
                                    setSearchQuery(event.target.value)
                                }
                                onKeyDown={(event) => {
                                    if (event.key === "Enter") {
                                        saveRecentSearch(searchQuery);

                                        if (searchResults.length === 1) {
                                            setActiveResultItem(searchResults[0]);
                                        }
                                    }
                                }}
                                className="min-w-0 flex-1 bg-transparent py-5 text-sm text-white outline-none placeholder:text-slate-600 [&::-webkit-search-cancel-button]:hidden md:py-6 md:text-base"
                            />

                            {searchQuery ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery("");
                                        searchInputRef.current?.focus();
                                    }}
                                    aria-label="Clear search query"
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-pink-400/40 hover:text-pink-300"
                                >
                                    <FiX />
                                </button>
                            ) : (
                                <FiCornerDownLeft className="hidden text-slate-600 sm:block" />
                            )}
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                        <span className="mr-1 text-xs text-slate-500">
                            Quick search:
                        </span>

                        {quickSearches.map((term) => (
                            <button
                                key={term}
                                type="button"
                                onClick={() => {
                                    setSearchQuery(term);
                                    setSelectedCategory("all");
                                    saveRecentSearch(term);
                                }}
                                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-200"
                            >
                                {term}
                            </button>
                        ))}
                    </div>

                    {recentSearches.length > 0 && (
                        <div className="mt-5 border-t border-white/[0.06] pt-4">
                            <div className="mb-3 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2 text-xs text-slate-400">
                                    <FiClock />
                                    Recent searches
                                </div>

                                <button type="button" onClick={() => setRecentSearches([])} className="text-xs text-slate-500 transition hover:text-pink-300">
                                    Clear history
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {recentSearches.map((term) => (
                                    <button
                                        key={term}
                                        type="button"
                                        onClick={() => {
                                            setSearchQuery(term);
                                            setSelectedCategory("all");
                                        }}
                                        className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40"
                                    >
                                        <FiClock className="text-slate-500" />
                                        {term}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mb-8">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="h-5 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-violet-500" />

                        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-slate-300">
                            <FiFilter className="text-violet-400" />
                            Module categories
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        {categories.map((category) => {
                            const Icon = category.icon;

                            const isActive = selectedCategory === category.key;

                            return (
                                <button
                                    key={category.key}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() =>
                                        setSelectedCategory(category.key)
                                    }
                                    className={`
                                        inline-flex items-center gap-2
                                        rounded-xl border px-3.5 py-2.5
                                        text-xs font-semibold
                                        transition-all duration-300
                                        ${isActive ? "border-violet-400/50 bg-violet-500/15 text-violet-200 shadow-[0_0_18px_rgba(108,99,255,0.12)]" : "border-white/[0.08] bg-[#101020] text-slate-400 hover:border-cyan-400/30 hover:text-cyan-200"}
                                    `}
                                >
                                    <Icon
                                        className={
                                            isActive ? "text-violet-300" : "text-slate-500"
                                        }
                                    />

                                    {category.label}

                                    <span
                                        className={`
                                            rounded-md px-1.5 py-0.5
                                            font-mono text-[10px]
                                            ${
                                            isActive ? "bg-violet-400/15 text-violet-200" : "bg-white/[0.05] text-slate-500"
                                        }
                                        `}
                                    >
                                        {category.count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mb-12">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <div className="mb-2 flex items-center gap-2">
                                <FiCrosshair className="text-cyan-400" />

                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                                    Search output
                                </span>
                            </div>

                            <h2 className="text-2xl font-black tracking-tight text-white">
                                {hasQuery ? "Search Results" : "Indexed Modules"}
                            </h2>
                        </div>

                        <div className="flex items-center gap-3">
                            <span aria-live="polite" className="rounded-xl border border-cyan-400/20 bg-cyan-500/[0.06] px-3 py-2 font-mono text-xs text-cyan-300">
                                {searchResults.length} / {moduleCount} results
                            </span>

                            {(hasQuery || selectedCategory !== "all") && (
                                <button type="button" onClick={resetSearch} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-400 transition hover:border-violet-400/30 hover:text-violet-300">
                                    <FiRefreshCw />
                                    Reset
                                </button>
                            )}
                        </div>
                    </div>

                    {searchResults.length > 0 ? (
                        <div className="space-y-3">
                            {searchResults.map((item, index) => (
                                <SearchResultCard
                                    key={item.id}
                                    item={item}
                                    index={index}
                                    query={searchQuery}
                                    onSelect={selectResult}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-violet-400/20 bg-[#101020] px-6 py-14 text-center">
                            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                                <FiSearch className="text-3xl" />
                            </div>

                            <h3 className="text-xl font-bold text-white">
                                No matching modules
                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">
                                No indexed modules match the current query
                                and category. Try another keyword or reset
                                the search filters.
                            </p>

                            <button type="button" onClick={resetSearch} className="mt-6 inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/20">
                                <FiRefreshCw />
                                Reset search
                            </button>
                        </div>
                    )}
                </div>

                <div className="mb-5">
                    <div className="mb-2 flex items-center gap-2">
                        <FiCpu className="text-violet-400" />

                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-violet-300">
                            Search architecture
                        </span>
                    </div>

                    <h2 className="text-2xl font-black tracking-tight">
                        Search Engine Components
                    </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {infrastructure.map((feature) => {
                        const Icon = feature.icon;
                        const colors = SEARCH_COLORS[feature.color];

                        return (
                            <article
                                key={feature.title}
                                className={`
                                    group relative overflow-hidden
                                    rounded-2xl border border-white/[0.08]
                                    bg-[#101020]/90 p-6
                                    transition-all duration-300
                                    hover:-translate-y-1
                                    ${colors.hover}
                                `}
                            >
                                <div
                                    className={`
                                        absolute inset-x-0 top-0 h-px
                                        bg-gradient-to-r ${colors.line}
                                        opacity-60
                                    `}
                                />

                                <div
                                    className={`
                                        mb-5 flex h-12 w-12
                                        items-center justify-center
                                        rounded-2xl border
                                        transition-transform
                                        group-hover:scale-110
                                        ${colors.background}
                                        ${colors.border}
                                        ${colors.icon}
                                    `}
                                >
                                    <Icon className="text-xl" />
                                </div>

                                <h3 className="text-lg font-bold text-white">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-400">
                                    {feature.description}
                                </p>
                            </article>
                        );
                    })}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        <FiCpu className="text-violet-400" />

                        Brainwave Search Core

                        <span className="text-slate-700">/</span>

                        v3.0
                    </div>

                    <div className="flex items-center gap-2 text-xs text-emerald-300">
                        <FiCheckCircle />
                        Local index available
                    </div>
                </div>

            </div>

            {activeResultItem && (
                <ModulePreview
                    item={activeResultItem}
                    onClose={() => setActiveResultItem(null)}
                    onNavigate={navigateToModule}
                />
            )}

        </section>
    );
};

export default GlobalSearchApp;