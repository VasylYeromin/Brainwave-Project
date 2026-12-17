
import React, {
    useCallback,
    useEffect,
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
    FaCode,
    FaSyncAlt,
    FaUserCircle,
    FaLayerGroup,
    FaCube,
    FaEnvelope,
    FaMicrochip,
} from "react-icons/fa";

import {
    enablePageScroll,
    disablePageScroll,
} from "scroll-lock";

/*
 * Brainwave navigation.
 *
 * IMPORTANT:
 * Each href must match the id of its corresponding section in App.jsx.
 */

const navigation = [
    {
        id: "global-search",
        title: "Global Search",
        url: "#global-search-suite",
        description: "Search across the workspace",
        icon: FaSearch,
        group: "Workspace",
    },
    {
        id: "documentation",
        title: "Documentation",
        url: "#documentation",
        description: "Explore system documentation",
        icon: FaBook,
        group: "Workspace",
    },
    {
        id: "dashboard",
        title: "Dashboard",
        url: "#dashboard",
        description: "Overview and system analytics",
        icon: FaChartLine,
        group: "Monitoring",
        primary: true,
    },
    {
        id: "system-status",
        title: "System Status",
        url: "#system-status-comprehensive-suite",
        description: "Monitor system components",
        icon: FaServer,
        group: "Monitoring",
        primary: true,
    },
    {
        id: "user-telemetry",
        title: "User Telemetry",
        url: "#telemetry",
        description: "Explore telemetry information",
        icon: FaMicrochip,
        group: "Monitoring",
        primary: true,
    },
    {
        id: "integration-hub",
        title: "Integration Hub",
        url: "#integration-hub",
        description: "Manage application integrations",
        icon: FaLayerGroup,
        group: "Architecture",
        primary: true,
    },
    {
        id: "opengl",
        title: "3D Visualization",
        url: "#openGL",
        description: "Explore 3D rendering",
        icon: FaCube,
        group: "Architecture",
        primary: true,
    },
    {
        id: "admin-panel",
        title: "Admin Panel",
        url: "#admin",
        description: "Manage system administration",
        icon: FaShieldAlt,
        group: "Management",
    },
    {
        id: "accounts",
        title: "Accounts",
        url: "#account",
        description: "Manage user accounts",
        icon: FaUserCircle,
        group: "Management",
    },
    {
        id: "activity-log",
        title: "Activity Log",
        url: "#activity-log-comprehensive",
        description: "Review system activity",
        icon: FaClipboardList,
        group: "Management",
    },
    {
        id: "notifications",
        title: "Notifications",
        url: "#notifications-center-suite",
        description: "View system notifications",
        icon: FaBell,
        group: "Management",
    },
    {
        id: "collaboration",
        title: "Collaboration",
        url: "#collaboration",
        description: "Connect and collaborate",
        icon: FaUsers,
        group: "Community",
    },
    {
        id: "updates",
        title: "Updates",
        url: "#Updates",
        description: "Latest platform updates",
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
        title: "Farewell",
        url: "#farewell",
        description: "Project closing section",
        icon: FaRocket,
        group: "Other",
    },
    {
        id: "footer",
        title: "Footer",
        url: "#footer",
        description: "Additional information",
        icon: FaLayerGroup,
        group: "Other",
    },
];

const primaryNavigation = navigation.filter(
    (item) => item.primary
);

const moreNavigation = navigation.filter(
    (item) => !item.primary
);

