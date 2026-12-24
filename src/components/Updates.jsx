import React, { useMemo, useState } from "react";

import {
    FaRocket,
    FaSearch,
    FaHistory,
    FaCode,
    FaCube,
    FaLayerGroup,
    FaCalendarAlt,
    FaCheckCircle,
    FaChevronDown,
    FaArrowRight,
    FaDownload,
    FaFilter,
    FaTimes,
    FaPalette,
    FaFont,
    FaRobot,
    FaBolt,
    FaServer,
    FaDatabase,
    FaChartLine,
    FaStream,
    FaProjectDiagram,
    FaTag,
    FaDesktop,
    FaListUl,
    FaTerminal,
    FaSortAmountDown,
    FaFileAlt,
    FaMicrochip,
    FaEye,
    FaSlidersH,
} from "react-icons/fa";

import Section from "./Section";

const CURRENT_VERSION = "2.4.0";

const releaseUpdates = [
    {
        id: 1,
        title: "Platform Design System",
        description: "A unified visual system for interactive controls, interface components and application feedback.",
        type: "design",
        version: "2.4.0",
        date: "August 2026",
        dateSort: "2026-08-01",
        status: "Released",
        isNew: true,
        details: [
            "Unified gradient buttons and interactive controls",
            "Improved hover and keyboard focus states",
            "Consistent violet and cyan interface accents",
            "Refined component spacing and visual hierarchy",
        ],
    },
    {
        id: 2,
        title: "Responsive Interface Architecture",
        description: "Improved application layouts with adaptive component dimensions and consistent content organization.",
        type: "layout",
        version: "2.4.0",
        date: "August 2026",
        dateSort: "2026-08-01",
        status: "Released",
        isNew: true,
        details: [
            "Responsive dashboard grid structure",
            "Improved mobile navigation layouts",
            "Consistent application section spacing",
            "Adaptive content presentation",
        ],
    },
    {
        id: 3,
        title: "Typography and Readability",
        description: "A refined typography system improves the presentation of technical information and analytical content.",
        type: "text",
        version: "2.3.0",
        date: "July 2026",
        dateSort: "2026-07-01",
        status: "Released",
        isNew: false,
        details: [
            "Updated heading hierarchy",
            "Improved text contrast",
            "Consistent technical metadata labels",
        ],
    },
    {
        id: 4,
        title: "Application Interface Redesign",
        description: "Brainwave application sections were reorganized around a unified dark interface and modular component structure.",
        type: "design",
        version: "2.3.0",
        date: "July 2026",
        dateSort: "2026-07-01",
        status: "Released",
        isNew: false,
        details: [
            "Unified visual component library",
            "Updated application color system",
            "Improved navigation between modules",
        ],
    },
    {
        id: 5,
        title: "Advanced User Administration",
        description: "Administration tools provide improved account management, role filtering and account status inspection.",
        type: "feature",
        version: "2.1.0",
        date: "June 2026",
        dateSort: "2026-06-01",
        status: "Released",
        isNew: false,
        details: [
            "Role-based user filtering",
            "Account status inspection",
            "Improved administration workflow",
            "Structured account information",
        ],
    },
    {
        id: 6,
        title: "AI Model Center",
        description: "A centralized workspace for presenting artificial intelligence model information and platform capabilities.",
        type: "ai",
        version: "2.0.0",
        date: "June 2026",
        dateSort: "2026-06-01",
        status: "Released",
        isNew: false,
        details: [
            "AI model information interface",
            "Centralized model overview",
            "Modular presentation of AI capabilities",
        ],
    },
    {
        id: 7,
        title: "Platform Module Expansion",
        description: "Additional application sections extend the modular structure of the Brainwave platform.",
        type: "layout",
        version: "2.0.0",
        date: "September 2026",
        dateSort: "2026-09-01",
        status: "Released",
        isNew: false,
        details: [
            "Additional application modules",
            "Expanded navigation structure",
            "Improved section organization",
        ],
    },
    {
        id: 8,
        title: "Neural User Telemetry",
        description: "A multi-user telemetry dashboard for inspecting user profiles, signal metrics and neural node status.",
        type: "telemetry",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "User telemetry dashboard",
            "Signal metrics visualization",
            "Neural node status monitoring",
            "Multi-user telemetry presentation",
        ],
    },
    {
        id: 9,
        title: "3D OpenGL Visualization",
        description: "A C++ OpenGL visualization component supporting interactive three-dimensional neural model rendering.",
        type: "visualization",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "OpenGL rendering component",
            "Interactive 3D model visualization",
            "C++ desktop application integration",
            "Camera and scene navigation",
        ],
    },
    {
        id: 10,
        title: "Updated Color System",
        description: "A refreshed color palette introduces consistent accents and improved contrast throughout the platform.",
        type: "design",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "Updated violet and cyan color palette",
            "Improved interface contrast",
            "Unified visual accents",
        ],
    },
    {
        id: 11,
        title: "Expanded User Directory",
        description: "The user directory provides additional profiles and an improved presentation of account information.",
        type: "feature",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "Expanded user directory",
            "Improved account information cards",
            "Updated profile presentation",
        ],
    },
    {
        id: 12,
        title: "Telemetry Monitoring Workstation",
        description: "A documented desktop monitoring module for synthetic signal generation, smoothing and anomaly inspection.",
        type: "telemetry",
        version: "2.4.0",
        date: "November 2026",
        dateSort: "2026-11-01",
        status: "Released",
        isNew: true,
        details: [
            "Synthetic telemetry signal generation",
            "EMA-based signal smoothing",
            "Threshold-based anomaly detection",
            "Monitoring console and report export",
        ],
    },
    {
        id: 13,
        title: "Integration Hub",
        description: "A centralized interface documenting application modules, backend services and visualization integration.",
        type: "integration",
        version: "2.4.0",
        date: "November 2026",
        dateSort: "2026-11-01",
        status: "Released",
        isNew: true,
        details: [
            "Application module overview",
            "Backend service documentation",
            "Database integration overview",
            "Desktop visualization architecture",
        ],
    },
];

