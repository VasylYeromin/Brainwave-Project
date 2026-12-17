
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
    FaSlidersH,
    FaFire,
    FaDatabase,
    FaCube,
    FaCircle,
    FaChartLine,
    FaServer,
} from "react-icons/fa";

import Section from "./Section";

const CURRENT_VERSION = "2.4.0";

const uiUpdates = [
    {
        id: 1,
        title: "New Gradient Buttons",
        description:
            "Buttons now use adaptive gradients, improved shadows and better interaction feedback.",
        type: "design",
        version: "2.4.0",
        date: "August 2026",
        dateSort: "2026-08-01",
        status: "Released",
        isNew: false,
        details: [
            "Updated button appearance",
            "Improved hover transitions",
            "Refined visual feedback",
        ],
    },
    {
        id: 2,
        title: "Improved Card Layout",
        description:
            "Cards received improved spacing, responsive behavior and smoother hover animations.",
        type: "layout",
        version: "2.3.2",
        date: "August 2026",
        dateSort: "2026-08-01",
        status: "Released",
        isNew: false,
        details: [
            "Responsive card dimensions",
            "Improved spacing system",
            "Smoother interface transitions",
        ],
    },
    {
        id: 3,
        title: "Typography Refresh",
        description:
            "The platform now uses a clearer typographic hierarchy for better readability.",
        type: "text",
        version: "2.3.0",
        date: "July 2026",
        dateSort: "2026-07-01",
        status: "Released",
        isNew: false,
        details: [
            "Updated font hierarchy",
            "Improved text readability",
            "Consistent heading styles",
        ],
    },
    {
        id: 4,
        title: "Interface Redesign",
        description:
            "Major interface improvements introduce a more consistent visual system.",
        type: "design",
        version: "2.2.0",
        date: "July 2026",
        dateSort: "2026-07-01",
        status: "Released",
        isNew: false,
        details: [
            "Unified visual components",
            "Updated interface colors",
            "Improved page consistency",
        ],
    },
    {
        id: 5,
        title: "Advanced User Filters",
        description:
            "Administrators can now search and filter users by role and account status.",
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
            "A central interface for managing and exploring supported AI models.",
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
            "Added new pages and navigation sections to expand the Brainwave experience.",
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
            "Introduced a multi-user telemetry dashboard for inspecting researcher profiles, simulated signal metrics, and node status.",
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
            "Added a separate C++ OpenGL visualization component featuring 3D robot models.",
        type: "feature",
        version: "2.0.1",
        date: "October 2026",
        dateSort: "2026-10-01",
        status: "Released",
        isNew: true,
        details: [
            "OpenGL rendering component",
            "3D robot model visualization",
            "C++ desktop integration",
        ],
    },
    {
        id: 10,
        title: "Updated Color System",
        description:
            "Introduced refreshed colors and more consistent accents across the interface.",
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
            "Added more sample users and improved the way user information is presented.",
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
        gradient: "from-pink-500/20",
    },
    layout: {
        icon: FaLayerGroup,
        label: "Layout",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
        gradient: "from-emerald-500/20",
    },
    text: {
        icon: FaFont,
        label: "Typography",
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
        gradient: "from-amber-500/20",
    },
    feature: {
        icon: FaCode,
        label: "Feature",
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/20",
        gradient: "from-cyan-500/20",
    },
    ai: {
        icon: FaRobot,
        label: "Artificial Intelligence",
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20",
        gradient: "from-purple-500/20",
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

const StatCard = ({ icon: Icon, label, value, detail, color }) => (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c0e18] p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-400/25">
        <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full ${color} opacity-[0.07] blur-3xl transition duration-500 group-hover:opacity-20`} />

        <div className="relative flex items-start justify-between">
            <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                    {label}
                </p>

                <p className="mt-3 text-3xl font-black tracking-tight text-white">
                    {value}
                </p>

                <p className="mt-2 text-[10px] text-neutral-600">
                    {detail}
                </p>
            </div>

            <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-lg ${color}`}>
                <Icon />
            </div>
        </div>

        <div className="mt-5 h-px bg-gradient-to-r from-purple-500/30 via-cyan-400/10 to-transparent" />
    </div>
);