const Header = () => {
    const [openNavigation, setOpenNavigation] = useState(false);
    const [openMore, setOpenMore] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("#dashboard");

    const moreRef = useRef(null);

    const closeNavigation = useCallback(() => {
        setOpenNavigation(false);
        setOpenMore(false);
        enablePageScroll();
    }, []);

    const toggleNavigation = useCallback(() => {
        setOpenNavigation((previous) => !previous);
        setOpenMore(false);
    }, []);

    const toggleMore = useCallback(() => {
        setOpenMore((previous) => !previous);
    }, []);

    /*
     * Scroll tracking.
     * The active navigation item follows the visible page section.
     */
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 25);

            const sections = navigation
                .map((item) => document.getElementById(item.url.slice(1)))
                .filter(Boolean);

            let currentSection = "";

            sections.forEach((section) => {
                const position = section.getBoundingClientRect().top;

                if (position <= 170) {
                    currentSection = `#${section.id}`;
                }
            });

            if (
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 5
            ) {
                const lastSection = sections[sections.length - 1];

                if (lastSection) {
                    currentSection = `#${lastSection.id}`;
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

    /*
     * Lock page scrolling when mobile navigation is open.
     */
    useEffect(() => {
        if (openNavigation) {
            disablePageScroll();
        } else {
            enablePageScroll();
        }

        return () => {
            enablePageScroll();
        };
    }, [openNavigation]);

    /*
     * Close More Pages when clicking outside.
     */
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                moreRef.current &&
                !moreRef.current.contains(event.target)
            ) {
                setOpenMore(false);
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

    /*
     * Escape closes both navigation menus.
     */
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

    const isActive = (url) => activeSection === url;

    const renderNavigationItem = (item, mobile = false) => {
        const Icon = item.icon;
        const active = isActive(item.url);

        return (
            <a
                key={item.id}
                href={item.url}
                onClick={closeNavigation}
                aria-current={active ? "location" : undefined}
                className={`
                    group relative flex items-center gap-3 rounded-xl
                    transition-all duration-300
                    ${mobile ? "px-4 py-3.5" : "px-3 py-2.5"}
                    ${
                    active
                        ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/10 text-white"
                        : "text-neutral-400 hover:bg-white/[0.05] hover:text-white"
                }
                `}
            >
                {active && (
                    <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-gradient-to-b from-purple-400 to-cyan-400" />
                )}

                <Icon
                    className={`
                        shrink-0 text-sm transition-colors duration-300
                        ${
                        active
                            ? "text-cyan-400"
                            : "text-neutral-500 group-hover:text-purple-400"
                    }
                    `}
                />

                <span
                    className={`font-semibold ${
                        mobile ? "text-xs" : "text-[11px]"
                    }`}
                >
                    {item.title}
                </span>

                {mobile && (
                    <FaArrowRight className="ml-auto text-[10px] text-neutral-600 transition-all group-hover:translate-x-1 group-hover:text-cyan-400" />
                )}
            </a>
        );
    };

    return (
        <header
            className={`
                fixed inset-x-0 top-0 z-[100]
                border-b backdrop-blur-2xl
                transition-all duration-500
                ${
                scrolled
                    ? "border-purple-500/20 bg-[#070811]/95 shadow-[0_12px_50px_rgba(0,0,0,0.55)]"
                    : "border-white/[0.07] bg-[#080a12]/85"
            }
            `}
        >
            {/* Background effects */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 -top-28 h-52 w-52 rounded-full bg-pink-600/10 blur-[100px]" />
                <div className="absolute left-1/2 -top-32 h-56 w-56 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[110px]" />
                <div className="absolute -right-20 -top-28 h-52 w-52 rounded-full bg-cyan-500/10 blur-[100px]" />

                <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            </div>

            <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 xl:px-10">
                <div className="flex h-[78px] items-center justify-between gap-5">

                    {/* Logo */}
                    <a
                        href="#dashboard"
                        onClick={closeNavigation}
                        aria-label="Brainwave home"
                        className="group flex shrink-0 items-center gap-3"
                    >
                        <div className="relative flex h-11 w-11 items-center justify-center">
                            <div className="absolute inset-0 rounded-2xl bg-purple-500/25 blur-xl transition-all duration-500 group-hover:bg-cyan-400/35" />

                            <div className="absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10 transition-all duration-300 group-hover:border-cyan-400/40" />

                            <img
                                src={brainwave}
                                width={44}
                                height={44}
                                alt="Brainwave"
                                className="relative z-10 h-11 w-11 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                            />
                        </div>

                        <div className="flex flex-col">
                            <span className="text-xl font-black tracking-tight text-white">
                                BRAIN
                                <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                    WAVE
                                </span>
                            </span>

                            <span className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.3em] text-neutral-500 transition-colors group-hover:text-cyan-400">
                                Intelligent Information System
                            </span>
                        </div>
                    </a>

                    {/* Desktop navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden flex-1 items-center justify-center xl:flex"
                    >
                        <div className="flex items-center gap-1 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-1.5">
                            {primaryNavigation.map((item) =>
                                renderNavigationItem(item)
                            )}

                            {/* More Pages */}
                            <div ref={moreRef} className="relative">
                                <button
                                    type="button"
                                    onClick={toggleMore}
                                    aria-expanded={openMore}
                                    aria-haspopup="true"
                                    className={`
                                        flex items-center gap-2 rounded-xl
                                        px-3 py-2.5 text-[11px] font-bold
                                        transition-all duration-300
                                        ${
                                        openMore
                                            ? "bg-purple-500/15 text-white"
                                            : "text-neutral-400 hover:bg-white/[0.05] hover:text-white"
                                    }
                                    `}
                                >
                                    MORE PAGES

                                    <FaChevronDown
                                        className={`text-[9px] transition-transform duration-300 ${
                                            openMore
                                                ? "rotate-180 text-cyan-400"
                                                : ""
                                        }`}
                                    />
                                </button>

                                {openMore && (
                                    <div className="absolute right-0 top-full z-[110] mt-4 w-[360px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e19]/[0.98] p-3 shadow-[0_20px_70px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
                                        <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] px-2 pb-3">
                                            <div>
                                                <p className="text-xs font-black uppercase tracking-wider text-white">
                                                    Explore Brainwave
                                                </p>

                                                <p className="mt-1 text-[10px] text-neutral-500">
                                                    All application sections
                                                </p>
                                            </div>

                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/20 bg-purple-500/10">
                                                <FaLayerGroup className="text-xs text-purple-400" />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-1">
                                            {moreNavigation.map((item) => {
                                                const Icon = item.icon;
                                                const active = isActive(item.url);

                                                return (
                                                    <a
                                                        key={item.id}
                                                        href={item.url}
                                                        onClick={closeNavigation}
                                                        className={`
                                                            group flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-3
                                                            transition-all duration-300
                                                            ${
                                                            active
                                                                ? "border-purple-500/20 bg-purple-500/10"
                                                                : "border-transparent hover:border-white/[0.07] hover:bg-white/[0.04]"
                                                        }
                                                        `}
                                                    >
                                                        <Icon
                                                            className={`shrink-0 text-xs ${
                                                                active
                                                                    ? "text-cyan-400"
                                                                    : "text-neutral-500 group-hover:text-purple-400"
                                                            }`}
                                                        />

                                                        <span
                                                            className={`truncate text-[10px] font-semibold ${
                                                                active
                                                                    ? "text-white"
                                                                    : "text-neutral-400 group-hover:text-white"
                                                            }`}
                                                        >
                                                            {item.title}
                                                        </span>
                                                    </a>
                                                );
                                            })}
                                        </div>

                                        <div className="mt-3 rounded-xl border border-purple-400/10 bg-purple-400/[0.04] px-3 py-2">
                                            <p className="text-[9px] font-bold uppercase tracking-wider text-purple-300">
                                                Brainwave Workspace
                                            </p>
                                            <p className="mt-1 text-[10px] text-neutral-500">
                                                Monitoring · Telemetry · Integration · Visualization
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </nav>

                    {/* Desktop actions */}
                    <div className="hidden shrink-0 items-center gap-3 lg:flex">
                        <div
                            title="Brainwave interface"
                            className="flex items-center gap-2 rounded-xl border border-purple-400/15 bg-purple-400/[0.05] px-3 py-2"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-50" />
                                <FaCircle className="relative h-2 w-2 text-purple-400" />
                            </span>

                            <span className="text-[10px] font-extrabold tracking-wider text-purple-300">
                                BRAINWAVE
                            </span>
                        </div>

                        <a
                            href="#integration-hub"
                            onClick={closeNavigation}
                            className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 px-4 py-3 text-[10px] font-black tracking-wider text-white shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]"
                        >
                            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                            <FaRocket className="relative z-10 transition-transform duration-300 group-hover:-rotate-12" />

                            <span className="relative z-10">
                                EXPLORE
                            </span>

                            <FaArrowRight className="relative z-10 text-[9px] transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        type="button"
                        onClick={toggleNavigation}
                        aria-label={
                            openNavigation
                                ? "Close navigation"
                                : "Open navigation"
                        }
                        aria-expanded={openNavigation}
                        aria-controls="brainwave-mobile-navigation"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-all duration-300 hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300 xl:hidden"
                    >
                        {openNavigation ? (
                            <FaTimes className="text-lg" />
                        ) : (
                            <FaBars className="text-lg" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile navigation */}
            <div
                id="brainwave-mobile-navigation"
                aria-hidden={!openNavigation}
                className={`
                    overflow-hidden border-t border-white/[0.07]
                    bg-[#080a12]/[0.98] transition-all duration-300 xl:hidden
                    ${
                    openNavigation
                        ? "max-h-[85vh] opacity-100"
                        : "pointer-events-none max-h-0 opacity-0"
                }
                `}
            >
                <div className="max-h-[85vh] overflow-y-auto px-4 pb-6 pt-4 sm:px-6">

                    {/* Mobile heading */}
                    <div className="mb-4 flex items-center justify-between rounded-2xl border border-purple-500/15 bg-gradient-to-r from-pink-500/[0.06] via-purple-500/[0.06] to-cyan-500/[0.06] p-4">
                        <div>
                            <p className="text-xs font-black uppercase tracking-wider text-white">
                                Brainwave Workspace
                            </p>

                            <p className="mt-1 text-[10px] text-neutral-500">
                                System monitoring and management
                            </p>
                        </div>

                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                            <FaRocket className="text-sm text-cyan-400" />
                        </div>
                    </div>

                    {/* Primary mobile links */}
                    <nav
                        aria-label="Mobile navigation"
                        className="rounded-2xl border border-white/[0.08] bg-[#10111d]/80 p-2"
                    >
                        <p className="px-4 pb-2 pt-2 text-[9px] font-black uppercase tracking-[0.2em] text-neutral-600">
                            Main sections
                        </p>

                        {primaryNavigation.map((item) =>
                            renderNavigationItem(item, true)
                        )}

                        <div className="my-3 border-t border-white/[0.07]" />

                        <p className="px-4 pb-2 pt-2 text-[9px] font-black uppercase tracking-[0.2em] text-neutral-600">
                            More sections
                        </p>

                        {moreNavigation.map((item) =>
                            renderNavigationItem(item, true)
                        )}
                    </nav>

                    {/* Mobile footer */}
                    <div className="mt-3 rounded-xl border border-purple-400/15 bg-purple-400/[0.04] px-4 py-3">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                            Brainwave Platform
                        </p>

                        <p className="mt-1 text-xs text-neutral-400">
                            Telemetry · Integration · 3D Visualization
                        </p>
                    </div>

                    <a
                        href="#integration-hub"
                        onClick={closeNavigation}
                        className="group relative mt-3 flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 px-4 py-4 text-xs font-black tracking-wider text-white shadow-[0_0_25px_rgba(168,85,247,0.15)] transition-all duration-300"
                    >
                        <FaRocket className="relative z-10" />

                        <span className="relative z-10">
                            EXPLORE INTEGRATIONS
                        </span>

                        <FaArrowRight className="relative z-10 text-[10px]" />
                    </a>

                    <p className="mt-5 text-center text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-700">
                        Brainwave · Intelligent Information System
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Header;
