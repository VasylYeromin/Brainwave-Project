
import React, { useEffect, useMemo, useState } from "react";
import {
    FiActivity,
    FiAlertCircle,
    FiBell,
    FiCheck,
    FiCheckCircle,
    FiChevronRight,
    FiClock,
    FiDatabase,
    FiEye,
    FiInbox,
    FiLayers,
    FiMoreHorizontal,
    FiRefreshCw,
    FiSearch,
    FiServer,
    FiShield,
    FiTrash2,
    FiX,
    FiZap,
} from "react-icons/fi";

const INITIAL_NOTIFICATIONS = [
    {
        id: "NOTIF-901",
        title: "Security Audit Log Generated",
        category: "security",
        timestamp: "2026-10-14 15:10:22",
        read: false,
        severity: "high",
        source: "Node.js Firewall Daemon",
        description:
            "Automated security audit detected a series of rapid token refresh requests. The rate limiter successfully engaged and prevented further suspicious activity.",
        payloadData: {
            ip: "10.0.4.12",
            action: "JWT Refresh",
            status: "Mitigated",
        },
    },
    {
        id: "NOTIF-902",
        title: "Support Ticket #409 Resolved",
        category: "support",
        timestamp: "2026-10-14 14:45:00",
        read: false,
        severity: "normal",
        source: "Moderator Support Desk",
        description:
            "Your inquiry regarding custom OpenGL shader compilation and GLFW window context parameters has been resolved by the support team.",
        payloadData: {
            ticketId: "#409",
            category: "OpenGL / C++",
            assignedTo: "Admin_Ghost",
        },
    },
    {
        id: "NOTIF-903",
        title: "MongoDB Cluster Synchronization",
        category: "system",
        timestamp: "2026-10-14 14:12:15",
        read: true,
        severity: "info",
        source: "MongoDB Atlas Primary",
        description:
            "The primary cluster successfully completed automated index rebuilding and memory compaction. No data latency anomalies were reported.",
        payloadData: {
            shard: "rs0-primary",
            duration: "1.4s",
            documentsIndexed: "148,920",
        },
    },
    {
        id: "NOTIF-904",
        title: "Platform Update v2.5 Available",
        category: "system",
        timestamp: "2026-10-14 12:30:40",
        read: true,
        severity: "normal",
        source: "Release Pipeline",
        description:
            "Version 2.5 introduces enhanced Three.js rendering controls, optimized interface components and faster asynchronous API routing.",
        payloadData: {
            version: "2.5.0",
            branch: "main",
            build: "stable",
        },
    },
    {
        id: "NOTIF-905",
        title: "Failed Login Attempt Blocked",
        category: "security",
        timestamp: "2026-10-14 11:05:18",
        read: false,
        severity: "high",
        source: "Authentication Gateway",
        description:
            "Multiple consecutive failed login attempts were detected from an untrusted network. The account was temporarily locked as a protective measure.",
        payloadData: {
            username: "Guest_Root",
            subnet: "185.220.101.5",
            action: "IP Blacklisted",
        },
    },
    {
        id: "NOTIF-906",
        title: "Community Discussion Featured",
        category: "support",
        timestamp: "2026-10-14 10:15:00",
        read: true,
        severity: "normal",
        source: "Community Board Engine",
        description:
            "The discussion about advanced C++ shader pipelines in OpenGL has been selected as featured community content.",
        payloadData: {
            threadId: "disc-884",
            upvotes: "142",
            replies: "38",
        },
    },
    {
        id: "NOTIF-907",
        title: "Daily Telemetry Export Ready",
        category: "system",
        timestamp: "2026-10-14 08:00:00",
        read: true,
        severity: "info",
        source: "Telemetry Service",
        description:
            "The scheduled activity log export has been successfully generated and compiled into cloud storage.",
        payloadData: {
            format: "CSV",
            size: "2.4 MB",
            records: "14,892",
        },
    },
];

const CATEGORIES = [
    {
        id: "all",
        label: "All events",
        icon: FiInbox,
    },
    {
        id: "unread",
        label: "Unread",
        icon: FiBell,
    },
    {
        id: "system",
        label: "System",
        icon: FiServer,
    },
    {
        id: "security",
        label: "Security",
        icon: FiShield,
    },
    {
        id: "support",
        label: "Support",
        icon: FiLayers,
    },
];