const Updates = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [expanded, setExpanded] = useState(null);
    const [showNewOnly, setShowNewOnly] = useState(false);
    const [sortOrder, setSortOrder] = useState("newest");

    const releasedCount = uiUpdates.filter((item) => item.status === "Released").length;

    const newCount = uiUpdates.filter((item) => item.isNew).length;

    const latestUpdate = [...uiUpdates].sort(
        (a, b) =>
            b.dateSort.localeCompare(a.dateSort) ||
            b.id - a.id
    )[0];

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
            ].join(" ").toLowerCase();

            return (
                searchableText.includes(query) &&
                (filter === "all" || item.type === filter) &&
                (!showNewOnly || item.isNew)
            );
        });

        if (sortOrder === "oldest") {
            return [...result].sort(
                (a, b) =>
                    a.dateSort.localeCompare(b.dateSort) ||
                    a.id - b.id
            );
        }

        if (sortOrder === "title") {
            return [...result].sort(
                (a, b) => a.title.localeCompare(b.title)
            );
        }

        return [...result].sort(
            (a, b) =>
                b.dateSort.localeCompare(a.dateSort) ||
                b.id - a.id
        );
    }, [search, filter, showNewOnly, sortOrder]);

    const hasActiveFilters =
        search.trim() !== "" ||
        filter !== "all" ||
        showNewOnly ||
        sortOrder !== "newest";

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

    const groupedUpdates = useMemo(() => {
        const groups = {};

        filteredUpdates.forEach((item) => {
            if (!groups[item.version]) {
                groups[item.version] = [];
            }

            groups[item.version].push(item);
        });

        return Object.entries(groups);
    }, [filteredUpdates]);

    return (
        <Section id="Updates" className="relative min-h-screen overflow-hidden bg-[#070811] px-4 py-24 text-white sm:px-6 lg:py-32">

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute left-1/2 top-0 h-[550px] w-[850px] -translate-x-1/2 rounded-full bg-purple-600/[0.09] blur-[150px]" />

                <div className="absolute -right-48 top-[850px] h-[450px] w-[450px] rounded-full bg-cyan-500/[0.05] blur-[130px]" />

                <div className="absolute -left-48 top-[1500px] h-[450px] w-[450px] rounded-full bg-pink-500/[0.05] blur-[130px]" />

                <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:65px_65px]" />
            </div>

            <div className="relative mx-auto max-w-7xl">

                <header className="mb-16">
                    <div className="mb-7 flex flex-wrap items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-lg text-purple-300">
                            <FaHistory />
                        </div>

                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-300">
                                Brainwave / System
                            </p>

                            <p className="mt-1 text-[10px] text-neutral-600">
                                Product development and release management
                            </p>
                        </div>

                        <div className="ml-auto flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                            <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                                System active
                            </span>
                        </div>
                    </div>

                    <div className="grid gap-10 lg:grid-cols-[1fr_300px] lg:items-end">
                        <div>
                            <p className="mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
                                <FaTerminal className="mr-2 inline" />
                                Release management center
                            </p>

                            <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                                Platform{" "}
                                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
                                    evolution.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-2xl text-sm leading-8 text-neutral-400 sm:text-base">
                                Follow the development of Brainwave.
                                Explore platform releases, technical
                                improvements, new modules and interface
                                enhancements in one centralized workspace.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-purple-500/20 bg-[#0d0e1b] p-5 shadow-[0_0_40px_rgba(139,92,246,0.07)]">
                            <div className="flex items-center justify-between">
                                <span className="text-[9px] font-black uppercase tracking-[0.17em] text-neutral-500">
                                    Current version
                                </span>

                                <FaCube className="text-purple-400" />
                            </div>

                            <p className="mt-4 font-mono text-4xl font-black tracking-tight text-white">
                                v{CURRENT_VERSION}
                            </p>

                            <div className="mt-4 flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                                <span className="text-[10px] font-semibold text-emerald-300">
                                    Release information
                                </span>
                            </div>

                            <div className="mt-5 border-t border-white/[0.07] pt-4">
                                <p className="text-[10px] text-neutral-500">
                                    Latest documented release
                                </p>

                                <p className="mt-2 text-xs font-bold text-white">
                                    {latestUpdate.version}
                                </p>

                                <p className="mt-1 text-[10px] text-neutral-600">
                                    {latestUpdate.date}
                                </p>
                            </div>
                        </div>
                    </div>
                </header>

                <section className="mb-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        icon={FaLayerGroup}
                        label="Total updates"
                        value={uiUpdates.length}
                        detail="Documented improvements"
                        color="text-purple-400"
                    />

                    <StatCard
                        icon={FaCheckCircle}
                        label="Released"
                        value={releasedCount}
                        detail="Completed releases"
                        color="text-emerald-400"
                    />

                    <StatCard
                        icon={FaBolt}
                        label="Recent changes"
                        value={newCount}
                        detail="Marked as new"
                        color="text-cyan-400"
                    />

                    <StatCard
                        icon={FaCode}
                        label="Release versions"
                        value={new Set(uiUpdates.map((item) => item.version)).size}
                        detail="Unique version identifiers"
                        color="text-pink-400"
                    />
                </section>

                <section className="group relative mb-14 overflow-hidden rounded-3xl border border-purple-500/25 bg-[#0d0e1c]">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-600/[0.14] via-transparent to-cyan-500/[0.08]" />

                    <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-purple-400/[0.10]" />

                    <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-cyan-400/[0.08]" />

                    <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_260px] lg:items-center lg:p-11">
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
                                {latestUpdate.date} / Version {latestUpdate.version}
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
                                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 px-5 py-3.5 text-xs font-black text-white shadow-[0_0_25px_rgba(139,92,246,0.2)] transition hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(139,92,246,0.4)]"
                            >
                                Explore recent updates
                                <FaArrowRight />
                            </button>
                        </div>

                        <div className="relative hidden min-h-[220px] items-center justify-center lg:flex">
                            <div className="absolute h-52 w-52 rounded-full border border-purple-400/10" />
                            <div className="absolute h-40 w-40 rounded-full border border-cyan-400/15" />
                            <div className="absolute h-28 w-28 rounded-full bg-purple-500/10 blur-2xl" />

                            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-purple-400/30 bg-gradient-to-br from-purple-500/20 to-cyan-500/10 text-4xl text-purple-300 shadow-[0_0_45px_rgba(139,92,246,0.2)] transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                                <FaRocket />
                            </div>

                            <div className="absolute right-5 top-6 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.9)]" />

                            <div className="absolute bottom-8 left-5 h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.9)]" />

                            <div className="absolute bottom-0 right-0 rounded-lg border border-white/[0.08] bg-black/30 px-3 py-2 font-mono text-[9px] text-cyan-300">
                                RELEASE // {CURRENT_VERSION}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mb-12 rounded-2xl border border-white/[0.08] bg-[#0c0e18] p-5 sm:p-7">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-300">
                                <FaSlidersH />
                            </div>

                            <div>
                                <h2 className="text-sm font-black text-white">
                                    Release explorer
                                </h2>

                                <p className="mt-1 text-[10px] text-neutral-600">
                                    Search, filter and organize platform changes
                                </p>
                            </div>
                        </div>

                        <span className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2 text-[10px] text-neutral-500">
                            Results:{" "}
                            <span className="font-black text-cyan-300">
                                {filteredUpdates.length}
                            </span>
                        </span>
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
                                className="w-full rounded-xl border border-white/[0.08] bg-[#070811] py-3.5 pl-11 pr-11 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/10"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-2 text-neutral-500 hover:text-white"
                                >
                                    <FaTimes />
                                </button>
                            )}
                        </div>

                        <label className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#070811] px-4 py-3">
                            <FaFilter className="text-purple-400" />

                            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                                Sort
                            </span>

                            <select
                                value={sortOrder}
                                onChange={(event) => setSortOrder(event.target.value)}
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
                                        (item) => item.type === category.value
                                    ).length;

                            const active = filter === category.value;

                            return (
                                <button
                                    type="button"
                                    key={category.value}
                                    onClick={() => selectCategory(category.value)}
                                    aria-pressed={active}
                                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[10px] font-bold transition ${
                                        active
                                            ? "border-purple-400/40 bg-purple-500/15 text-purple-200"
                                            : "border-white/[0.06] bg-white/[0.02] text-neutral-500 hover:border-purple-500/30 hover:text-white"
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
                            onClick={() => setShowNewOnly((previous) => !previous)}
                            aria-pressed={showNewOnly}
                            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[10px] font-bold transition ${
                                showNewOnly
                                    ? "border-pink-400/40 bg-pink-500/10 text-pink-300"
                                    : "border-white/[0.06] bg-white/[0.02] text-neutral-500 hover:border-pink-500/30 hover:text-pink-300"
                            }`}
                        >
                            <FaBolt />
                            New only
                        </button>

                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="ml-auto inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[10px] font-bold text-neutral-500 transition hover:text-white"
                            >
                                <FaTimes />
                                Reset
                            </button>
                        )}
                    </div>
                </section>

                <section>
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <div className="mb-3 flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

                                <p className="text-[10px] font-black uppercase tracking-[0.23em] text-cyan-400">
                                    Development timeline
                                </p>
                            </div>

                            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                                Release history
                            </h2>

                            <p className="mt-2 text-xs text-neutral-500">
                                A chronological overview of platform development.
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
                        <div className="space-y-10">
                            {groupedUpdates.map(([version, items]) => (
                                <div key={version} className="relative">
                                    <div className="mb-5 flex items-center gap-4">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-300">
                                            <FaTag />
                                        </div>

                                        <div>
                                            <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-neutral-600">
                                                Release version
                                            </p>

                                            <h3 className="mt-1 font-mono text-lg font-black text-white">
                                                v{version}
                                            </h3>
                                        </div>

                                        <div className="h-px flex-1 bg-gradient-to-r from-purple-500/30 to-transparent" />

                                        <span className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2 text-[9px] text-neutral-500">
                                            {items.length} changes
                                        </span>
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                        {items.map((item) => {
                                            const config =
                                                typeConfig[item.type] ||
                                                typeConfig.feature;

                                            const Icon = config.icon;
                                            const isExpanded = expanded === item.id;

                                            return (
                                                <article
                                                    key={item.id}
                                                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c0e18] transition duration-300 hover:-translate-y-1 hover:border-purple-400/25 hover:bg-[#101321] hover:shadow-[0_15px_45px_rgba(0,0,0,0.2)]"
                                                >
                                                    <div className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${config.gradient} to-transparent opacity-40 transition group-hover:opacity-70`} />

                                                    <div className="relative flex flex-1 flex-col p-5">
                                                        <div className="flex items-start justify-between gap-3">
                                                            <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${config.bg} ${config.border} ${config.color} transition group-hover:scale-110`}>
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

                                                                <span className="text-neutral-700">/</span>

                                                                <span className="font-mono text-[10px] text-neutral-600">
                                                                    v{item.version}
                                                                </span>
                                                            </div>

                                                            <h4 className="mt-3 text-lg font-black leading-snug text-white transition group-hover:text-purple-200">
                                                                {item.title}
                                                            </h4>

                                                            <p className="mt-3 text-xs leading-7 text-neutral-500">
                                                                {item.description}
                                                            </p>
                                                        </div>

                                                        {isExpanded && (
                                                            <div className="mt-5 rounded-xl border border-white/[0.07] bg-black/25 p-4">
                                                                <p className="mb-4 text-[9px] font-black uppercase tracking-[0.16em] text-neutral-500">
                                                                    Change details
                                                                </p>

                                                                <div className="space-y-3">
                                                                    {item.details.map((detail, index) => (
                                                                        <div
                                                                            key={index}
                                                                            className="flex items-start gap-2.5 text-[10px] leading-5 text-neutral-400"
                                                                        >
                                                                            <FaCheckCircle className="mt-1 shrink-0 text-emerald-400" />
                                                                            {detail}
                                                                        </div>
                                                                    ))}
                                                                </div>

                                                                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10px]">
                                                                    <span className="text-neutral-600">
                                                                        Release date
                                                                    </span>

                                                                    <span className="font-semibold text-neutral-300">
                                                                        {item.date}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        )}

                                                        <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                                                            <div className="flex items-center gap-2 text-[10px] text-neutral-600">
                                                                <FaCalendarAlt className="text-purple-400/70" />
                                                                {item.date}
                                                            </div>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setExpanded(
                                                                        isExpanded ? null : item.id
                                                                    )
                                                                }
                                                                aria-expanded={isExpanded}
                                                                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-black transition ${
                                                                    isExpanded
                                                                        ? "bg-purple-500/15 text-purple-300"
                                                                        : "text-neutral-500 hover:bg-purple-500/10 hover:text-purple-300"
                                                                }`}
                                                            >
                                                                {isExpanded
                                                                    ? "Show less"
                                                                    : "Details"}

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
                        <div className="rounded-3xl border border-dashed border-white/[0.12] bg-[#0c0e18] px-5 py-20 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/25 bg-purple-500/[0.08] text-2xl text-purple-300">
                                <FaSearch />
                            </div>

                            <h3 className="mt-6 text-xl font-black text-white">
                                No releases found
                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-xs leading-7 text-neutral-500">
                                No updates match your search or selected filters.
                                Try another keyword or reset your filters.
                            </p>

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 px-5 py-3 text-xs font-black text-white transition hover:-translate-y-1"
                            >
                                <FaTimes />
                                Clear filters
                            </button>
                        </div>
                    )}
                </section>

                <section className="mt-16 grid gap-5 lg:grid-cols-[1fr_1fr]">
                    <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c0e18] p-6 sm:p-8">
                        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple-500/[0.08] blur-3xl" />

                        <div className="relative flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-300">
                                <FaChartLine />
                            </div>

                            <div>
                                <h3 className="text-base font-black text-white">
                                    Continuous development
                                </h3>

                                <p className="mt-1 text-[10px] text-neutral-600">
                                    Platform evolution
                                </p>
                            </div>
                        </div>

                        <p className="relative mt-5 text-xs leading-7 text-neutral-500">
                            Brainwave combines interface improvements,
                            user management, AI-related modules, telemetry
                            and visualization components within one
                            extensible application architecture.
                        </p>

                        <div className="relative mt-6 grid grid-cols-2 gap-3">
                            <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                <FaDatabase className="text-purple-400" />
                                <p className="mt-3 text-xs font-bold text-white">
                                    Data management
                                </p>
                                <p className="mt-1 text-[9px] text-neutral-600">
                                    Backend and database
                                </p>
                            </div>

                            <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                <FaServer className="text-cyan-400" />
                                <p className="mt-3 text-xs font-bold text-white">
                                    System modules
                                </p>
                                <p className="mt-1 text-[9px] text-neutral-600">
                                    Application services
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-purple-500/15 bg-gradient-to-br from-purple-500/[0.09] via-[#0c0e18] to-[#0c0e18] p-6 sm:p-8">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                            <FaRegLightbulb />
                        </div>

                        <h3 className="mt-5 text-base font-black text-white">
                            Built for future improvements
                        </h3>

                        <p className="mt-3 text-xs leading-7 text-neutral-500">
                            The release history provides a structured overview
                            of the documented development stages and helps
                            users understand how the platform evolves.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-2 rounded-lg border border-purple-400/20 bg-purple-400/[0.08] px-3 py-2 text-[9px] font-bold text-purple-300">
                                <FaCube />
                                Modular architecture
                            </span>

                            <span className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-2 text-[9px] font-bold text-cyan-300">
                                <FaBolt />
                                Continuous updates
                            </span>
                        </div>
                    </div>
                </section>

                <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-7 text-center sm:flex-row sm:text-left">
                    <div className="flex items-center gap-2 text-[10px] text-neutral-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                        Brainwave / Release Center
                    </div>

                    <div className="flex items-center gap-3 text-[10px] text-neutral-600">
                        <span>{uiUpdates.length} documented updates</span>

                        <span className="h-1 w-1 rounded-full bg-neutral-700" />

                        <span className="font-mono text-purple-400/70">
                            v{CURRENT_VERSION}
                        </span>
                    </div>
                </footer>
            </div>
        </Section>
    );
};

export default Updates;