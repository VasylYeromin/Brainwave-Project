import React, { useMemo, useState } from "react";
import {
    FaSearch,
    FaPalette,
    FaLayerGroup,
    FaFont,
    FaRobot,
    FaCode,
    FaChevronDown,
    FaCheckCircle,
    FaRocket,
    FaFilter,
    FaArrowRight,
    FaCalendarAlt,
    FaTag,
    FaBolt,
    FaTimes,
    FaHistory,
    FaRegLightbulb,
    FaTerminal,
    FaFire,
    FaDatabase,
    FaCube,
    FaCircle,
    FaChartLine,
    FaServer,
    FaDownload,
    FaExternalLinkAlt,
    FaSlidersH,
    FaListUl,
    FaShieldAlt,
    FaSearchMinus,
} from "react-icons/fa";

import Section from "./Section";

const CURRENT_VERSION = "2.4.0";

const uiUpdates = [
    {
        id: 1,
        title: "New Gradient Buttons",
        description:
            "Buttons now use adaptive gradients, refined shadows and more consistent interaction feedback throughout the interface.",
        type: "design",
        version: "2.4.0",
        date: "August 2026",
        dateSort: "2026-08-01",
        status: "Released",
        isNew: false,
        details: [
            "Updated button appearance and visual hierarchy",
            "Improved hover and focus transitions",
            "Refined visual feedback for interactive elements",
        ],
    },
    {
        id: 2,
        title: "Improved Card Layout",
        description:
            "Application cards received improved spacing, responsive dimensions and more consistent content alignment.",
        type: "layout",
        version: "2.3.2",
        date: "August 2026",
        dateSort: "2026-08-01",
        status: "Released",
        isNew: false,
        details: [
            "Responsive card dimensions",
            "Improved spacing system",
            "More consistent component alignment",
        ],
    },
    {
        id: 3,
        title: "Typography Refresh",
        description:
            "The platform received a clearer typographic hierarchy to improve readability and information accessibility.",
        type: "text",
        version: "2.3.0",
        date: "July 2026",
        dateSort: "2026-07-01",
        status: "Released",
        isNew: false,
        details: [
            "Updated heading hierarchy",
            "Improved text readability",
            "More consistent typography across pages",
        ],
    },
    {
        id: 4,
        title: "Interface Redesign",
        description:
            "A visual refinement introduced a more consistent design system across the Brainwave application.",
        type: "design",
        version: "2.2.0",
        date: "July 2026",
        dateSort: "2026-07-01",
        status: "Released",
        isNew: false,
        details: [
            "Unified visual components",
            "Updated interface colors",
            "Improved consistency between application pages",
        ],
    },
    {
        id: 5,
        title: "Advanced User Filters",
        description:
            "Administration tools now provide improved user discovery through role-based and account-status filtering.",
        type: "feature",
        version: "2.1.0",
        date: "June 2026",
        dateSort: "2026-06-01",
        status: "Released",
        isNew: false,
        details: [
            "User role filtering",
            "Account status filtering",
            "Improved administration workflow",
        ],
    },
    {
        id: 6,
        title: "AI Model Center",
        description:
            "A centralized interface was introduced to present supported artificial intelligence models and related information.",
        type: "ai",
        version: "2.0.0",
        date: "June 2026",
        dateSort: "2026-06-01",
        status: "Released",
        isNew: false,
        details: [
            "AI platform overview",
            "Model information interface",
            "Centralized AI workspace",
        ],
    },
    {
        id: 7,
        title: "New Website Pages",
        description:
            "Additional application pages and navigation sections expanded the Brainwave platform structure.",
        type: "layout",
        version: "2.0.0",
        date: "September 2026",
        dateSort: "2026-09-01",
        status: "Released",
        isNew: false,
        details: [
            "Additional application pages",
            "Updated navigation structure",
            "Expanded platform sections",
        ],
    },
    {
        id: 8,
        title: "User Telemetry",
        description:
            "A multi-user telemetry dashboard was introduced for inspecting user profiles, signal metrics and node status.",
        type: "feature",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "User telemetry dashboard",
            "Signal metrics visualization",
            "Node status monitoring",
        ],
    },
    {
        id: 9,
        title: "3D OpenGL Integration",
        description:
            "A separate C++ OpenGL visualization component was added to support interactive three-dimensional model rendering.",
        type: "feature",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "OpenGL rendering component",
            "3D model visualization",
            "C++ desktop application integration",
        ],
    },
    {
        id: 10,
        title: "Updated Color System",
        description:
            "A refreshed color palette introduced more consistent accents and improved contrast across the interface.",
        type: "design",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "Updated color palette",
            "Improved contrast",
            "Unified visual accents",
        ],
    },
    {
        id: 11,
        title: "Expanded User Directory",
        description:
            "The user directory received additional sample profiles and an improved presentation of account information.",
        type: "feature",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "Expanded user directory",
            "Improved user information cards",
            "Updated profile presentation",
        ],
    },
];