const CATEGORY_STYLES = {
    security: {
        label: "Security",
        icon: FiShield,
        color: "text-rose-300",
        background: "bg-rose-500/10",
        border: "border-rose-400/20",
        dot: "bg-rose-400",
    },
    support: {
        label: "Support",
        icon: FiBell,
        color: "text-purple-300",
        background: "bg-purple-500/10",
        border: "border-purple-400/20",
        dot: "bg-purple-400",
    },
    system: {
        label: "System",
        icon: FiActivity,
        color: "text-cyan-300",
        background: "bg-cyan-500/10",
        border: "border-cyan-400/20",
        dot: "bg-cyan-400",
    },
};

const SEVERITY_STYLES = {
    high: "text-rose-300 bg-rose-500/10 border-rose-400/20",
    normal: "text-emerald-300 bg-emerald-500/10 border-emerald-400/20",
    info: "text-cyan-300 bg-cyan-500/10 border-cyan-400/20",
};

const NotificationsCenterApp = () => {
    const [notifications, setNotifications] = useState(
        INITIAL_NOTIFICATIONS
    );

    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedId, setSelectedId] = useState("NOTIF-901");
    const [showDetails, setShowDetails] = useState(true);

    const unreadCount = notifications.filter((item) => !item.read).length;

    const readCount = notifications.length - unreadCount;

    const selectedNotification = notifications.find((item) => item.id === selectedId) || null;

    const filteredNotifications = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return notifications.filter((item) => {
            const matchesFilter = filter === "all" || (filter === "unread" && !item.read) || item.category === filter;

            const matchesSearch = !query ||
                [
                    item.id,
                    item.title,
                    item.description,
                    item.source,
                    item.category,
                    item.severity,
                ].some((value) =>
                    String(value).toLowerCase().includes(query)
                );

            return matchesFilter && matchesSearch;
        });
    }, [notifications, filter, searchQuery]);

    const categoryCounts = {
        all: notifications.length,
        unread: unreadCount,
        system: notifications.filter(
            (item) => item.category === "system"
        ).length,
        security: notifications.filter(
            (item) => item.category === "security"
        ).length,
        support: notifications.filter(
            (item) => item.category === "support"
        ).length,
    };

    const selectNotification = (notification) => {
        setSelectedId(notification.id);
        setShowDetails(true);

        if (!notification.read) {
            setNotifications((previous) =>
                previous.map((item) =>
                    item.id === notification.id
                        ? { ...item, read: true }
                        : item
                )
            );
        }
    };

    const toggleReadStatus = (id, event) => {
        if (event) {
            event.stopPropagation();
        }

        setNotifications((previous) =>
            previous.map((item) =>
                item.id === id
                    ? { ...item, read: !item.read }
                    : item
            )
        );
    };

    const markAllAsRead = () => {
        setNotifications((previous) =>
            previous.map((item) => ({
                ...item,
                read: true,
            }))
        );
    };

    const deleteNotification = (id, event) => {
        if (event) {
            event.stopPropagation();
        }

        setNotifications((previous) =>
            previous.filter((item) => item.id !== id)
        );

        if (selectedId === id) {
            setSelectedId(null);
        }
    };

    const clearReadNotifications = () => {
        setNotifications((previous) =>
            previous.filter((item) => !item.read)
        );

        if (
            selectedNotification &&
            selectedNotification.read
        ) {
            setSelectedId(null);
        }
    };

    const resetFilters = () => {
        setFilter("all");
        setSearchQuery("");
    };

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setShowDetails(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const stats = [
        {
            label: "Total events",
            value: notifications.length,
            icon: FiLayers,
            color: "text-purple-300",
            description: "Recorded notifications",
        },
        {
            label: "Unread events",
            value: unreadCount,
            icon: FiAlertCircle,
            color: "text-rose-300",
            description: "Require attention",
        },
        {
            label: "Acknowledged",
            value: readCount,
            icon: FiCheckCircle,
            color: "text-emerald-300",
            description: "Already reviewed",
        },
        {
            label: "System status",
            value: "ONLINE",
            icon: FiActivity,
            color: "text-cyan-300",
            description: "Demo interface status",
        },
    ];

    return (
        <section id="notifications-center-suite" className="relative min-h-screen overflow-hidden bg-[#080912] px-4 pb-24 pt-28 text-white sm:px-6 lg:px-10 lg:pt-32">

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />
                <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
                <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-pink-600/[0.07] blur-[140px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.025)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
            </div>

            <div className="relative mx-auto max-w-[1500px]">

                <div className="mb-9 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#10111d]/80 px-5 py-4 backdrop-blur-xl">
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-400/10 text-purple-300">
                            <FiActivity />
                        </div>

                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-white">
                                Brainwave Operations
                            </p>

                            <p className="mt-1 text-[10px] text-slate-500">
                                Notification Intelligence Center
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                            </span>

                            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                                Interface active
                            </span>
                        </div>

                        <div className="hidden h-5 w-px bg-white/10 sm:block" />

                        <span className="font-mono text-[10px] text-slate-500">
                            MODULE / NOTIFICATIONS
                        </span>
                    </div>
                </div>

                <header className="mb-10">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                        <FiBell />
                        Event monitoring system
                    </div>

                    <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
                        <div>
                            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                                Notification{" "}
                                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                                    Center.
                                </span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                                Monitor system events, security alerts,
                                user activity and support updates from
                                one centralized information interface.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={markAllAsRead}
                                disabled={unreadCount === 0}
                                className="inline-flex items-center gap-2 rounded-xl border border-purple-400/20 bg-purple-500/10 px-4 py-3 text-xs font-semibold text-purple-200 transition hover:border-purple-400/40 hover:bg-purple-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiCheckCircle />
                                Mark all as read
                            </button>

                            <button
                                onClick={clearReadNotifications}
                                disabled={readCount === 0}
                                className="inline-flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-500/[0.06] px-4 py-3 text-xs font-semibold text-rose-300 transition hover:border-rose-400/40 hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiTrash2 />
                                Clear archive
                            </button>
                        </div>
                    </div>
                </header>

                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111321]/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-400/30"
                            >
                                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-purple-500/[0.07] blur-3xl transition group-hover:bg-purple-500/15" />

                                <div className="relative flex items-center justify-between">
                                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.035] text-lg ${stat.color}`}>
                                        <Icon />
                                    </div>

                                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-600">
                                        LIVE DATA
                                    </span>
                                </div>

                                <div className="relative mt-5">
                                    <p className="text-3xl font-black tracking-tight text-white">
                                        {stat.value}
                                    </p>

                                    <p className="mt-2 text-xs font-semibold text-slate-300">
                                        {stat.label}
                                    </p>

                                    <p className="mt-1 text-[10px] text-slate-500">
                                        {stat.description}
                                    </p>
                                </div>

                                <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-cyan-400 opacity-60" />
                            </div>
                        );
                    })}
                </div>


                <div className="grid items-start gap-6 xl:grid-cols-[235px_minmax(0,1fr)_340px]">

                    <aside className="rounded-2xl border border-white/[0.08] bg-[#10111d]/85 p-4 backdrop-blur-xl">
                        <div className="mb-5 flex items-center justify-between px-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                                Workspace
                            </span>

                            <FiMoreHorizontal className="text-slate-500" />
                        </div>

                        <div className="space-y-1">
                            {CATEGORIES.map((category) => {
                                const Icon = category.icon;
                                const active = filter === category.id;

                                return (
                                    <button
                                        key={category.id}
                                        onClick={() => setFilter(category.id)}
                                        className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition ${
                                            active
                                                ? "border border-purple-400/20 bg-purple-500/10 text-purple-200"
                                                : "border border-transparent text-slate-400 hover:bg-white/[0.035] hover:text-white"
                                        }`}
                                    >
                                        <span className="flex items-center gap-3 text-xs font-semibold">
                                            <Icon className={active ? "text-purple-300" : "text-slate-500"} />
                                            {category.label}
                                        </span>

                                        <span className={`min-w-6 rounded-md px-1.5 py-1 text-center font-mono text-[10px] ${
                                            active ? "bg-purple-500/20 text-purple-200" : "bg-white/[0.04] text-slate-500"
                                        }`}>
                                            {categoryCounts[category.id]}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="my-5 h-px bg-white/[0.07]" />

                        <div className="px-2">
                            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                                System modules
                            </p>

                            <div className="space-y-4">
                                <SidebarModule
                                    icon={FiDatabase}
                                    label="Data storage"
                                    status="Connected"
                                    color="text-cyan-300"
                                />

                                <SidebarModule
                                    icon={FiShield}
                                    label="Security engine"
                                    status="Monitoring"
                                    color="text-rose-300"
                                />

                                <SidebarModule
                                    icon={FiZap}
                                    label="Event processor"
                                    status="Active"
                                    color="text-emerald-300"
                                />
                            </div>
                        </div>

                        <div className="mt-7 rounded-xl border border-cyan-400/10 bg-cyan-400/[0.04] p-3">
                            <div className="flex items-center gap-2 text-cyan-300">
                                <FiActivity />
                                <span className="text-[10px] font-bold uppercase tracking-wider">
                                    Monitoring
                                </span>
                            </div>

                            <p className="mt-2 text-[10px] leading-5 text-slate-500">
                                Interface statistics are calculated
                                from the current notification dataset.
                            </p>
                        </div>
                    </aside>


                    <main className="min-w-0">
                        <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-lg font-bold text-white">
                                    Event activity
                                </h2>

                                <p className="mt-1 text-xs text-slate-500">
                                    {filteredNotifications.length} events displayed
                                </p>
                            </div>

                            <button
                                onClick={resetFilters}
                                className="inline-flex items-center gap-2 self-start rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] font-semibold text-slate-400 transition hover:border-purple-400/30 hover:text-white sm:self-auto"
                            >
                                <FiRefreshCw />
                                Reset filters
                            </button>
                        </div>


                        <div className="relative mb-5">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-300" />

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(event) =>
                                    setSearchQuery(event.target.value)
                                }
                                placeholder="Search notifications, events or sources..."
                                className="w-full rounded-xl border border-white/[0.08] bg-[#10111d] py-3.5 pl-11 pr-4 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-purple-400/40 focus:ring-2 focus:ring-purple-400/10"
                            />
                        </div>


                        <div className="space-y-3">
                            {filteredNotifications.length > 0 ? (
                                filteredNotifications.map((notification) => {
                                    const category = CATEGORY_STYLES[notification.category] || CATEGORY_STYLES.system;

                                    const Icon = category.icon;

                                    const selected = selectedId === notification.id;

                                    return (
                                        <article
                                            key={notification.id}
                                            onClick={() =>
                                                selectNotification(notification)
                                            }
                                            className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-4 transition duration-300 sm:p-5 ${
                                                selected ? "border-purple-400/40 bg-purple-500/[0.07] shadow-[0_0_25px_rgba(168,85,247,0.08)]" : "border-white/[0.07] bg-[#10111d]/85 hover:border-white/15 hover:bg-[#151625]"
                                            }`}
                                        >
                                            {!notification.read && (
                                                <div className="absolute bottom-0 left-0 top-0 w-[3px] bg-gradient-to-b from-purple-400 to-cyan-400" />
                                            )}

                                            <div className="flex items-start gap-4">
                                                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${category.border} ${category.background} ${category.color}`}>
                                                    <Icon className="text-lg" />
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <div className="mb-2 flex flex-wrap items-center gap-2">
                                                        <span className="font-mono text-[10px] font-bold text-purple-300">
                                                            {notification.id}
                                                        </span>

                                                        <span className="text-slate-700">
                                                            /
                                                        </span>

                                                        <span className="text-[10px] text-slate-500">
                                                            {notification.timestamp}
                                                        </span>

                                                        {!notification.read && (
                                                            <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-purple-300">
                                                                New
                                                            </span>
                                                        )}
                                                    </div>

                                                    <h3 className="text-sm font-bold leading-6 text-slate-100 transition group-hover:text-purple-200">
                                                        {notification.title}
                                                    </h3>

                                                    <p className="mt-2 line-clamp-2 text-xs leading-6 text-slate-400">
                                                        {notification.description}
                                                    </p>

                                                    <div className="mt-4 flex flex-wrap items-center gap-2">
                                                        <span className={`rounded-md border px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${category.border} ${category.background} ${category.color}`}>
                                                            {category.label}
                                                        </span>

                                                        <span className={`rounded-md border px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${SEVERITY_STYLES[notification.severity] || SEVERITY_STYLES.info}`}>
                                                            {notification.severity}
                                                        </span>

                                                        <span className="text-[9px] text-slate-600">
                                                            {notification.source}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex shrink-0 flex-col items-center gap-3">
                                                    <button
                                                        onClick={(event) =>
                                                            toggleReadStatus(
                                                                notification.id,
                                                                event
                                                            )
                                                        }
                                                        title={notification.read ? "Mark as unread" : "Mark as read"
                                                        }
                                                        aria-label={notification.read ? "Mark as unread" : "Mark as read"
                                                        }
                                                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 text-slate-500 transition hover:border-emerald-400/30 hover:text-emerald-300"
                                                    >
                                                        {notification.read ? (
                                                            <FiBell size={14} />
                                                        ) : (
                                                            <FiCheck size={14} />
                                                        )}
                                                    </button>

                                                    <FiChevronRight className={`text-sm transition ${
                                                        selected ? "text-purple-300" : "text-slate-600 group-hover:translate-x-1 group-hover:text-white"
                                                    }`} />
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })
                            ) : (
                                <div className="rounded-2xl border border-white/[0.08] bg-[#10111d] px-5 py-16 text-center">
                                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-400/10 text-purple-300">
                                        <FiInbox className="text-2xl" />
                                    </div>

                                    <h3 className="mt-5 text-base font-bold text-white">
                                        No events found
                                    </h3>

                                    <p className="mt-2 text-xs leading-6 text-slate-500">
                                        No notifications match your current search.
                                    </p>

                                    <button
                                        onClick={resetFilters}
                                        className="mt-5 rounded-lg border border-purple-400/20 bg-purple-500/10 px-4 py-2.5 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/20"
                                    >
                                        Clear search and filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </main>


                    <aside className={`min-w-0 xl:sticky xl:top-28 ${
                        showDetails ? "block" : "hidden xl:block"
                    }`}>
                        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10111d]/90 backdrop-blur-xl">
                            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
                                <div className="flex items-center gap-2">
                                    <FiEye className="text-purple-300" />

                                    <h2 className="text-xs font-bold uppercase tracking-wider text-white">
                                        Event details
                                    </h2>
                                </div>

                                <button
                                    onClick={() => setShowDetails(false)}
                                    className="rounded-lg p-2 text-slate-500 transition hover:bg-white/[0.05] hover:text-white xl:hidden"
                                    aria-label="Close details"
                                >
                                    <FiX />
                                </button>
                            </div>

                            {selectedNotification ? (
                                <div className="p-5">
                                    {(() => {
                                        const category =
                                            CATEGORY_STYLES[
                                                selectedNotification.category
                                                ] || CATEGORY_STYLES.system;

                                        const Icon = category.icon;

                                        return (
                                            <>
                                                <div className="flex items-center justify-between gap-3">
                                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${category.border} ${category.background} ${category.color}`}>
                                                        <Icon className="text-xl" />
                                                    </div>

                                                    <span className={`rounded-lg border px-2.5 py-1 text-[9px] font-bold uppercase ${SEVERITY_STYLES[selectedNotification.severity] || SEVERITY_STYLES.info}`}>
                                                        {selectedNotification.severity}
                                                    </span>
                                                </div>

                                                <p className="mt-5 font-mono text-[10px] font-bold text-purple-300">
                                                    {selectedNotification.id}
                                                </p>

                                                <h3 className="mt-2 text-lg font-black leading-7 text-white">
                                                    {selectedNotification.title}
                                                </h3>

                                                <p className="mt-3 text-xs leading-6 text-slate-400">
                                                    {selectedNotification.description}
                                                </p>

                                                <div className="my-6 h-px bg-white/[0.07]" />

                                                <div className="space-y-4">
                                                    <DetailItem
                                                        icon={FiLayers}
                                                        label="Category"
                                                        value={category.label}
                                                    />

                                                    <DetailItem
                                                        icon={FiClock}
                                                        label="Timestamp"
                                                        value={selectedNotification.timestamp}
                                                    />

                                                    <DetailItem
                                                        icon={FiServer}
                                                        label="Event source"
                                                        value={selectedNotification.source}
                                                    />

                                                    <DetailItem
                                                        icon={FiCheckCircle}
                                                        label="Read status"
                                                        value={
                                                            selectedNotification.read
                                                                ? "Acknowledged"
                                                                : "Unread"
                                                        }
                                                    />
                                                </div>

                                                <div className="my-6 h-px bg-white/[0.07]" />

                                                <div>
                                                    <div className="mb-4 flex items-center gap-2">
                                                        <FiDatabase className="text-cyan-300" />

                                                        <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-cyan-300">
                                                            Payload metadata
                                                        </h4>
                                                    </div>

                                                    <div className="space-y-3 rounded-xl border border-cyan-400/10 bg-[#080b14] p-4">
                                                        {Object.entries(
                                                            selectedNotification.payloadData
                                                        ).map(([key, value]) => (
                                                            <div
                                                                key={key}
                                                                className="flex flex-col gap-1 border-b border-white/[0.05] pb-2 last:border-0 last:pb-0"
                                                            >
                                                                <span className="text-[9px] uppercase tracking-wider text-slate-600">
                                                                    {key}
                                                                </span>

                                                                <span className="break-all font-mono text-xs text-cyan-200">
                                                                    {value}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="mt-6 flex flex-col gap-2">
                                                    <button
                                                        onClick={() =>
                                                            toggleReadStatus(
                                                                selectedNotification.id
                                                            )
                                                        }
                                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-purple-400/20 bg-purple-500/10 px-4 py-3 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/20"
                                                    >
                                                        <FiCheckCircle />
                                                        {selectedNotification.read
                                                            ? "Mark as unread"
                                                            : "Mark as read"}
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            deleteNotification(
                                                                selectedNotification.id
                                                            )
                                                        }
                                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/15 bg-rose-500/[0.04] px-4 py-3 text-xs font-semibold text-rose-300 transition hover:border-rose-400/30 hover:bg-rose-500/10"
                                                    >
                                                        <FiTrash2 />
                                                        Delete event
                                                    </button>
                                                </div>
                                            </>
                                        );
                                    })()}
                                </div>
                            ) : (
                                <div className="px-5 py-16 text-center">
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] text-slate-500">
                                        <FiEye className="text-xl" />
                                    </div>

                                    <h3 className="mt-4 text-sm font-bold text-slate-300">
                                        No event selected
                                    </h3>

                                    <p className="mt-2 text-xs leading-6 text-slate-500">
                                        Select an event from the activity
                                        list to inspect its details.
                                    </p>
                                </div>
                            )}
                        </div>
                    </aside>
                </div>


                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <SystemInfoCard
                        icon={FiZap}
                        title="Event processing"
                        description="Notification events are organized by category and severity."
                        color="purple"
                        tag="EVENT ENGINE"
                    />

                    <SystemInfoCard
                        icon={FiShield}
                        title="Security monitoring"
                        description="Security notifications provide visibility into important system events."
                        color="rose"
                        tag="SECURITY"
                    />

                    <SystemInfoCard
                        icon={FiDatabase}
                        title="Data management"
                        description="Notification metadata can be connected to a persistent database."
                        color="cyan"
                        tag="DATA LAYER"
                    />
                </div>


                <footer className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/20 bg-purple-400/10 text-purple-300">
                            <FiActivity />
                        </div>

                        <span className="text-xs font-bold text-slate-300">
                            Brainwave
                        </span>

                        <span className="text-xs text-slate-600">
                            / Notification Center
                        </span>
                    </div>

                    <p className="text-[10px] text-slate-600">
                        Notification interface demonstration · Local state
                    </p>
                </footer>
            </div>
        </section>
    );
};

const SidebarModule = ({ icon: Icon, label, status, color }) => (
    <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
            <Icon className={`shrink-0 ${color}`} />

            <span className="truncate text-[10px] text-slate-400">
                {label}
            </span>
        </div>

        <span className="shrink-0 text-[9px] text-slate-600">
            {status}
        </span>
    </div>
);

const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3">
        <Icon className="mt-0.5 shrink-0 text-slate-500" />

        <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-600">
                {label}
            </p>

            <p className="mt-1 break-words text-xs text-slate-300">
                {value}
            </p>
        </div>
    </div>
);

const SystemInfoCard = ({icon: Icon, title, description, color, tag,}) => {
    const styles = {
        purple: "text-purple-300 border-purple-400/15 bg-purple-500/[0.05]",
        rose: "text-rose-300 border-rose-400/15 bg-rose-500/[0.05]",
        cyan: "text-cyan-300 border-cyan-400/15 bg-cyan-500/[0.05]",
    };

    return (
        <div className={`rounded-2xl border p-5 ${styles[color] || styles.purple}`}>
            <div className="flex items-center justify-between">
                <Icon className="text-xl" />

                <span className="text-[9px] font-bold tracking-widest opacity-60">
                    {tag}
                </span>
            </div>

            <h3 className="mt-5 text-sm font-bold text-white">
                {title}
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
                {description}
            </p>
        </div>
    );
};

export default NotificationsCenterApp;