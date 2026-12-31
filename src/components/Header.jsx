import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import brainwave from "../assets/brainwave-symbol.svg";

import {
    FaBars,
    FaTimes,
    FaCircle,
    FaRocket,
    FaArrowRight,
    FaChevronDown,
    FaSearch,
    FaServer,
    FaClipboardList,
    FaBell,
    FaShieldAlt,
    FaUsers,
    FaBook,
    FaChartLine,
    FaSyncAlt,
    FaUserCircle,
    FaLayerGroup,
    FaCube,
    FaEnvelope,
    FaMicrochip,
    FaHome,
    FaHeart,
    FaNetworkWired,
    FaDatabase,
    FaGlobe,
} from "react-icons/fa";
import DarkMode from "./DarkMode";

const navigation = [
    {
        id: "dashboard",
        title: "Dashboard",
        url: "#dashboard",
        description: "System overview and analytics",
        icon: FaChartLine,
        group: "Workspace",
        primary: true,
    },
    {
        id: "global-search",
        title: "Global Search",
        url: "#global-search-suite",
        description: "Search across the platform",
        icon: FaSearch,
        group: "Workspace",
        primary: true,
    },
    {
        id: "documentation",
        title: "Documentation",
        url: "#documentation",
        description: "Technical documentation and guides",
        icon: FaBook,
        group: "Workspace",
    },
    {
        id: "system-status",
        title: "System Status",
        url: "#system-status-comprehensive-suite",
        description: "Infrastructure and service monitoring",
        icon: FaServer,
        group: "Monitoring",
        primary: true,
    },
    {
        id: "user-telemetry",
        title: "User Telemetry",
        url: "#telemetry",
        description: "User activity and telemetry analytics",
        icon: FaMicrochip,
        group: "Monitoring",
        primary: true,
    },
    {
        id: "integration-hub",
        title: "Integration Hub",
        url: "#integration-hub",
        description: "Application integrations and services",
        icon: FaLayerGroup,
        group: "Architecture",
        primary: true,
    },
    {
        id: "opengl",
        title: "3D Visualization",
        url: "#openGL",
        description: "Interactive three-dimensional visualization",
        icon: FaCube,
        group: "Architecture",
        primary: true,
    },
    {
        id: "admin-panel",
        title: "Admin Panel",
        url: "#admin",
        description: "Platform administration and configuration",
        icon: FaShieldAlt,
        group: "Management",
    },
    {
        id: "accounts",
        title: "Accounts",
        url: "#account",
        description: "User account management",
        icon: FaUserCircle,
        group: "Management",
    },
    {
        id: "activity-log",
        title: "Activity Log",
        url: "#activity-log-comprehensive",
        description: "System events and activity history",
        icon: FaClipboardList,
        group: "Management",
    },
    {
        id: "notifications",
        title: "Notifications",
        url: "#notifications-center-suite",
        description: "Platform alerts and notifications",
        icon: FaBell,
        group: "Management",
    },
    {
        id: "collaboration",
        title: "Collaboration",
        url: "#collaboration",
        description: "Team communication and collaboration",
        icon: FaUsers,
        group: "Community",
    },
    {
        id: "updates",
        title: "Updates",
        url: "#Updates",
        description: "Platform news and release information",
        icon: FaSyncAlt,
        group: "Community",
    },
    {
        id: "contact",
        title: "Contact",
        url: "#send-form",
        description: "Contact the Brainwave team",
        icon: FaEnvelope,
        group: "Community",
    },
    {
        id: "farewell",
        title: "Farewell with Brainwave",
        url: "#farewell",
        description: "Information about the platform",
        icon: FaHeart,
        group: "Platform",
    },
    {
        id: "footer",
        title: "Footer",
        url: "#footer",
        description: "Additional platform information",
        icon: FaGlobe,
        group: "Platform",
    },
];

const primaryNavigation = navigation.filter(
    (item) => item.primary
);

const groupedNavigation = navigation.reduce((groups, item) => {
    if (!groups[item.group]) {
        groups[item.group] = [];
    }

    groups[item.group].push(item);

    return groups;
}, {});