const categoryConfig = {
    design: {
        label: "Design",
        icon: FaPalette,
        color: "text-pink-300",
        bg: "bg-pink-500/10",
        border: "border-pink-400/25",
        dot: "bg-pink-400",
        bar: "bg-pink-400",
    },

    layout: {
        label: "Architecture",
        icon: FaLayerGroup,
        color: "text-emerald-300",
        bg: "bg-emerald-500/10",
        border: "border-emerald-400/25",
        dot: "bg-emerald-400",
        bar: "bg-emerald-400",
    },

    feature: {
        label: "Features",
        icon: FaCode,
        color: "text-cyan-300",
        bg: "bg-cyan-500/10",
        border: "border-cyan-400/25",
        dot: "bg-cyan-400",
        bar: "bg-cyan-400",
    },

    ai: {
        label: "AI",
        icon: FaRobot,
        color: "text-violet-300",
        bg: "bg-violet-500/10",
        border: "border-violet-400/25",
        dot: "bg-violet-400",
        bar: "bg-violet-400",
    },

    text: {
        label: "Typography",
        icon: FaFont,
        color: "text-amber-300",
        bg: "bg-amber-500/10",
        border: "border-amber-400/25",
        dot: "bg-amber-400",
        bar: "bg-amber-400",
    },

    telemetry: {
        label: "Telemetry",
        icon: FaChartLine,
        color: "text-blue-300",
        bg: "bg-blue-500/10",
        border: "border-blue-400/25",
        dot: "bg-blue-400",
        bar: "bg-blue-400",
    },

    visualization: {
        label: "3D Visualization",
        icon: FaCube,
        color: "text-indigo-300",
        bg: "bg-indigo-500/10",
        border: "border-indigo-400/25",
        dot: "bg-indigo-400",
        bar: "bg-indigo-400",
    },

    integration: {
        label: "Integration",
        icon: FaProjectDiagram,
        color: "text-teal-300",
        bg: "bg-teal-500/10",
        border: "border-teal-400/25",
        dot: "bg-teal-400",
        bar: "bg-teal-400",
    },
};

const categories = [
    { value: "all", label: "All categories" },
    ...Object.entries(categoryConfig).map(([value, config]) => ({
        value,
        label: config.label,
    })),
];

const sortOptions = [
    { value: "newest", label: "Newest first" },
    { value: "oldest", label: "Oldest first" },
    { value: "title", label: "Title A–Z" },
];

const compareNewest = (a, b) =>
    b.dateSort.localeCompare(a.dateSort) || b.id - a.id;

const scrollToHistory = () => {
    document.getElementById("release-history")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
};