const typeConfig = {
    design: {
        icon: FaPalette,
        label: "Design",
        color: "text-pink-400",
        bg: "bg-pink-500/10",
        border: "border-pink-500/20",
        accent: "bg-pink-400",
        gradient: "from-pink-500/15",
    },
    layout: {
        icon: FaLayerGroup,
        label: "Layout",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
        accent: "bg-emerald-400",
        gradient: "from-emerald-500/15",
    },
    text: {
        icon: FaFont,
        label: "Typography",
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
        accent: "bg-amber-400",
        gradient: "from-amber-500/15",
    },
    feature: {
        icon: FaCode,
        label: "Feature",
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/20",
        accent: "bg-cyan-400",
        gradient: "from-cyan-500/15",
    },
    ai: {
        icon: FaRobot,
        label: "Artificial Intelligence",
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20",
        accent: "bg-purple-400",
        gradient: "from-purple-500/15",
    },
};

const categories = [
    { value: "all", label: "All updates" },
    { value: "design", label: "Design" },
    { value: "layout", label: "Layout" },
    { value: "feature", label: "Features" },
    { value: "ai", label: "AI" },
    { value: "text", label: "Typography" },
];

const StatCard = ({ icon: Icon, label, value, description, accent }) => (
    <article className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d0f1a] p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-400/25">
        <div
            className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full ${accent} opacity-[0.07] blur-3xl transition duration-500 group-hover:opacity-[0.14]`}
        />

        <div className="relative flex items-start justify-between gap-4">
            <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                    {label}
                </p>

                <p className="mt-3 text-3xl font-black tracking-tight text-white">
                    {value}
                </p>

                <p className="mt-2 text-[10px] text-neutral-500">
                    {description}
                </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-lg text-purple-300">
                <Icon />
            </div>
        </div>

        <div className="relative mt-5 h-px bg-gradient-to-r from-purple-500/30 via-cyan-400/10 to-transparent" />
    </article>
);

const Updates = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [expanded, setExpanded] = useState(null);
    const [showNewOnly, setShowNewOnly] = useState(false);
    const [sortOrder, setSortOrder] = useState("newest");

    const releasedCount = uiUpdates.filter((item) => item.status === "Released").length;

    const newCount = uiUpdates.filter((item) => item.isNew).length;

    const versionCount = new Set(uiUpdates.map((item) => item.version)).size;

    const latestUpdate = useMemo(() => {
        return [...uiUpdates].sort(
            (a, b) =>
                b.dateSort.localeCompare(a.dateSort) ||
                b.id - a.id
        )[0];
    }, []);

    const filteredUpdates = useMemo(() => {
        const query = search.trim().toLowerCase();

        const result = uiUpdates.filter((item) => {
            const config = typeConfig[item.type];

            const searchableText = [
                item.title,
                item.description,
                item.version,
                item.date,
                item.status,
                item.type,
                config?.label || "",
                ...item.details,
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(query);
            const matchesCategory =
                filter === "all" || item.type === filter;
            const matchesNew = !showNewOnly || item.isNew;

            return matchesSearch && matchesCategory && matchesNew;
        });

        if (sortOrder === "oldest") {
            return [...result].sort(
                (a, b) =>
                    a.dateSort.localeCompare(b.dateSort) ||
                    a.id - b.id
            );
        }

        if (sortOrder === "title") {
            return [...result].sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        return [...result].sort(
            (a, b) =>
                b.dateSort.localeCompare(a.dateSort) ||
                b.id - a.id
        );
    }, [search, filter, showNewOnly, sortOrder]);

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

    const hasActiveFilters = search.trim() !== "" || filter !== "all" || showNewOnly || sortOrder !== "newest";

    const resetFilters = () => {
        setSearch("");
        setFilter("all");
        setShowNewOnly(false);
        setSortOrder("newest");
        setExpanded(null);
    };

    const selectCategory = (value) => {
        setFilter(value);
        setExpanded(null);
    };

    const exploreLatest = () => {
        setSearch("");
        setFilter("all");
        setShowNewOnly(true);
        setSortOrder("newest");
        setExpanded(null);
    };

    const toggleDetails = (id) => {
        setExpanded((previous) => (previous === id ? null : id));
    };

    const exportUpdates = () => {
        const headers = [
            "ID",
            "Title",
            "Description",
            "Category",
            "Version",
            "Date",
            "Status",
            "New",
            "Details",
        ];

        const escapeCSV = (value) => {
            const text = String(value ?? "").replace(/"/g, '""');
            return `"${text}"`;
        };

        const rows = filteredUpdates.map((item) => [
            item.id,
            item.title,
            item.description,
            typeConfig[item.type]?.label || item.type,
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

        const blob = new Blob(["\uFEFF" + csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "brainwave-release-history.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    return (
        <Section id="Updates" className="relative min-h-screen overflow-hidden bg-[#070811] px-4 py-24 text-white sm:px-6 lg:py-32">

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute left-1/2 top-0 h-[520px] w-[850px] -translate-x-1/2 rounded-full bg-purple-600/[0.08] blur-[150px]" />

                <div className="absolute -right-48 top-[900px] h-[450px] w-[450px] rounded-full bg-cyan-500/[0.045] blur-[130px]" />

                <div className="absolute -left-48 top-[1600px] h-[450px] w-[450px] rounded-full bg-pink-500/[0.04] blur-[130px]" />

                <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:65px_65px]" />
            </div>

            <div className="relative mx-auto max-w-7xl">

                <header className="mb-14">
                    <div className="mb-8 flex flex-wrap items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-lg text-purple-300">
                            <FaHistory />
                        </div>

                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-300">
                                Brainwave / System
                            </p>

                            <p className="mt-1 text-[10px] text-neutral-500">
                                Product development and release management
                            </p>
                        </div>

                        <div className="ml-auto flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                            <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                                Release center online
                            </span>
                        </div>
                    </div>

                    <div className="grid gap-10 lg:grid-cols-[1fr_300px] lg:items-end">
                        <div>
                            <div className="mb-5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.23em] text-cyan-400">
                                <FaTerminal />
                                Release management center
                            </div>

                            <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                                Platform{" "}
                                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
                                    evolution.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-2xl text-sm leading-8 text-neutral-400 sm:text-base">
                                Explore the development history of Brainwave.
                                Review documented releases, interface
                                improvements, technical modules and platform
                                enhancements in one centralized workspace.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                <button
                                    type="button"
                                    onClick={() =>
                                        document
                                            .getElementById("release-history")
                                            ?.scrollIntoView({
                                                behavior: "smooth",
                                                block: "start",
                                            })
                                    }
                                    className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 px-5 py-3.5 text-xs font-black text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(139,92,246,0.2)]"
                                >
                                    Explore release history
                                    <FaArrowRight />
                                </button>

                                <button
                                    type="button"
                                    onClick={exportUpdates}
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.03] px-5 py-3.5 text-xs font-bold text-neutral-300 transition hover:border-purple-400/30 hover:bg-purple-500/[0.07] hover:text-white"
                                >
                                    <FaDownload className="text-purple-300" />
                                    Export CSV
                                </button>
                            </div>
                        </div>

                        <aside className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0d0f1c] p-6">
                            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple-500/[0.09] blur-3xl" />

                            <div className="relative flex items-center justify-between">
                                <span className="text-[9px] font-black uppercase tracking-[0.17em] text-neutral-500">
                                    Current platform version
                                </span>

                                <FaCube className="text-purple-400" />
                            </div>

                            <p className="relative mt-5 font-mono text-5xl font-black tracking-tight text-white">
                                v{CURRENT_VERSION}
                            </p>

                            <div className="relative mt-4 flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                                <span className="text-[10px] font-semibold text-emerald-300">
                                    Platform version identifier
                                </span>
                            </div>

                            <div className="relative mt-6 border-t border-white/[0.07] pt-5">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-[10px] text-neutral-500">
                                        Latest documented entry
                                    </span>

                                    <span className="font-mono text-xs font-bold text-cyan-300">
                                        v{latestUpdate.version}
                                    </span>
                                </div>

                                <p className="mt-3 text-xs font-bold text-white">
                                    {latestUpdate.title}
                                </p>

                                <p className="mt-1 text-[10px] text-neutral-500">
                                    {latestUpdate.date}
                                </p>
                            </div>
                        </aside>
                    </div>
                </header>

                <section className="mb-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        icon={FaListUl}
                        label="Total updates"
                        value={uiUpdates.length}
                        description="Documented improvements"
                        accent="bg-purple-400"
                    />

                    <StatCard
                        icon={FaCheckCircle}
                        label="Released"
                        value={releasedCount}
                        description="Completed release entries"
                        accent="bg-emerald-400"
                    />

                    <StatCard
                        icon={FaBolt}
                        label="Recent changes"
                        value={newCount}
                        description="Entries marked as new"
                        accent="bg-cyan-400"
                    />

                    <StatCard
                        icon={FaCode}
                        label="Release versions"
                        value={versionCount}
                        description="Unique version identifiers"
                        accent="bg-pink-400"
                    />
                </section>

                <section className="group relative mb-16 overflow-hidden rounded-3xl border border-purple-500/20 bg-[#0d0f1c]">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-600/[0.13] via-transparent to-cyan-500/[0.07]" />

                    <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-purple-400/[0.09]" />

                    <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-cyan-400/[0.08]" />

                    <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_280px] lg:items-center lg:p-11">
                        <div>
                            <div className="mb-6 flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-400/10 px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-purple-300">
                                    <FaFire />
                                    Featured update
                                </span>

                                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 text-[9px] font-bold text-emerald-300">
                                    {latestUpdate.status}
                                </span>
                            </div>

                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                                {latestUpdate.date} / Version{" "}
                                {latestUpdate.version}
                            </p>

                            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl">
                                {latestUpdate.title}
                            </h2>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-400">
                                {latestUpdate.description}
                            </p>

                            <button
                                type="button"
                                onClick={exploreLatest}
                                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 px-5 py-3.5 text-xs font-black text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(139,92,246,0.25)]"
                            >
                                Explore recent updates
                                <FaArrowRight />
                            </button>
                        </div>

                        <div className="relative hidden min-h-[230px] items-center justify-center lg:flex">
                            <div className="absolute h-52 w-52 rounded-full border border-purple-400/10" />
                            <div className="absolute h-40 w-40 rounded-full border border-cyan-400/15" />
                            <div className="absolute h-28 w-28 rounded-full bg-purple-500/10 blur-2xl" />

                            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-purple-400/25 bg-gradient-to-br from-purple-500/20 to-cyan-500/10 text-4xl text-purple-300 transition duration-500 group-hover:rotate-6 group-hover:scale-105">
                                <FaRocket />
                            </div>

                            <div className="absolute right-5 top-6 h-2 w-2 rounded-full bg-cyan-400" />
                            <div className="absolute bottom-8 left-5 h-2 w-2 rounded-full bg-pink-400" />

                            <div className="absolute bottom-0 right-0 rounded-lg border border-white/[0.08] bg-black/30 px-3 py-2 font-mono text-[9px] text-cyan-300">
                                RELEASE // {latestUpdate.version}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mb-16 rounded-2xl border border-white/[0.07] bg-[#0d0f1a] p-5 sm:p-7">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-300">
                                <FaSlidersH />
                            </div>

                            <div>
                                <h2 className="text-sm font-black text-white">
                                    Release explorer
                                </h2>

                                <p className="mt-1 text-[10px] text-neutral-500">
                                    Search, filter and organize platform changes
                                </p>
                            </div>
                        </div>

                        <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2 text-[10px] text-neutral-500">
                            Matching entries:{" "}
                            <span className="font-black text-cyan-300">
                                {filteredUpdates.length}
                            </span>
                        </div>
                    </div>

                    <div className="grid gap-3 lg:grid-cols-[1fr_220px]">
                        <div className="group relative">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 transition group-focus-within:text-purple-400" />

                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search releases, versions, descriptions..."
                                aria-label="Search releases"
                                className="w-full rounded-xl border border-white/[0.08] bg-[#080a13] py-3.5 pl-11 pr-11 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/10"
                            />

                            {search && (
                                <button type="button" onClick={() => setSearch("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-2 text-neutral-500 transition hover:text-white">
                                    <FaTimes />
                                </button>
                            )}
                        </div>

                        <label className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#080a13] px-4 py-3">
                            <FaFilter className="shrink-0 text-purple-400" />

                            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                                Sort
                            </span>

                            <select
                                value={sortOrder}
                                onChange={(event) =>
                                    setSortOrder(event.target.value)
                                }
                                aria-label="Sort releases"
                                className="min-w-0 flex-1 bg-transparent text-xs font-bold text-neutral-200 outline-none"
                            >
                                <option className="bg-[#0d111c]" value="newest">
                                    Newest
                                </option>
                                <option className="bg-[#0d111c]" value="oldest">
                                    Oldest
                                </option>
                                <option className="bg-[#0d111c]" value="title">
                                    A–Z
                                </option>
                            </select>
                        </label>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                        {categories.map((category) => {
                            const count =
                                category.value === "all"
                                    ? uiUpdates.length
                                    : uiUpdates.filter(
                                        (item) =>
                                            item.type === category.value
                                    ).length;

                            const active = filter === category.value;

                            return (
                                <button
                                    type="button"
                                    key={category.value}
                                    onClick={() =>
                                        selectCategory(category.value)
                                    }
                                    aria-pressed={active}
                                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[10px] font-bold transition ${
                                        active ? "border-purple-400/40 bg-purple-500/15 text-purple-200" : "border-white/[0.06] bg-white/[0.02] text-neutral-500 hover:border-purple-500/30 hover:text-white"
                                    }`}
                                >
                                    {category.label}

                                    <span className="rounded-md bg-black/20 px-1.5 py-0.5 text-[9px]">
                                        {count}
                                    </span>
                                </button>
                            );
                        })}

                        <button
                            type="button"
                            onClick={() =>
                                setShowNewOnly((previous) => !previous)
                            }
                            aria-pressed={showNewOnly}
                            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[10px] font-bold transition ${
                                showNewOnly ? "border-pink-400/40 bg-pink-500/10 text-pink-300" : "border-white/[0.06] bg-white/[0.02] text-neutral-500 hover:border-pink-500/30 hover:text-pink-300"
                            }`}
                        >
                            <FaBolt />
                            New only
                        </button>

                        {hasActiveFilters && (
                            <button type="button" onClick={resetFilters} className="ml-auto inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[10px] font-bold text-neutral-500 transition hover:text-white">
                                <FaTimes />
                                Reset filters
                            </button>
                        )}
                    </div>
                </section>

                <section id="release-history" className="scroll-mt-24">
                    <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <div className="mb-3 flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />

                                <p className="text-[10px] font-black uppercase tracking-[0.23em] text-cyan-400">
                                    Development timeline
                                </p>
                            </div>

                            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                                Release history
                            </h2>

                            <p className="mt-2 max-w-xl text-xs leading-6 text-neutral-500">
                                A structured overview of documented platform
                                improvements, features and technical changes.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2">
                            <FaHistory className="text-purple-400" />

                            <span className="text-[10px] font-semibold text-neutral-400">
                                {filteredUpdates.length} entries
                            </span>
                        </div>
                    </div>

                    {filteredUpdates.length > 0 ? (
                        <div className="space-y-12">
                            {groupedUpdates.map(([version, items]) => (
                                <div key={version} className="relative">

                                    <div className="mb-5 flex items-center gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-300">
                                            <FaTag />
                                        </div>

                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-neutral-500">
                                                Release version
                                            </p>

                                            <h3 className="mt-1 font-mono text-lg font-black text-white">
                                                v{version}
                                            </h3>
                                        </div>

                                        <div className="h-px flex-1 bg-gradient-to-r from-purple-500/30 to-transparent" />

                                        <span className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2 text-[9px] text-neutral-500">
                                            {items.length}{" "}
                                            {items.length === 1 ? "change" : "changes"}
                                        </span>
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                        {items.map((item) => {
                                            const config = typeConfig[item.type] || typeConfig.feature;

                                            const Icon = config.icon;
                                            const isExpanded = expanded === item.id;

                                            return (
                                                <article key={item.id} className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d0f1a] transition duration-300 hover:-translate-y-1 hover:border-purple-400/25 hover:bg-[#101321]">
                                                    <div className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${config.gradient} to-transparent opacity-50 transition group-hover:opacity-80`} />

                                                    <div className="relative flex flex-1 flex-col p-5">
                                                        <div className="flex items-start justify-between gap-3">
                                                            <div
                                                                className={`flex h-11 w-11 items-center justify-center rounded-xl border ${config.bg} ${config.border} ${config.color} transition group-hover:scale-105`}
                                                            >
                                                                <Icon />
                                                            </div>

                                                            <div className="flex flex-wrap justify-end gap-2">
                                                                {item.isNew && (
                                                                    <span className="rounded-full border border-pink-500/25 bg-pink-500/10 px-2.5 py-1 text-[9px] font-black uppercase text-pink-300">
                                                                        New
                                                                    </span>
                                                                )}

                                                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2.5 py-1 text-[9px] font-bold text-emerald-300">
                                                                    <FaCircle className="text-[5px]" />
                                                                    {item.status}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="mt-6 flex-1">
                                                            <div className="flex flex-wrap items-center gap-2">

                                                                <span className={`text-[9px] font-black uppercase tracking-[0.17em] ${config.color}`}>
                                                                    {config.label}
                                                                </span>

                                                                <span className="text-neutral-700">
                                                                    /
                                                                </span>

                                                                <span className="font-mono text-[10px] text-neutral-500">
                                                                    v{item.version}
                                                                </span>
                                                            </div>

                                                            <h4 className="mt-3 text-lg font-black leading-snug text-white transition group-hover:text-purple-200">
                                                                {item.title}
                                                            </h4>

                                                            <p className="mt-3 text-xs leading-7 text-neutral-400">
                                                                {item.description}
                                                            </p>
                                                        </div>

                                                        {isExpanded && (
                                                            <div className="mt-5 rounded-xl border border-white/[0.07] bg-black/25 p-4">
                                                                <div className="mb-4 flex items-center gap-2">
                                                                    <FaListUl className="text-purple-400" />

                                                                    <p className="text-[9px] font-black uppercase tracking-[0.16em] text-neutral-400">
                                                                        Change details
                                                                    </p>
                                                                </div>

                                                                <div className="space-y-3">
                                                                    {item.details.map(
                                                                        (
                                                                            detail,
                                                                            index
                                                                        ) => (
                                                                            <div
                                                                                key={`${item.id}-${index}`}
                                                                                className="flex items-start gap-2.5 text-[10px] leading-5 text-neutral-400"
                                                                            >
                                                                                <FaCheckCircle className="mt-1 shrink-0 text-emerald-400" />

                                                                                <span>
                                                                                    {detail}
                                                                                </span>
                                                                            </div>
                                                                        )
                                                                    )}
                                                                </div>

                                                                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10px]">
                                                                    <span className="text-neutral-500">
                                                                        Release date
                                                                    </span>

                                                                    <span className="font-semibold text-neutral-300">
                                                                        {item.date}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        )}

                                                        <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                                                            <div className="flex items-center gap-2 text-[10px] text-neutral-500">
                                                                <FaCalendarAlt className="text-purple-400/70" />

                                                                {item.date}
                                                            </div>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    toggleDetails(
                                                                        item.id
                                                                    )
                                                                }
                                                                aria-expanded={
                                                                    isExpanded
                                                                }
                                                                aria-label={`${
                                                                    isExpanded ? "Hide" : "Show"
                                                                } details for ${item.title}`}
                                                                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-black transition ${
                                                                    isExpanded
                                                                        ? "bg-purple-500/15 text-purple-300"
                                                                        : "text-neutral-400 hover:bg-purple-500/10 hover:text-purple-300"
                                                                }`}
                                                            >
                                                                {isExpanded ? "Show less" : "Details"}

                                                                <FaChevronDown
                                                                    className={`transition-transform duration-300 ${
                                                                        isExpanded ? "rotate-180" : ""
                                                                    }`}
                                                                />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </article>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-dashed border-white/[0.12] bg-[#0d0f1a] px-5 py-20 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/25 bg-purple-500/[0.08] text-2xl text-purple-300">
                                <FaSearchMinus />
                            </div>

                            <h3 className="mt-6 text-xl font-black text-white">
                                No releases found
                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-xs leading-7 text-neutral-500">
                                No updates match your search or selected
                                filters. Try another keyword or reset the
                                current filters.
                            </p>

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 px-5 py-3 text-xs font-black text-white transition hover:-translate-y-0.5"
                            >
                                <FaTimes />
                                Clear filters
                            </button>
                        </div>
                    )}
                </section>

                <section className="mt-20 grid gap-5 lg:grid-cols-2">
                    <article className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d0f1a] p-6 sm:p-8">
                        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple-500/[0.08] blur-3xl" />

                        <div className="relative flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-300">
                                <FaChartLine />
                            </div>

                            <div>
                                <h3 className="text-base font-black text-white">
                                    Continuous development
                                </h3>

                                <p className="mt-1 text-[10px] text-neutral-500">
                                    Platform evolution
                                </p>
                            </div>
                        </div>

                        <p className="relative mt-5 text-xs leading-7 text-neutral-400">
                            Brainwave combines interface development, user
                            management, telemetry, data processing and
                            visualization modules within a modular application
                            structure. The release history documents the
                            platform's development stages.
                        </p>

                        <div className="relative mt-6 grid grid-cols-2 gap-3">
                            <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                <FaDatabase className="text-purple-400" />

                                <p className="mt-3 text-xs font-bold text-white">
                                    Data management
                                </p>

                                <p className="mt-1 text-[9px] leading-5 text-neutral-500">
                                    Backend and database layer
                                </p>
                            </div>

                            <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                <FaServer className="text-cyan-400" />

                                <p className="mt-3 text-xs font-bold text-white">
                                    System modules
                                </p>

                                <p className="mt-1 text-[9px] leading-5 text-neutral-500">
                                    Application services
                                </p>
                            </div>
                        </div>
                    </article>

                    <article className="relative overflow-hidden rounded-2xl border border-purple-500/15 bg-gradient-to-br from-purple-500/[0.09] via-[#0d0f1a] to-[#0d0f1a] p-6 sm:p-8">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                            <FaRegLightbulb />
                        </div>

                        <h3 className="mt-5 text-base font-black text-white">
                            Designed for future improvements
                        </h3>

                        <p className="mt-3 text-xs leading-7 text-neutral-400">
                            A structured release history makes platform
                            changes easier to review and provides a clear
                            overview of implemented improvements. It also
                            establishes a foundation for documenting future
                            versions and development milestones.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <span className="inline-flex items-center gap-2 rounded-lg border border-purple-400/20 bg-purple-400/[0.08] px-3 py-2 text-[9px] font-bold text-purple-300">
                                <FaCube />
                                Modular architecture
                            </span>

                            <span className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-2 text-[9px] font-bold text-cyan-300">
                                <FaBolt />
                                Continuous improvements
                            </span>

                            <span className="inline-flex items-center gap-2 rounded-lg border border-pink-400/20 bg-pink-400/[0.08] px-3 py-2 text-[9px] font-bold text-pink-300">
                                <FaShieldAlt />
                                Structured releases
                            </span>
                        </div>

                        <div className="mt-8 border-t border-white/[0.07] pt-5">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-neutral-500">
                                        Release documentation
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-white">
                                        Brainwave development history
                                    </p>
                                </div>

                                <FaExternalLinkAlt className="text-sm text-neutral-600" />
                            </div>
                        </div>
                    </article>
                </section>

                <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-7 text-center sm:flex-row sm:text-left">
                    <div className="flex items-center gap-2 text-[10px] text-neutral-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                        Brainwave / Release Management Center
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-neutral-500">
                        <span>{uiUpdates.length} documented updates</span>

                        <span className="h-1 w-1 rounded-full bg-neutral-700" />

                        <span>{versionCount} versions</span>

                        <span className="h-1 w-1 rounded-full bg-neutral-700" />

                        <span className="font-mono text-purple-400/80">
                            v{CURRENT_VERSION}
                        </span>
                    </div>
                </footer>
            </div>
        </Section>
    );
};

export default Updates;