const Header = () => {
    const [openNavigation, setOpenNavigation] = useState(false);
    const [openPages, setOpenPages] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("#dashboard");
    const [searchQuery, setSearchQuery] = useState("");

    const pagesRef = useRef(null);
    const headerRef = useRef(null);

    const filteredNavigation = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) {
            return navigation;
        }

        return navigation.filter((item) => {
            return (
                item.title.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.group.toLowerCase().includes(query)
            );
        });
    }, [searchQuery]);

    const closeNavigation = useCallback(() => {
        setOpenNavigation(false);
        setOpenPages(false);
        setSearchQuery("");
    }, []);

    const toggleNavigation = useCallback(() => {
        setOpenNavigation((previous) => !previous);
        setOpenPages(false);
    }, []);

    const togglePages = useCallback(() => {
        setOpenPages((previous) => !previous);
        setSearchQuery("");
    }, []);

    const navigateTo = useCallback((url) => {
        setActiveSection(url);
        closeNavigation();
    }, [closeNavigation]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = navigation
                .map((item) => ({
                    url: item.url,
                    element: document.getElementById(
                        item.url.substring(1)
                    ),
                })).filter((item) => item.element);

            let currentSection = "";

            sections.forEach(({ url, element }) => {
                const position = element.getBoundingClientRect().top;

                if (position <= 180) {
                    currentSection = url;
                }
            });

            if (
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 5
            ) {
                const lastSection = sections[sections.length - 1];

                if (lastSection) {
                    currentSection = lastSection.url;
                }
            }

            if (currentSection) {
                setActiveSection(currentSection);
            } else if (window.scrollY < 100) {
                setActiveSection("#dashboard");
            }
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {document.body.style.overflow = openNavigation ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [openNavigation]);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (pagesRef.current && !pagesRef.current.contains(event.target)) {
                setOpenPages(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleOutsideClick
            );
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeNavigation();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [closeNavigation]);

    const isActive = (url) => {
        return activeSection === url;
    };

    const renderNavigationItem = (item, mobile = false) => {
        const Icon = item.icon;
        const active = isActive(item.url);

        return (
            <a key={item.id} href={item.url} onClick={() => navigateTo(item.url)} aria-current={active ? "location" : undefined} title={item.description} className={`
                    group relative flex items-center gap-2.5
                    rounded-xl transition-all duration-300
                    ${
                    mobile ? "px-4 py-3.5" : "px-3 py-2.5"
                }
                    ${
                    active ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/10 text-white" : "text-neutral-400 hover:bg-white/[0.05] hover:text-white"
                }
                `}
            >
                {active && (
                    <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-gradient-to-b from-purple-400 to-cyan-400" />
                )}

                <Icon className={`
                        shrink-0 text-sm transition-colors duration-300
                        ${
                        active ? "text-cyan-400" : "text-neutral-500 group-hover:text-purple-400"
                    }
                    `}
                />

                <span
                    className={`
                        min-w-0 truncate font-semibold
                        ${mobile ? "text-xs" : "text-[11px]"}
                    `}
                >
                    {item.title}
                </span>

                {mobile && (
                    <FaArrowRight className="ml-auto shrink-0 text-[10px] text-neutral-600 transition-all group-hover:translate-x-1 group-hover:text-cyan-400" />
                )}

                {!mobile && active && (
                    <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                )}
            </a>
        );
    };

    return (
        <header
            ref={headerRef}
            className={`
                fixed inset-x-0 top-0 z-[100]
                border-b backdrop-blur-2xl
                transition-all duration-500
                ${
                scrolled ? "border-purple-500/20 bg-[#070811]/[0.97] shadow-[0_12px_50px_rgba(0,0,0,0.55)]" : "border-white/[0.07] bg-[#080a12]/90"
            }
            `}
        >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 -top-28 h-52 w-52 rounded-full bg-pink-600/10 blur-[100px]" />

                <div className="absolute left-1/2 -top-32 h-56 w-56 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[110px]" />

                <div className="absolute -right-20 -top-28 h-52 w-52 rounded-full bg-cyan-500/10 blur-[100px]" />

                <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
            </div>

            <div className="relative mx-auto max-w-[1700px] px-4 sm:px-6 xl:px-10">
                <div className="flex min-h-[76px] items-center justify-between gap-5">

                    <a href="#dashboard" onClick={() => navigateTo("#dashboard")} aria-label="Brainwave home" className="group flex shrink-0 items-center gap-3">

                        <div className="relative flex h-11 w-11 items-center justify-center">
                            <div className="absolute inset-0 rounded-2xl bg-purple-500/25 blur-xl transition-all duration-500 group-hover:bg-cyan-400/35" />

                            <div className="absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10 transition-all duration-300 group-hover:border-cyan-400/40" />

                            <img src={brainwave} width={44} height={44} alt="Brainwave" className="relative z-10 h-11 w-11 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" />
                        </div>

                        <div className="flex flex-col">
                            <span className="text-xl font-black tracking-tight text-white">
                                BRAIN
                                <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                    WAVE
                                </span>
                            </span>

                            <span className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.25em] text-neutral-500 transition-colors group-hover:text-cyan-400">
                                Intelligent Information System
                            </span>
                        </div>
                    </a>

                    <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center 2xl:flex">

                        <div className="flex items-center gap-1 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-1.5">
                            {primaryNavigation.map((item) =>
                                renderNavigationItem(item)
                            )}

                            <div ref={pagesRef} className="relative">

                                <button type="button" onClick={togglePages} aria-expanded={openPages} aria-haspopup="true" className={`
                                        flex items-center gap-2 rounded-xl
                                        px-3 py-2.5 text-[11px] font-bold
                                        transition-all duration-300
                                        ${
                                        openPages ? "bg-purple-500/15 text-white" : "text-neutral-400 hover:bg-white/[0.05] hover:text-white"
                                    }
                                    `}
                                >
                                    ALL PAGES

                                    <FaChevronDown
                                        className={`
                                            text-[9px] transition-transform duration-300
                                            ${
                                            openPages ? "rotate-180 text-cyan-400" : ""
                                        }
                                        `}
                                    />
                                </button>

                                {openPages && (
                                    <div className="absolute right-0 top-full z-[110] mt-4 w-[650px] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d18]/[0.98] p-4 shadow-[0_25px_80px_rgba(0,0,0,0.7)] backdrop-blur-2xl">

                                        <div className="mb-4 flex items-center justify-between border-b border-white/[0.07] pb-4">
                                            <div>
                                                <p className="text-sm font-black uppercase tracking-wider text-white">
                                                    Brainwave Navigation
                                                </p>

                                                <p className="mt-1 text-[10px] text-neutral-500">
                                                    Access all platform sections
                                                </p>
                                            </div>

                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10">
                                                <FaLayerGroup className="text-sm text-purple-400" />
                                            </div>
                                        </div>

                                        <div className="mb-4 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3">
                                            <FaSearch className="shrink-0 text-xs text-neutral-500" />

                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={(event) =>
                                                    setSearchQuery(event.target.value)
                                                }
                                                placeholder="Search platform sections..."
                                                className="h-10 w-full bg-transparent text-xs text-white outline-none placeholder:text-neutral-600"
                                            />

                                            {searchQuery && (
                                                <button type="button" onClick={() => setSearchQuery("")} aria-label="Clear search" className="text-neutral-500 transition-colors hover:text-white">
                                                    <FaTimes className="text-xs" />
                                                </button>
                                            )}
                                        </div>

                                        {searchQuery ? (
                                            <div className="grid grid-cols-2 gap-2">
                                                {filteredNavigation.map((item) => {
                                                    const Icon = item.icon;
                                                    const active = isActive(item.url);

                                                    return (
                                                        <a
                                                            key={item.id}
                                                            href={item.url}
                                                            onClick={() => navigateTo(item.url)}
                                                            className={`
                                                                group flex min-w-0 items-center gap-3 rounded-xl border p-3 transition-all duration-300
                                                                ${
                                                                active ? "border-purple-500/30 bg-purple-500/10" : "border-white/[0.05] hover:border-cyan-500/20 hover:bg-white/[0.04]"
                                                            }
                                                            `}
                                                        >
                                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04]">
                                                                <Icon className="text-xs text-purple-400" />
                                                            </div>

                                                            <div className="min-w-0">
                                                                <p className="truncate text-[11px] font-bold text-white">
                                                                    {item.title}
                                                                </p>

                                                                <p className="mt-0.5 truncate text-[9px] text-neutral-500">
                                                                    {item.group}
                                                                </p>
                                                            </div>
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-2 gap-x-5 gap-y-5">
                                                {Object.entries(groupedNavigation).map(
                                                    ([group, items]) => (
                                                        <div key={group}>
                                                            <div className="mb-2 flex items-center gap-2 px-1">
                                                                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />

                                                                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-neutral-500">
                                                                    {group}
                                                                </p>
                                                            </div>

                                                            <div className="space-y-1">
                                                                {items.map((item) => {
                                                                    const Icon = item.icon;
                                                                    const active = isActive(item.url);

                                                                    return (
                                                                        <a key={item.id} href={item.url} onClick={() => navigateTo(item.url)} className={`
                                                                                group flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 transition-all duration-300
                                                                                ${
                                                                                active ? "bg-purple-500/10 text-white" : "text-neutral-400 hover:bg-white/[0.04] hover:text-white"
                                                                            }
                                                                            `}
                                                                        >
                                                                            <Icon
                                                                                className={`
                                                                                    shrink-0 text-xs
                                                                                    ${
                                                                                    active ? "text-cyan-400" : "text-neutral-500 group-hover:text-purple-400"
                                                                                }
                                                                                `}
                                                                            />

                                                                            <span className="min-w-0 flex-1 truncate text-[10px] font-semibold">
                                                                                {item.title}
                                                                            </span>

                                                                            {active && (
                                                                                <FaCircle className="text-[5px] text-cyan-400" />
                                                                            )}
                                                                        </a>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}

                                        {filteredNavigation.length === 0 && (
                                            <div className="py-8 text-center">
                                                <FaSearch className="mx-auto mb-3 text-xl text-neutral-700" />

                                                <p className="text-xs font-semibold text-neutral-400">
                                                    No sections found
                                                </p>

                                                <p className="mt-1 text-[10px] text-neutral-600">
                                                    Try another search term
                                                </p>
                                            </div>
                                        )}

                                        <div className="mt-4 flex items-center justify-between rounded-xl border border-purple-400/10 bg-gradient-to-r from-purple-500/[0.06] to-cyan-500/[0.04] px-3 py-3">
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-wider text-purple-300">
                                                    Brainwave Platform
                                                </p>

                                                <p className="mt-1 text-[10px] text-neutral-500">
                                                    Monitoring · Analytics · Telemetry · 3D Visualization
                                                </p>
                                            </div>

                                            <FaNetworkWired className="text-lg text-cyan-400/70" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </nav>

                    <div className="hidden shrink-0 items-center gap-3 lg:flex">
                        <div title="Brainwave platform" className="flex items-center gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] px-3 py-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />

                                <FaCircle className="relative h-2 w-2 text-emerald-400" />
                            </span>

                            <span className="text-[9px] font-extrabold tracking-wider text-emerald-300">
                                PLATFORM
                            </span>
                        </div>

                        <a href="#integration-hub" onClick={() => navigateTo("#integration-hub")} className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 px-4 py-3 text-[10px] font-black tracking-wider text-white shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                            <FaRocket className="relative z-10 transition-transform duration-300 group-hover:-rotate-12" />

                            <span className="relative z-10">
                                EXPLORE
                            </span>

                            <FaArrowRight className="relative z-10 text-[9px] transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    </div>

                    <button type="button" onClick={toggleNavigation} aria-label={openNavigation ? "Close navigation" : "Open navigation"} aria-expanded={openNavigation} aria-controls="brainwave-mobile-navigation" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-all duration-300 hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300 2xl:hidden">
                        {openNavigation ? (
                            <FaTimes className="text-lg" />
                        ) : (
                            <FaBars className="text-lg" />
                        )}
                    </button>
                </div>
            </div>

            <div
                id="brainwave-mobile-navigation"
                aria-hidden={!openNavigation}
                className={`
                    fixed inset-x-0 top-[76px] z-[100]
                    overflow-hidden border-t border-white/[0.07]
                    bg-[#080a12]/[0.99] backdrop-blur-2xl
                    transition-all duration-300 2xl:hidden
                    ${
                    openNavigation ? "max-h-[calc(100vh-76px)] opacity-100" : "pointer-events-none max-h-0 opacity-0"
                }
                `}
            >
                <div className="max-h-[calc(100vh-76px)] overflow-y-auto px-4 pb-8 pt-4 sm:px-6">

                    <div className="mb-4 flex items-center justify-between rounded-2xl border border-purple-500/15 bg-gradient-to-r from-pink-500/[0.06] via-purple-500/[0.06] to-cyan-500/[0.06] p-4">
                        <div>
                            <p className="text-xs font-black uppercase tracking-wider text-white">
                                Brainwave Workspace
                            </p>

                            <p className="mt-1 text-[10px] text-neutral-500">
                                Intelligent Information System
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                            <FaRocket className="text-sm text-cyan-400" />
                        </div>
                    </div>

                    <div className="mb-3 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3">
                        <FaSearch className="shrink-0 text-xs text-neutral-500" />

                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(event) =>
                                setSearchQuery(event.target.value)
                            }
                            placeholder="Find a platform section..."
                            className="h-11 w-full bg-transparent text-xs text-white outline-none placeholder:text-neutral-600"
                        />

                        {searchQuery && (
                            <button type="button" onClick={() => setSearchQuery("")} aria-label="Clear search" className="text-neutral-500 hover:text-white">
                                <FaTimes className="text-xs" />
                            </button>
                        )}
                    </div>

                    <nav aria-label="Mobile navigation" className="rounded-2xl border border-white/[0.08] bg-[#10111d]/80 p-2">
                        {searchQuery ? (
                            <>
                                <p className="px-4 pb-2 pt-2 text-[9px] font-black uppercase tracking-[0.2em] text-neutral-600">
                                    Search results
                                </p>

                                {filteredNavigation.map((item) =>
                                    renderNavigationItem(item, true)
                                )}

                                {filteredNavigation.length === 0 && (
                                    <p className="px-4 py-5 text-center text-xs text-neutral-500">
                                        No sections found
                                    </p>
                                )}
                            </>
                        ) : (
                            Object.entries(groupedNavigation).map(
                                ([group, items], index) => (
                                    <div key={group}>
                                        {index > 0 && (
                                            <div className="my-3 border-t border-white/[0.07]" />
                                        )}

                                        <p className="px-4 pb-2 pt-2 text-[9px] font-black uppercase tracking-[0.2em] text-neutral-600">
                                            {group}
                                        </p>

                                        {items.map((item) =>
                                            renderNavigationItem(item, true)
                                        )}
                                    </div>
                                )
                            )
                        )}
                    </nav>

                    <div className="mt-3 rounded-xl border border-purple-400/15 bg-purple-400/[0.04] px-4 py-3">
                        <div className="flex items-center gap-2">
                            <FaDatabase className="text-xs text-purple-400" />

                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                                Brainwave Architecture
                            </p>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                            Analytics · Database · User Telemetry · Integration · 3D Visualization
                        </p>
                    </div>

                    <a href="#integration-hub" onClick={() => navigateTo("#integration-hub")} className="group relative mt-3 flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 px-4 py-4 text-xs font-black tracking-wider text-white shadow-[0_0_25px_rgba(168,85,247,0.15)] transition-all duration-300">
                        <FaRocket className="relative z-10" />

                        <span className="relative z-10">
                            EXPLORE INTEGRATIONS
                        </span>

                        <FaArrowRight className="relative z-10 text-[10px]" />
                    </a>

                    <div className="mt-5 flex items-center justify-center gap-2">
                        <FaHome className="text-[9px] text-neutral-700" />

                        <p className="text-center text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-700">
                            Brainwave · Intelligent Information System
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;