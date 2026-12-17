
import React, { useState, useMemo, useEffect } from "react";
import {
    FiSearch,
    FiActivity,
    FiShield,
    FiUsers,
    FiDatabase,
    FiBell,
    FiCpu,
    FiGlobe,
    FiArrowUpRight,
    FiX,
    FiExternalLink,
    FiCode,
    FiZap,
    FiCommand,
    FiLayers,
    FiTerminal,
    FiChevronRight
} from "react-icons/fi";

const GlobalSearchApp = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [activeResultItem, setActiveResultItem] = useState(null);

    const globalDatabase = useMemo(() => [
        {
            id: "DOC-01",
            title: "User Management Architecture",
            category: "documentation",
            snippet: "Manage user profiles, access account information and interact with platform services securely.",
            path: "/docs/user-management",
            icon: FiUsers,
            badge: "Guide",
            accent: "text-violet-300 bg-violet-500/10 border-violet-400/30",
            glow: "hover:shadow-violet-500/10",
            color: "violet"
        },
        {
            id: "DOC-02",
            title: "Asynchronous API Pipeline & Endpoints",
            category: "documentation",
            snippet: "Utilizes standard fetch APIs combined with async/await syntax, robust try-catch error handling.",
            path: "/docs/api-pipeline",
            icon: FiCode,
            badge: "Technical",
            accent: "text-cyan-300 bg-cyan-500/10 border-cyan-400/30",
            glow: "hover:shadow-cyan-500/10",
            color: "cyan"
        },
        {
            id: "DOC-03",
            title: "Three.js 3D Graphics & OpenGL Shaders",
            category: "documentation",
            snippet: "Explore opportunities for integrating 3D content and interactive visual experiences using Three.js and OpenGL.",
            path: "/docs/graphics-opengl",
            icon: FiCpu,
            badge: "Graphics",
            accent: "text-fuchsia-300 bg-fuchsia-500/10 border-fuchsia-400/30",
            glow: "hover:shadow-fuchsia-500/10",
            color: "fuchsia"
        },
        {
            id: "GAME-101",
            title: "Cyberpunk 2077: Phantom Liberty (Ray Tracing Edition)",
            category: "games",
            snippet: "Open-world action RPG set in Night City. Tested with ray tracing enabled for optimal frame rate benchmarks.",
            path: "/shop/cyberpunk-2077",
            icon: FiGlobe,
            badge: "RPG / Action",
            accent: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
            glow: "hover:shadow-emerald-500/10",
            color: "emerald"
        },
        {
            id: "GAME-102",
            title: "The Witcher 3: Wild Hunt (DX12 Next-Gen)",
            category: "games",
            snippet: "Acclaimed dark fantasy role-playing game configured with DirectX 12 rendering and high-fidelity textures.",
            path: "/shop/witcher-3",
            icon: FiGlobe,
            badge: "RPG / Fantasy",
            accent: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
            glow: "hover:shadow-emerald-500/10",
            color: "emerald"
        },
        {
            id: "LOG-9842",
            title: "Activity Log: POST /api/v2/discussions",
            category: "telemetry",
            snippet: "User CyberDev_99 successfully executed discussion payload creation. Status 200 OK.",
            path: "/telemetry/activity-log",
            icon: FiActivity,
            badge: "API Log",
            accent: "text-purple-300 bg-purple-500/10 border-purple-400/30",
            glow: "hover:shadow-purple-500/10",
            color: "purple"
        },
        {
            id: "LOG-9840",
            title: "MongoDB Cluster Heartbeat Sync Daemon",
            category: "telemetry",
            snippet: "Primary replica set rs0-primary synchronized successfully across distributed worker nodes.",
            path: "/telemetry/system-status",
            icon: FiDatabase,
            badge: "Database",
            accent: "text-cyan-300 bg-cyan-500/10 border-cyan-400/30",
            glow: "hover:shadow-cyan-500/10",
            color: "cyan"
        },
        {
            id: "ADM-501",
            title: "Node.js API Gateway Health Probe",
            category: "admin",
            snippet: "Sub-20ms latency verified across all active worker instances. Uptime rate 99.98%.",
            path: "/admin/cluster-health",
            icon: FiShield,
            badge: "Diagnostics",
            accent: "text-amber-300 bg-amber-500/10 border-amber-400/30",
            glow: "hover:shadow-amber-500/10",
            color: "amber"
        },
        {
            id: "ADM-502",
            title: "Security Rate Limiter & JWT Guard",
            category: "admin",
            snippet: "Automated heuristics blocked brute-force attempts from subnet 185.220.101.5.",
            path: "/admin/security",
            icon: FiShield,
            badge: "Security",
            accent: "text-rose-300 bg-rose-500/10 border-rose-400/30",
            glow: "hover:shadow-rose-500/10",
            color: "rose"
        },
        {
            id: "NOTIF-901",
            title: "Security Audit Log Generated",
            category: "notifications",
            snippet: "Automated firewall daemon detected rapid token refresh requests. Rate limiter engaged.",
            path: "/notifications/center",
            icon: FiBell,
            badge: "Alert",
            accent: "text-rose-300 bg-rose-500/10 border-rose-400/30",
            glow: "hover:shadow-rose-500/10",
            color: "rose"
        },
        {
            id: "NOTIF-902",
            title: "Support Ticket #409 Resolved by Moderator",
            category: "notifications",
            snippet: "Inquiry regarding custom OpenGL shader compilation and GLFW window context parameters resolved.",
            path: "/support/ticket-409",
            icon: FiBell,
            badge: "Support",
            accent: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
            glow: "hover:shadow-emerald-500/10",
            color: "emerald"
        },
        {
            id: "USR-01",
            title: "CyberDev_99 (Platform Architect)",
            category: "users",
            snippet: "Fourth-year university student specializing in MERN-stack architecture, Three.js, C++, and OpenGL graphics.",
            path: "/users/cyberdev-99",
            icon: FiUsers,
            badge: "Developer",
            accent: "text-purple-300 bg-purple-500/10 border-purple-400/30",
            glow: "hover:shadow-purple-500/10",
            color: "purple"
        },
        {
            id: "USR-02",
            title: "Admin_Ghost (Lead Moderator & Streamer)",
            category: "users",
            snippet: "Manages community boards, global leaderboards, security rules, and tournament brackets.",
            path: "/users/admin-ghost",
            icon: FiUsers,
            badge: "Moderator",
            accent: "text-amber-300 bg-amber-500/10 border-amber-400/30",
            glow: "hover:shadow-amber-500/10",
            color: "amber"
        }
    ], []);

    const searchResults = useMemo(() => {
        return globalDatabase.filter((item) => {
            const matchesCategory =
                selectedCategory === "all" || item.category === selectedCategory;

            const query = searchQuery.toLowerCase().trim();

            const matchesQuery =
                query === "" ||
                item.title.toLowerCase().includes(query) ||
                item.snippet.toLowerCase().includes(query) ||
                item.id.toLowerCase().includes(query) ||
                item.badge.toLowerCase().includes(query);

            return matchesCategory && matchesQuery;
        });
    }, [searchQuery, selectedCategory, globalDatabase]);

    const categories = [
        { key: "all", label: "Everything", icon: FiLayers },
        { key: "documentation", label: "Docs & Guides", icon: FiCode },
        { key: "games", label: "Game Catalog", icon: FiGlobe },
        { key: "telemetry", label: "Telemetry & Logs", icon: FiActivity },
        { key: "admin", label: "Admin & Security", icon: FiShield },
        { key: "notifications", label: "Notifications", icon: FiBell },
        { key: "users", label: "Users & Roles", icon: FiUsers }
    ].map((category) => ({
        ...category,
        count: globalDatabase.filter(
            item => category.key === "all" || item.category === category.key
        ).length
    }));

    useEffect(() => {
        const handleKeyDown = (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                document.getElementById("global-search-input")?.focus();
            }

            if (event.key === "Escape") {
                setActiveResultItem(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const features = [
        {
            icon: FiGlobe,
            title: "Full-Site Indexing",
            description: "The global search engine indexes front-end views, back-end logs, and documentation files simultaneously.",
            color: "cyan",
            glow: "group-hover:shadow-cyan-500/10",
            iconColor: "text-cyan-300",
            iconBg: "bg-cyan-400/10 border-cyan-400/20"
        },
        {
            icon: FiZap,
            title: "Instant Query Engine",
            description: "Client-side in-memory caching ensures fast filter response times without unnecessary server round-trips.",
            color: "purple",
            glow: "group-hover:shadow-purple-500/10",
            iconColor: "text-purple-300",
            iconBg: "bg-purple-400/10 border-purple-400/20"
        },
        {
            icon: FiShield,
            title: "Secure Access Control",
            description: "Restricted admin panels and telemetry logs respect user permission hierarchies during search execution.",
            color: "emerald",
            glow: "group-hover:shadow-emerald-500/10",
            iconColor: "text-emerald-300",
            iconBg: "bg-emerald-400/10 border-emerald-400/20"
        }
    ];

    return (
        <section id="global-search-suite" className="relative min-h-screen overflow-hidden bg-[#070711] px-5 pb-24 pt-28 text-white md:px-8 md:pt-32 lg:px-12">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px] animate-pulse" />
                <div className="absolute -right-40 top-72 h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[160px]" />
                <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-fuchsia-600/10 blur-[150px]" />
                <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-emerald-500/[0.06] blur-[130px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.035)_1px,transparent_1px)] bg-[size:55px_55px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl">

                <div className="relative mb-10 overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#0c1020]/90 p-4 shadow-[0_0_30px_rgba(34,211,238,0.06)] backdrop-blur-xl">
                    <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-400 via-purple-500 to-fuchsia-500" />

                    <div className="flex flex-wrap items-center justify-between gap-4 pl-2">
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                                </span>
                                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                                    Indexing Engine Online
                                </span>
                            </div>

                            <span className="hidden h-5 w-px bg-white/10 sm:block" />

                            <span className="font-mono text-xs text-slate-400">
                                SYNC STATUS: <strong className="text-cyan-300">100%</strong>
                            </span>

                            <span className="font-mono text-xs text-slate-400">
                                INDEXED: <strong className="text-purple-300">{globalDatabase.length} ENTITIES</strong>
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <FiCommand className="text-cyan-400" />
                            <span className="font-mono text-xs text-slate-500">SHORTCUT</span>
                            <kbd className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-1 font-mono text-[11px] text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.08)]">
                                CTRL + K
                            </kbd>
                        </div>
                    </div>
                </div>

                <header className="mb-12">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/[0.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.08)]">
                        <FiTerminal className="text-sm" />
                        Universal Platform Query Core
                        <span className="ml-1 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,1)]" />
                    </div>

                    <h1 className="max-w-5xl text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                        Global Search &
                        <span className="block bg-gradient-to-r from-cyan-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(168,85,247,0.25)]">
                            Information Discovery
                        </span>
                    </h1>

                    <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-400 md:text-base">
                        Instantly search across publications, user profiles, system telemetry logs,
                        security rules, support tickets, and platform documentation.
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 rounded-xl border border-purple-400/20 bg-purple-500/[0.07] px-3 py-2">
                            <FiDatabase className="text-purple-300" />
                            <span className="font-mono text-[10px] uppercase tracking-wider text-purple-200">Global Database</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-500/[0.07] px-3 py-2">
                            <FiActivity className="text-cyan-300" />
                            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-200">Live Filtering</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.07] px-3 py-2">
                            <FiShield className="text-emerald-300" />
                            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-200">Secure Index</span>
                        </div>
                    </div>
                </header>

                <div className="group relative mb-9">
                    <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-cyan-500/50 via-purple-500/50 to-fuchsia-500/50 opacity-40 blur-md transition duration-500 group-focus-within:opacity-100" />

                    <div className="relative flex items-center rounded-3xl border border-cyan-400/30 bg-[#0c1020]/95 shadow-[0_0_35px_rgba(34,211,238,0.08)] backdrop-blur-xl transition duration-300 group-focus-within:border-cyan-300/70 group-focus-within:shadow-[0_0_40px_rgba(34,211,238,0.16)]">
                        <div className="flex shrink-0 items-center pl-5 md:pl-7">
                            <FiSearch className="text-xl text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                        </div>

                        <input
                            id="global-search-input"
                            type="text"
                            placeholder="Search OpenGL, Cyberpunk, Security, LOG-9842..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full min-w-0 bg-transparent px-4 py-6 text-sm text-white outline-none placeholder:text-slate-600 md:py-7 md:text-base"
                        />

                        {searchQuery ? (
                            <button
                                onClick={() => setSearchQuery("")}
                                className="mr-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-400/20 bg-rose-500/10 text-rose-300 transition hover:border-rose-400/50 hover:bg-rose-500/20 hover:shadow-[0_0_15px_rgba(244,63,94,0.2)]"
                                title="Clear search"
                            >
                                <FiX />
                            </button>
                        ) : (
                            <div className="mr-5 hidden shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-slate-500 sm:flex">
                                <span>ENTER</span>
                                <FiChevronRight />
                            </div>
                        )}
                    </div>
                </div>

                <div className="mb-10">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <span className="h-4 w-1 rounded-full bg-gradient-to-b from-cyan-300 to-purple-500 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
                            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                                Search Categories
                            </h2>
                        </div>
                        <span className="font-mono text-[10px] text-slate-600">
                            {categories.length} FILTERS AVAILABLE
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        {categories.map((cat) => {
                            const Icon = cat.icon;
                            const isActive = selectedCategory === cat.key;

                            return (
                                <button
                                    key={cat.key}
                                    onClick={() => setSelectedCategory(cat.key)}
                                    className={`group flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold transition-all duration-300 ${
                                        isActive
                                            ? "border-cyan-300/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.14)]"
                                            : "border-white/[0.07] bg-[#0c1020]/80 text-slate-400 hover:border-purple-400/40 hover:bg-purple-500/[0.07] hover:text-purple-200"
                                    }`}
                                >
                                    <Icon className={`text-sm ${isActive ? "text-cyan-300" : "text-slate-500 group-hover:text-purple-300"}`} />
                                    <span>{cat.label}</span>
                                    <span className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                                        isActive
                                            ? "bg-cyan-300/15 text-cyan-200"
                                            : "bg-white/[0.05] text-slate-500"
                                    }`}>
                                        {cat.count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0c1020]/70 px-4 py-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                        <FiActivity className="text-cyan-400" />
                        MATCHING ENTITIES:
                        <strong className="text-cyan-300">{searchResults.length}</strong>
                        <span className="text-slate-700">/</span>
                        <span>{globalDatabase.length}</span>
                    </div>

                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Query:
                        <span className="ml-2 text-purple-300">
                            {searchQuery || "ALL RECORDS"}
                        </span>
                    </div>
                </div>

                <div className="mb-16 space-y-4">
                    {searchResults.length > 0 ? (
                        searchResults.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveResultItem(item)}
                                    className={`group relative w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c1020]/85 p-5 text-left shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#11182b] hover:shadow-[0_0_30px_rgba(34,211,238,0.09)] md:p-6 ${item.glow}`}
                                >
                                    <div className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-500 to-fuchsia-500 opacity-0 transition group-hover:opacity-100" />
                                    <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/[0.04] blur-3xl transition group-hover:bg-cyan-400/[0.10]" />

                                    <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
                                        <div className="flex min-w-0 items-start gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.06)] transition duration-300 group-hover:border-cyan-300/50 group-hover:bg-cyan-400/15 group-hover:shadow-[0_0_22px_rgba(34,211,238,0.18)]">
                                                <Icon className="text-xl" />
                                            </div>

                                            <div className="min-w-0">
                                                <div className="mb-2 flex flex-wrap items-center gap-2">
                                                    <span className="font-mono text-[11px] font-bold tracking-wider text-cyan-300">
                                                        {item.id}
                                                    </span>
                                                    <span className="text-slate-700">/</span>
                                                    <span className={`rounded-md border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${item.accent}`}>
                                                        {item.badge}
                                                    </span>
                                                    <span className="text-slate-700">/</span>
                                                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                                                        {item.category}
                                                    </span>
                                                </div>

                                                <h3 className="text-base font-bold text-slate-100 transition-colors group-hover:text-cyan-200 md:text-lg">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">
                                                    {item.snippet}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/[0.05] pt-4 md:border-0 md:pt-0">
                                            <span className="font-mono text-[10px] text-slate-600">
                                                RESULT #{String(index + 1).padStart(2, "0")}
                                            </span>
                                            <span className="flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-2 text-xs font-bold text-cyan-300 transition group-hover:border-cyan-300/50 group-hover:bg-cyan-400/15 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.15)]">
                                                Inspect
                                                <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            );
                        })
                    ) : (
                        <div className="relative overflow-hidden rounded-3xl border border-rose-400/20 bg-[#0c1020]/90 px-6 py-16 text-center shadow-[0_0_30px_rgba(244,63,94,0.05)]">
                            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-500/10 text-rose-300 shadow-[0_0_25px_rgba(244,63,94,0.12)]">
                                <FiSearch className="text-3xl" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-200">
                                No Matching Entities Found
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                Try different keywords or select another search category.
                            </p>
                            <button
                                onClick={() => {
                                    setSearchQuery("");
                                    setSelectedCategory("all");
                                }}
                                className="mt-6 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-2.5 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                            >
                                Reset Search
                            </button>
                        </div>
                    )}
                </div>

                <div className="mb-5 flex items-center gap-2">
                    <span className="h-4 w-1 rounded-full bg-gradient-to-b from-purple-400 to-fuchsia-500 shadow-[0_0_10px_rgba(168,85,247,0.7)]" />
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                        Search Infrastructure
                    </h2>
                </div>

                <div className="grid gap-5 lg:grid-cols-3">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c1020]/85 p-6 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/30 hover:shadow-[0_0_30px_rgba(168,85,247,0.08)] ${feature.glow}`}
                            >
                                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-purple-500/[0.05] blur-3xl transition group-hover:bg-purple-500/[0.12]" />

                                <div className="relative">
                                    <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border ${feature.iconBg} ${feature.iconColor} transition group-hover:scale-110`}>
                                        <Icon className="text-xl" />
                                    </div>

                                    <h3 className="text-lg font-bold text-white transition group-hover:text-cyan-200">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-400">
                                        {feature.description}
                                    </p>

                                    <div className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-600">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                                        System Module Active
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-6">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-600">
                        <FiCpu className="text-purple-400" />
                        Global Search Core
                        <span className="text-slate-700">|</span>
                        v2.0.0
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                        All Systems Operational
                    </div>
                </div>

                {activeResultItem && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
                        onClick={() => setActiveResultItem(null)}
                    >
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="entity-modal-title"
                            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#0b1020] p-6 shadow-[0_0_60px_rgba(34,211,238,0.12)] md:p-8"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500" />
                            <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-purple-500/10 blur-[90px]" />
                            <div className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-cyan-500/10 blur-[90px]" />

                            <div className="relative">
                                <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                                    <div className="flex min-w-0 flex-wrap items-center gap-3">
                                        <span className="font-mono text-lg font-bold tracking-wider text-cyan-300">
                                            {activeResultItem.id}
                                        </span>
                                        <span className={`rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${activeResultItem.accent}`}>
                                            {activeResultItem.badge}
                                        </span>
                                    </div>

                                    <button
                                        onClick={() => setActiveResultItem(null)}
                                        className="flex h-9 shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs text-slate-400 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-300"
                                    >
                                        <FiX />
                                        Close
                                    </button>
                                </div>

                                <h3
                                    id="entity-modal-title"
                                    className="text-xl font-black leading-snug text-white md:text-2xl"
                                >
                                    {activeResultItem.title}
                                </h3>

                                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl border border-purple-400/20 bg-purple-500/[0.06] p-4">
                                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                                            Category
                                        </span>
                                        <p className="mt-2 text-sm font-bold capitalize text-purple-300">
                                            {activeResultItem.category}
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-cyan-400/20 bg-cyan-500/[0.06] p-4">
                                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                                            Virtual Path
                                        </span>
                                        <p className="mt-2 break-all font-mono text-xs font-bold text-cyan-300">
                                            {activeResultItem.path}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#080d19] p-5">
                                    <div className="mb-3 flex items-center gap-2">
                                        <FiTerminal className="text-cyan-400" />
                                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                                            Entity Description
                                        </span>
                                    </div>
                                    <p className="text-sm leading-7 text-slate-300">
                                        {activeResultItem.snippet}
                                    </p>
                                </div>

                                <div className="mt-4 rounded-2xl border border-emerald-400/15 bg-emerald-500/[0.04] p-5">
                                    <div className="mb-3 flex items-center gap-2">
                                        <FiShield className="text-emerald-400" />
                                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-300">
                                            Indexed Entity Data
                                        </span>
                                    </div>

                                    <div className="space-y-2 font-mono text-[11px] text-slate-400">
                                        <div className="flex justify-between gap-3">
                                            <span>Status</span>
                                            <strong className="text-emerald-300">VERIFIED_INDEXED</strong>
                                        </div>
                                        <div className="flex justify-between gap-3">
                                            <span>Access Level</span>
                                            <strong className="text-cyan-300">PUBLIC / AUTHENTICATED</strong>
                                        </div>
                                        <div className="flex justify-between gap-3">
                                            <span>Cache Status</span>
                                            <strong className="text-purple-300">MEMORY_OPTIMIZED</strong>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-7 flex flex-col-reverse justify-end gap-3 sm:flex-row">
                                    <button
                                        onClick={() => setActiveResultItem(null)}
                                        className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-xs font-bold text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={() => {
                                            const targetPath = activeResultItem.path;
                                            setActiveResultItem(null);
                                            window.location.assign(targetPath);
                                        }}
                                        className="flex items-center justify-center gap-2 rounded-xl border border-cyan-300/40 bg-cyan-400/15 px-5 py-3 text-xs font-black text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.12)] transition hover:border-cyan-200/70 hover:bg-cyan-400/25 hover:shadow-[0_0_28px_rgba(34,211,238,0.25)]"
                                    >
                                        Go To Target Route
                                        <FiExternalLink />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
};

export default GlobalSearchApp;