const ReleaseOrb = () => (
    <div aria-hidden="true" className="relative mx-auto flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">

        <div className="absolute inset-0 rounded-full border border-violet-400/15" />

        <div className="absolute inset-4 rounded-full border border-dashed border-cyan-400/25" />

        <div className="absolute inset-8 rounded-full border border-violet-400/25" />

        <div className="absolute inset-12 rounded-full border border-pink-400/15" />

        <div className="absolute inset-12 rounded-full bg-violet-500/20 blur-2xl" />

        <div className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-violet-400/25 to-transparent" />

        <div className="absolute left-1/2 top-1/2 h-full w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent" />

        <div className="absolute left-[15%] top-[22%] h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_15px_rgba(103,232,249,0.8)]" />

        <div className="absolute bottom-[16%] right-[20%] h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.8)]" />

        <div className="absolute right-[6%] top-[45%] h-1.5 w-1.5 rounded-full bg-violet-300" />

        <div className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-violet-300/30 bg-gradient-to-br from-violet-500/30 via-[#19152e] to-cyan-500/15 shadow-[0_0_45px_rgba(139,92,246,0.18)]">
            <FaCube className="text-4xl text-violet-200" />
        </div>

        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-md border border-violet-400/20 bg-[#0b0b19] px-3 py-1.5 font-mono text-[9px] tracking-widest text-cyan-300">
            BW / RELEASE
        </div>
    </div>
);

const MetricCard = ({icon: Icon, label, value, description, color, background}) => (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101321] p-5 transition duration-300 hover:border-violet-400/35">
        <div className="flex items-start justify-between gap-3">
            <div>
                <p className="text-xs font-semibold text-slate-400">
                    {label}
                </p>

                <p className="mt-3 text-3xl font-black tracking-tight text-white">
                    {value}
                </p>
            </div>

            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${background} ${color}`}>
                <Icon className="text-lg" />
            </div>
        </div>

        <div className="mt-5 h-px bg-gradient-to-r from-violet-500/35 to-transparent" />

        <p className="mt-3 text-xs leading-5 text-slate-500">
            {description}
        </p>
    </article>
);

const ReleaseTimelineItem = ({item, expanded, onToggle}) => {
    const config = categoryConfig[item.type] || categoryConfig.feature;
    const Icon = config.icon;

    return (
        <article className="relative pl-8 sm:pl-12">

            <div className={`absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border ${config.border} bg-[#0b0d19] sm:left-1 sm:h-8 sm:w-8`}>
                <span className={`h-2 w-2 rounded-full ${config.dot}`} />
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101321] transition-colors duration-300 hover:border-violet-400/30">
                <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold ${config.bg} ${config.border} ${config.color}`}>
                                <Icon />
                                {config.label}
                            </span>

                            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300">
                                v{item.version}
                            </span>

                            {item.isNew && (
                                <span className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-300">
                                    Recent
                                </span>
                            )}
                        </div>

                        <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                            <FaCalendarAlt />
                            {item.date}
                        </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold tracking-tight text-white">
                        {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                        {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300">
                            <FaCheckCircle />
                            {item.status}
                        </span>

                        <button type="button" onClick={onToggle} aria-expanded={expanded} aria-controls={`release-details-${item.id}`} className="inline-flex items-center gap-2 rounded-lg border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/20">
                            {expanded ? "Hide details" : "Technical details"}

                            <FaChevronDown
                                className={`text-[10px] transition-transform duration-200 ${
                                    expanded ? "rotate-180" : ""
                                }`}
                            />
                        </button>
                    </div>

                    {expanded && (

                        <div id={`release-details-${item.id}`} className="mt-5 rounded-xl border border-white/10 bg-[#090c17] p-4 sm:p-5">
                            <div className="mb-4 flex items-center gap-2">
                                <FaListUl className="text-violet-400" />

                                <h4 className="text-sm font-bold text-white">
                                    Documented changes
                                </h4>
                            </div>

                            <ul className="space-y-3">
                                {item.details.map((detail, index) => (
                                    <li key={`${item.id}-${index}`} className="flex items-start gap-3 text-sm leading-6 text-slate-400">
                                        <FaCheckCircle className="mt-1.5 shrink-0 text-xs text-cyan-400" />

                                        <span>{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
};

const Updates = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sortOrder, setSortOrder] = useState("newest");
    const [recentOnly, setRecentOnly] = useState(false);
    const [expandedIds, setExpandedIds] = useState([]);
    const [featuredExpanded, setFeaturedExpanded] = useState(false);

    const latestUpdate = useMemo(
        () => [...releaseUpdates].sort(compareNewest)[0],
        []
    );

    const statistics = useMemo(() => {
        const total = releaseUpdates.length;

        const released = releaseUpdates.filter((item) => item.status === "Released").length;

        const recent = releaseUpdates.filter((item) => item.isNew).length;

        const versions = new Set(releaseUpdates.map((item) => item.version)).size;

        const distribution = Object.entries(categoryConfig)
            .map(([key, config]) => {
                const count = releaseUpdates.filter(
                    (item) => item.type === key
                ).length;

                return {
                    key,
                    ...config,
                    count,
                    percentage: total ? Math.round((count / total) * 100) : 0,
                };
            })
            .filter((item) => item.count > 0)
            .sort((a, b) => b.count - a.count);

        return {
            total,
            released,
            recent,
            versions,
            distribution,
        };
    }, []);

    const filteredUpdates = useMemo(() => {
        const query = search.trim().toLowerCase();

        const result = releaseUpdates.filter((item) => {
            const searchableText = [
                item.title,
                item.description,
                item.version,
                item.date,
                item.status,
                item.type,
                categoryConfig[item.type]?.label || "",
                ...item.details,
            ]
                .join(" ")
                .toLowerCase();

            return (
                searchableText.includes(query) &&
                (category === "all" || item.type === category) &&
                (!recentOnly || item.isNew)
            );
        });

        if (sortOrder === "oldest") {
            return result.sort(
                (a, b) =>
                    a.dateSort.localeCompare(b.dateSort) ||
                    a.id - b.id
            );
        }

        if (sortOrder === "title") {
            return result.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        return result.sort(compareNewest);
    }, [search, category, sortOrder, recentOnly]);

    const groupedUpdates = useMemo(() => {
        const groups = new Map();

        filteredUpdates.forEach((item) => {
            if (!groups.has(item.version)) {
                groups.set(item.version, []);
            }

            groups.get(item.version).push(item);
        });

        return Array.from(groups.entries());
    }, [filteredUpdates]);

    const hasFilters =
        search.trim() !== "" ||
        category !== "all" ||
        recentOnly ||
        sortOrder !== "newest";

    const resetFilters = () => {
        setSearch("");
        setCategory("all");
        setSortOrder("newest");
        setRecentOnly(false);
        setExpandedIds([]);
    };

    const toggleDetails = (id) => {
        setExpandedIds((previous) =>
            previous.includes(id)
                ? previous.filter((value) => value !== id)
                : [...previous, id]
        );
    };

    const showRecentUpdates = () => {
        setSearch("");
        setCategory("all");
        setSortOrder("newest");
        setRecentOnly(true);
        setExpandedIds([]);

        scrollToHistory();
    };

    const showAllUpdates = () => {
        resetFilters();
        scrollToHistory();
    };

    const exportUpdates = () => {
        if (filteredUpdates.length === 0) {
            return;
        }

        const headers = [
            "ID",
            "Title",
            "Description",
            "Category",
            "Version",
            "Date",
            "Status",
            "Recent",
            "Technical Details",
        ];

        const escapeCSV = (value) => {
            const text = String(value ?? "").replace(/"/g, '""');
            return `"${text}"`;
        };

        const rows = filteredUpdates.map((item) => [
            item.id,
            item.title,
            item.description,
            categoryConfig[item.type]?.label || item.type,
            item.version,
            item.date,
            item.status,
            item.isNew ? "Yes" : "No",
            item.details.join("; "),
        ]);

        const csvContent = [
            headers.map(escapeCSV).join(","),
            ...rows.map((row) => row.map(escapeCSV).join(",")),
        ].join("\n");

        const blob = new Blob(["\uFEFF", csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "brainwave-release-report.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    return (
        <Section id="Updates" className="relative min-h-screen overflow-hidden bg-[#080a15] px-4 py-20 text-white sm:px-6 lg:py-28">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[130px]" />

                <div className="absolute -right-40 top-[650px] h-[450px] w-[450px] rounded-full bg-cyan-500/[0.06] blur-[130px]" />

                <div className="absolute -left-40 top-[1800px] h-[400px] w-[400px] rounded-full bg-pink-500/[0.06] blur-[130px]" />

                <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:48px_48px]" />
            </div>

            <div className="relative mx-auto max-w-7xl">

                <header className="relative overflow-hidden rounded-[32px] border border-violet-400/20 bg-gradient-to-br from-[#18132e] via-[#101321] to-[#0b1220]">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-violet-500/10 blur-[90px]" />

                    <div className="relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_340px] lg:p-12">
                        <div>
                            <div className="mb-7 flex flex-wrap items-center gap-3">
                                <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-300">
                                    <FaMicrochip />
                                    Brainwave
                                </span>

                                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300">
                                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                    Release management
                                </span>
                            </div>

                            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-cyan-300">
                                Platform development / 01
                            </p>

                            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                Release{" "}
                                <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
                                    Intelligence
                                </span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                                A centralized workspace for monitoring
                                Brainwave development, documenting platform
                                releases and reviewing technical improvements
                                across telemetry, visualization and application
                                services.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <button type="button" onClick={showAllUpdates} className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-3.5 text-sm font-bold text-white transition hover:from-violet-500 hover:to-purple-500">
                                    <FaHistory />
                                    Release history
                                    <FaArrowRight className="text-xs" />
                                </button>

                                <button type="button" onClick={exportUpdates} disabled={filteredUpdates.length === 0} className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-40">
                                    <FaDownload />
                                    Export report
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col items-center">
                            <ReleaseOrb />

                            <div className="mt-4 text-center">
                                <p className="text-xs uppercase tracking-widest text-slate-400">
                                    Platform version
                                </p>

                                <p className="mt-2 font-mono text-3xl font-bold text-white">
                                    v{CURRENT_VERSION}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/15 px-6 py-4 sm:px-10">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <FaTerminal className="text-violet-400" />
                            Brainwave Development Console
                        </div>

                        <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                            <FaTag />
                            BW / RELEASES
                        </div>
                    </div>
                </header>

                <section className="mt-10">
                    <div className="mb-5 flex items-center gap-3">
                        <FaChartLine className="text-violet-400" />

                        <h2 className="text-xl font-bold">
                            Development overview
                        </h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <MetricCard
                            icon={FaStream}
                            label="Documented changes"
                            value={statistics.total}
                            description="Total entries in the release registry"
                            color="text-violet-300"
                            background="bg-violet-500/15"
                        />

                        <MetricCard
                            icon={FaCheckCircle}
                            label="Released updates"
                            value={statistics.released}
                            description="Changes marked as released"
                            color="text-emerald-300"
                            background="bg-emerald-500/15"
                        />

                        <MetricCard
                            icon={FaBolt}
                            label="Recent changes"
                            value={statistics.recent}
                            description="Entries marked as recent"
                            color="text-cyan-300"
                            background="bg-cyan-500/15"
                        />

                        <MetricCard
                            icon={FaCube}
                            label="Release versions"
                            value={statistics.versions}
                            description="Unique documented version identifiers"
                            color="text-pink-300"
                            background="bg-pink-500/15"
                        />
                    </div>
                </section>

                <section className="mt-10 grid gap-5 xl:grid-cols-[1.35fr_1fr]">
                    <article className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-[#1b1531] to-[#101321] p-6 sm:p-8">
                        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-violet-500/10 blur-3xl" />

                        <div className="relative">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-300">
                                    <FaRocket />
                                    Latest documented update
                                </span>

                                <span className="font-mono text-xs text-cyan-300">
                                    v{latestUpdate.version}
                                </span>
                            </div>

                            <h2 className="mt-6 text-2xl font-black tracking-tight sm:text-3xl">
                                {latestUpdate.title}
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-slate-300">
                                {latestUpdate.description}
                            </p>

                            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl border border-white/10 bg-black/15 p-4">
                                    <FaCalendarAlt className="text-violet-400" />

                                    <p className="mt-3 text-xs text-slate-500">
                                        Release date
                                    </p>

                                    <p className="mt-1 text-sm font-semibold">
                                        {latestUpdate.date}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-white/10 bg-black/15 p-4">
                                    <FaCheckCircle className="text-emerald-400" />

                                    <p className="mt-3 text-xs text-slate-500">
                                        Release status
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-emerald-300">
                                        {latestUpdate.status}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                aria-expanded={featuredExpanded}
                                onClick={() =>
                                    setFeaturedExpanded((previous) => !previous)
                                }
                                className="mt-6 inline-flex items-center gap-3 rounded-xl border border-violet-400/25 bg-violet-500/10 px-4 py-3 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/20"
                            >
                                <FaFileAlt />

                                {featuredExpanded ? "Hide release notes" : "View release notes"}

                                <FaChevronDown
                                    className={`text-xs transition-transform ${
                                        featuredExpanded ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {featuredExpanded && (
                                <ul className="mt-5 space-y-3 rounded-xl border border-white/10 bg-black/20 p-4">
                                    {latestUpdate.details.map((detail) => (
                                        <li key={detail} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                                            <FaCheckCircle className="mt-1.5 shrink-0 text-cyan-400" />
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </article>

                    <article className="rounded-3xl border border-white/10 bg-[#101321] p-6 sm:p-8">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300">
                                <FaChartLine />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold">
                                    Change distribution
                                </h2>

                                <p className="mt-1 text-xs text-slate-400">
                                    Release categories by entry count
                                </p>
                            </div>
                        </div>

                        <div className="mt-7 space-y-4">
                            {statistics.distribution.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div key={item.key}>
                                        <div className="mb-2 flex items-center justify-between gap-3">
                                            <span className="inline-flex items-center gap-2 text-sm text-slate-300">
                                                <Icon className={item.color} />
                                                {item.label}
                                            </span>

                                            <span className="font-mono text-xs text-slate-400">
                                                {item.count} / {statistics.total}
                                            </span>
                                        </div>

                                        <div role="progressbar" aria-label={item.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={item.percentage} className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                                            <div
                                                className={`h-full rounded-full ${item.bar}`}
                                                style={{
                                                    width: `${item.percentage}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </article>
                </section>

                <section className="mt-12 rounded-3xl border border-white/10 bg-[#101321] p-5 sm:p-8">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                                <FaSlidersH className="text-lg" />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold">
                                    Release explorer
                                </h2>

                                <p className="mt-1 text-sm text-slate-400">
                                    Search and organize platform changes
                                </p>
                            </div>
                        </div>

                        <span className="rounded-xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-300">
                            {filteredUpdates.length} matching entries
                        </span>
                    </div>

                    <div className="grid gap-3 lg:grid-cols-[1fr_230px]">
                        <label className="relative flex items-center">
                            <FaSearch className="pointer-events-none absolute left-4 text-violet-400" />

                            <input
                                type="search"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Search updates, modules, versions..."
                                aria-label="Search release history"
                                className="w-full rounded-xl border border-white/10 bg-[#090c17] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-500/10"
                            />
                        </label>

                        <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#090c17] px-4 py-3">
                            <FaSortAmountDown className="text-violet-400" />

                            <select
                                value={sortOrder}
                                onChange={(event) =>
                                    setSortOrder(event.target.value)
                                }
                                aria-label="Sort release history"
                                className="w-full bg-transparent text-sm font-semibold text-slate-200 outline-none"
                            >
                                {sortOptions.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                        className="bg-[#101321]"
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div className="mt-6">
                        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                            <FaFilter />
                            Change category
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {categories.map((item) => {
                                const active = category === item.value;

                                const Icon =
                                    item.value === "all"
                                        ? FaLayerGroup
                                        : categoryConfig[item.value].icon;

                                return (
                                    <button key={item.value} type="button" aria-pressed={active} onClick={() => setCategory(item.value)} className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                                            active ? "border-violet-400/40 bg-violet-500/15 text-violet-200" : "border-white/10 bg-white/[0.025] text-slate-400 hover:border-violet-400/30 hover:text-white"
                                        }`}
                                    >
                                        <Icon />
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                        <button
                            type="button"
                            aria-pressed={recentOnly}
                            onClick={() => setRecentOnly((previous) => !previous)}
                            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                                recentOnly ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-300" : "border-white/10 text-slate-400 hover:text-cyan-300"
                            }`}
                        >
                            <FaBolt />
                            Recent updates only
                        </button>

                        <div className="flex flex-wrap gap-2">

                            {hasFilters && (
                                <button type="button" onClick={resetFilters} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/5">
                                    <FaTimes />
                                    Reset filters
                                </button>
                            )}

                            <button type="button" onClick={exportUpdates} disabled={filteredUpdates.length === 0} className="inline-flex items-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-4 py-2.5 text-xs font-semibold text-violet-300 transition hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-40">
                                <FaDownload />
                                Export filtered CSV
                            </button>

                        </div>
                    </div>
                </section>

                <section id="release-history" className="mt-14 scroll-mt-24">

                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                                <FaStream />
                                Development timeline
                            </p>

                            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                                Release history
                            </h2>

                            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                                Review documented platform changes grouped by
                                version, with expandable technical notes for
                                each development entry.
                            </p>
                        </div>

                        <span className="rounded-xl border border-white/10 bg-[#101321] px-4 py-2.5 text-xs text-slate-400">
                            {filteredUpdates.length} entries
                        </span>
                    </div>

                    {filteredUpdates.length > 0 ? (
                        <div className="space-y-10">
                            {groupedUpdates.map(([version, items]) => (
                                <div key={version}>
                                    <div className="mb-5 flex items-center gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                                            <FaTag />
                                        </div>

                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-slate-500">
                                                Release version
                                            </p>

                                            <h3 className="mt-1 font-mono text-xl font-bold text-white">
                                                v{version}
                                            </h3>
                                        </div>

                                        <div className="h-px flex-1 bg-gradient-to-r from-violet-400/40 to-transparent" />

                                        <span className="text-xs text-slate-500">
                                            {items.length}{" "}
                                            {items.length === 1 ? "change" : "changes"}
                                        </span>
                                    </div>

                                    <div className="relative space-y-4">
                                        <div aria-hidden="true" className="absolute bottom-5 left-[11px] top-8 w-px bg-gradient-to-b from-violet-400/50 via-cyan-400/25 to-transparent sm:left-[19px]" />

                                        {items.map((item) => (
                                            <ReleaseTimelineItem
                                                key={item.id}
                                                item={item}
                                                expanded={expandedIds.includes(
                                                    item.id
                                                )}
                                                onToggle={() =>
                                                    toggleDetails(item.id)
                                                }
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-dashed border-violet-400/25 bg-[#101321] px-6 py-16 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 text-2xl text-violet-300">
                                <FaSearch />
                            </div>

                            <h3 className="mt-5 text-xl font-bold">
                                No matching updates
                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
                                No release entries match the current search
                                and filter settings.
                            </p>

                            <button type="button" onClick={resetFilters} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-500">
                                <FaTimes />
                                Reset filters
                            </button>
                        </div>
                    )}
                </section>

                <section className="mt-16 rounded-3xl border border-white/10 bg-[#101321] p-6 sm:p-8">
                    <div className="mb-6">
                        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-violet-300">
                            Platform architecture
                        </p>

                        <h2 className="text-2xl font-bold">
                            Development modules
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Core technical areas represented in the Brainwave
                            development environment.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {[
                            {
                                title: "Web Application",
                                description:
                                    "React, JavaScript and responsive interface modules.",
                                icon: FaDesktop,
                                color: "text-violet-300",
                                bg: "bg-violet-500/10",
                            },
                            {
                                title: "Telemetry System",
                                description:
                                    "Signal monitoring, metrics and anomaly visualization.",
                                icon: FaChartLine,
                                color: "text-cyan-300",
                                bg: "bg-cyan-500/10",
                            },
                            {
                                title: "Data Services",
                                description:
                                    "Backend services, data processing and MongoDB.",
                                icon: FaDatabase,
                                color: "text-emerald-300",
                                bg: "bg-emerald-500/10",
                            },
                            {
                                title: "3D Visualization",
                                description:
                                    "C++ desktop rendering and interactive OpenGL scenes.",
                                icon: FaCube,
                                color: "text-pink-300",
                                bg: "bg-pink-500/10",
                            },
                        ].map((module) => {
                            const Icon = module.icon;

                            return (
                                <article key={module.title} className="rounded-2xl border border-white/10 bg-[#0b0e1a] p-5">
                                    <div
                                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${module.bg} ${module.color}`}
                                    >
                                        <Icon className="text-lg" />
                                    </div>

                                    <h3 className="mt-4 font-bold text-white">
                                        {module.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        {module.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                        <FaServer className="text-violet-400" />
                        Brainwave / Release Management Center
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
                        <FaEye className="text-cyan-400" />
                        {statistics.total} entries
                        <span className="text-violet-300">
                            v{CURRENT_VERSION}
                        </span>
                    </div>
                </footer>
            </div>
        </Section>
    );
};

export default Updates;