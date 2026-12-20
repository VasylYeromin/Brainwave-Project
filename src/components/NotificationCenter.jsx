
import React, { useEffect, useMemo, useState } from "react";
import {
    FiActivity,
    FiAlertCircle,
    FiBell,
    FiCheck,
    FiCheckCircle,
    FiChevronDown,
    FiChevronRight,
    FiClock,
    FiDatabase,
    FiDownload,
    FiEye,
    FiFileText,
    FiFilter,
    FiInbox,
    FiLayers,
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
    { id: "all", label: "All notifications", icon: FiInbox },
    { id: "unread", label: "Unread", icon: FiBell },
    { id: "system", label: "System", icon: FiServer },
    { id: "security", label: "Security", icon: FiShield },
    { id: "support", label: "Support", icon: FiLayers },
];

const CATEGORY_STYLES = {
    security: {
        label: "Security",
        icon: FiShield,
        text: "text-rose-300",
        background: "bg-rose-500/10",
        border: "border-rose-400/20",
        dot: "bg-rose-400",
    },
    support: {
        label: "Support",
        icon: FiBell,
        text: "text-violet-300",
        background: "bg-violet-500/10",
        border: "border-violet-400/20",
        dot: "bg-violet-400",
    },
    system: {
        label: "System",
        icon: FiActivity,
        text: "text-cyan-300",
        background: "bg-cyan-500/10",
        border: "border-cyan-400/20",
        dot: "bg-cyan-400",
    },
};

const SEVERITY_STYLES = {
    high: "border-rose-400/20 bg-rose-500/10 text-rose-300",
    normal: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
    info: "border-cyan-400/20 bg-cyan-500/10 text-cyan-300",
};

const SEVERITY_LABELS = {
    high: "High priority",
    normal: "Normal",
    info: "Informational",
};

const formatDate = (value) => {
    const date = new Date(value.replace(" ", "T"));

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const downloadFile = (content, fileName, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
};

const escapeCSV = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
};

const NotificationsCenter = () => {
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
    const [filter, setFilter] = useState("all");
    const [severityFilter, setSeverityFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedId, setSelectedId] = useState("NOTIF-901");
    const [showDetails, setShowDetails] = useState(true);
    const [sortOrder, setSortOrder] = useState("newest");

    const unreadCount = notifications.filter((item) => !item.read).length;
    const readCount = notifications.length - unreadCount;
    const highPriorityCount = notifications.filter(
        (item) => item.severity === "high"
    ).length;

    const selectedNotification =
        notifications.find((item) => item.id === selectedId) || null;

    const categoryCounts = useMemo(() => ({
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
    }), [notifications, unreadCount]);

    const filteredNotifications = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        const result = notifications.filter((item) => {
            const matchesCategory =
                filter === "all" ||
                (filter === "unread" && !item.read) ||
                item.category === filter;

            const matchesSeverity =
                severityFilter === "all" ||
                item.severity === severityFilter;

            const searchableValues = [
                item.id,
                item.title,
                item.description,
                item.source,
                item.category,
                item.severity,
                ...Object.entries(item.payloadData || {}).flat(),
            ];

            const matchesSearch =
                !query ||
                searchableValues.some((value) =>
                    String(value).toLowerCase().includes(query)
                );

            return matchesCategory && matchesSeverity && matchesSearch;
        });

        return result.sort((a, b) => {
            const dateA = new Date(a.timestamp.replace(" ", "T")).getTime();
            const dateB = new Date(b.timestamp.replace(" ", "T")).getTime();

            return sortOrder === "newest"
                ? dateB - dateA
                : dateA - dateB;
        });
    }, [notifications, filter, severityFilter, searchQuery, sortOrder]);

    const selectNotification = (notification) => {
        setSelectedId(notification.id);
        setShowDetails(true);

        if (!notification.read) {
            setNotifications((previous) =>
                previous.map((item) =>
                    item.id === notification.id ? { ...item, read: true } : item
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
                item.id === id ? { ...item, read: !item.read } : item
            )
        );
    };

    const markAllAsRead = () => {
        setNotifications((previous) =>
            previous.map((item) => ({ ...item, read: true }))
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

        if (selectedNotification?.read) {
            setSelectedId(null);
        }
    };

    const resetFilters = () => {
        setFilter("all");
        setSeverityFilter("all");
        setSearchQuery("");
        setSortOrder("newest");
    };

    const resetDemoData = () => {
        setNotifications(INITIAL_NOTIFICATIONS);
        setSelectedId(INITIAL_NOTIFICATIONS[0]?.id || null);
        setFilter("all");
        setSeverityFilter("all");
        setSearchQuery("");
        setSortOrder("newest");
        setShowDetails(true);
    };

    const exportJSON = () => {
        downloadFile(
            JSON.stringify(notifications, null, 2),
            "brainwave-notifications.json",
            "application/json"
        );
    };

    const exportCSV = () => {
        const headers = [
            "ID",
            "Title",
            "Category",
            "Severity",
            "Timestamp",
            "Read",
            "Source",
            "Description",
            "Payload",
        ];

        const rows = notifications.map((item) => [
            item.id,
            item.title,
            item.category,
            item.severity,
            item.timestamp,
            item.read ? "Yes" : "No",
            item.source,
            item.description,
            JSON.stringify(item.payloadData || {}),
        ]);

        const csv = [
            headers.map(escapeCSV).join(","),
            ...rows.map((row) => row.map(escapeCSV).join(",")),
        ].join("\n");

        downloadFile(
            "\uFEFF" + csv,
            "brainwave-notifications.csv",
            "text/csv;charset=utf-8;"
        );
    };

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setShowDetails(false);
            }

            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                document.getElementById("notification-search")?.focus();
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    const stats = [
        {
            label: "Total notifications",
            value: notifications.length,
            description: "Available event records",
            icon: FiLayers,
            color: "text-violet-300",
            background: "bg-violet-500/10",
        },
        {
            label: "Unread notifications",
            value: unreadCount,
            description: "Awaiting review",
            icon: FiAlertCircle,
            color: "text-rose-300",
            background: "bg-rose-500/10",
        },
        {
            label: "Acknowledged",
            value: readCount,
            description: "Reviewed notifications",
            icon: FiCheckCircle,
            color: "text-emerald-300",
            background: "bg-emerald-500/10",
        },
        {
            label: "High priority",
            value: highPriorityCount,
            description: "Security and critical events",
            icon: FiShield,
            color: "text-amber-300",
            background: "bg-amber-500/10",
        },
    ];

    const categoryDistribution = [
        {
            label: "System",
            count: categoryCounts.system,
            color: "bg-cyan-400",
            text: "text-cyan-300",
        },
        {
            label: "Security",
            count: categoryCounts.security,
            color: "bg-rose-400",
            text: "text-rose-300",
        },
        {
            label: "Support",
            count: categoryCounts.support,
            color: "bg-violet-400",
            text: "text-violet-300",
        },
    ];

    return (
        <section id="notifications-center-suite" className="relative min-h-screen overflow-hidden bg-[#080a12] px-4 pb-24 pt-28 text-white sm:px-6 lg:px-10 lg:pt-32">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/[0.08] blur-[130px]" />
                <div className="absolute -right-40 top-[30rem] h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[130px]" />
                <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-fuchsia-600/[0.05] blur-[130px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.025)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
            </div>

            <div className="relative mx-auto max-w-[1540px]">

                <div className="mb-9 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-[#10131e]/90 px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                            <FiActivity size={19} />
                        </div>

                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.13em] text-white">
                                Brainwave Operations
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Notification management workspace
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2 rounded-lg border border-emerald-400/10 bg-emerald-400/[0.05] px-3 py-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                                Interface operational
                            </span>
                        </div>

                        <span className="hidden font-mono text-[10px] text-slate-600 sm:block">
                            MODULE / NOTIFICATIONS
                        </span>
                    </div>
                </div>

                <header className="mb-9">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/[0.05] px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                        <FiBell size={13} />
                        Event monitoring and management
                    </div>

                    <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
                        <div>
                            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                                Notification{" "}
                                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                                    Center.
                                </span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                                A centralized interface for reviewing platform
                                notifications, monitoring security events and
                                managing operational updates across Brainwave.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                            <button
                                onClick={markAllAsRead}
                                disabled={unreadCount === 0}
                                className="inline-flex items-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-4 py-3 text-xs font-semibold text-violet-200 transition hover:border-violet-400/40 hover:bg-violet-500/15 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiCheckCircle size={15} />
                                Mark all as read
                            </button>

                            <button
                                onClick={clearReadNotifications}
                                disabled={readCount === 0}
                                className="inline-flex items-center gap-2 rounded-xl border border-rose-400/15 bg-rose-500/[0.05] px-4 py-3 text-xs font-semibold text-rose-300 transition hover:border-rose-400/30 hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiTrash2 size={15} />
                                Clear read
                            </button>
                        </div>
                    </div>
                </header>


                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="rounded-2xl border border-white/[0.07] bg-[#10131e]/90 p-5 transition duration-300 hover:border-violet-400/20"
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.05] ${stat.background} ${stat.color}`}>
                                        <Icon size={19} />
                                    </div>

                                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-600">
                                        OVERVIEW
                                    </span>
                                </div>

                                <div className="mt-5">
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
                            </div>
                        );
                    })}
                </div>


                <div className="mb-8 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
                    <div className="rounded-2xl border border-white/[0.07] bg-[#10131e]/90 p-5 sm:p-6">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-slate-500">
                                    Notification overview
                                </p>
                                <h2 className="mt-2 text-lg font-bold text-white">
                                    Activity summary
                                </h2>
                            </div>

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-500/[0.07] text-violet-300">
                                <FiActivity size={18} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl border border-white/[0.05] bg-white/[0.025] p-4">
                                <p className="text-[10px] text-slate-500">
                                    Review progress
                                </p>
                                <p className="mt-2 text-2xl font-bold text-white">
                                    {notifications.length
                                        ? Math.round((readCount / notifications.length) * 100)
                                        : 0}%
                                </p>
                                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all"
                                        style={{
                                            width: `${notifications.length ? (readCount / notifications.length) * 100 : 0}%`,
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="rounded-xl border border-white/[0.05] bg-white/[0.025] p-4">
                                <p className="text-[10px] text-slate-500">
                                    Pending review
                                </p>
                                <p className="mt-2 text-2xl font-bold text-rose-300">
                                    {unreadCount}
                                </p>
                                <p className="mt-2 text-[10px] text-slate-500">
                                    Unread notification records
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-[#10131e]/90 p-5 sm:p-6">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-slate-500">
                                    Classification
                                </p>
                                <h2 className="mt-2 text-lg font-bold text-white">
                                    Category distribution
                                </h2>
                            </div>

                            <FiFilter className="text-slate-500" size={17} />
                        </div>

                        <div className="space-y-4">
                            {categoryDistribution.map((item) => {
                                const percentage = notifications.length ? (item.count / notifications.length) * 100 : 0;

                                return (
                                    <div key={item.label}>
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className={`text-xs font-semibold ${item.text}`}>
                                                {item.label}
                                            </span>
                                            <span className="font-mono text-[10px] text-slate-400">
                                                {item.count} / {notifications.length}
                                            </span>
                                        </div>

                                        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                                            <div
                                                className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="grid items-start gap-5 xl:grid-cols-[225px_minmax(0,1fr)_340px]">

                    <aside className="rounded-2xl border border-white/[0.07] bg-[#10131e]/90 p-4">
                        <div className="mb-5 flex items-center justify-between px-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-slate-500">
                                Workspace
                            </span>
                            <FiLayers className="text-slate-600" size={15} />
                        </div>

                        <div className="space-y-1">
                            {CATEGORIES.map((category) => {
                                const Icon = category.icon;
                                const active = filter === category.id;

                                return (
                                    <button
                                        key={category.id}
                                        onClick={() => setFilter(category.id)}
                                        className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left transition ${
                                            active ? "border-violet-400/20 bg-violet-500/10 text-violet-200" : "border-transparent text-slate-400 hover:bg-white/[0.035] hover:text-white"
                                        }`}
                                    >
                                        <span className="flex items-center gap-3 text-xs font-semibold">
                                            <Icon
                                                size={15}
                                                className={active ? "text-violet-300" : "text-slate-500"}
                                            />
                                            {category.label}
                                        </span>

                                        <span className={`min-w-6 rounded-md px-1.5 py-1 text-center font-mono text-[10px] ${
                                            active ? "bg-violet-500/15 text-violet-200" : "bg-white/[0.04] text-slate-500"
                                        }`}>
                                            {categoryCounts[category.id]}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="my-5 h-px bg-white/[0.06]" />

                        <p className="mb-4 px-2 text-[10px] font-bold uppercase tracking-[0.17em] text-slate-500">
                            Connected modules
                        </p>

                        <div className="space-y-4 px-2">
                            <SidebarModule
                                icon={FiDatabase}
                                label="Data storage"
                                status="Configured"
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
                                status="Ready"
                                color="text-emerald-300"
                            />
                        </div>

                        <div className="mt-6 rounded-xl border border-cyan-400/10 bg-cyan-400/[0.035] p-3">
                            <div className="flex items-center gap-2 text-cyan-300">
                                <FiActivity size={14} />
                                <span className="text-[9px] font-bold uppercase tracking-wider">
                                    Data overview
                                </span>
                            </div>
                            <p className="mt-2 text-[10px] leading-5 text-slate-500">
                                Statistics are calculated from the notification
                                records currently available in this interface.
                            </p>
                        </div>
                    </aside>

                    <main className="min-w-0">
                        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                    Notification feed
                                </p>
                                <h2 className="mt-1 text-xl font-bold text-white">
                                    Event activity
                                </h2>
                                <p className="mt-1 text-xs text-slate-500">
                                    {filteredNotifications.length} matching records
                                </p>
                            </div>

                            <button onClick={resetDemoData} className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] font-semibold text-slate-400 transition hover:border-violet-400/30 hover:text-white">
                                <FiRefreshCw size={13} />
                                Reset demo data
                            </button>
                        </div>

                        <div className="mb-4 rounded-2xl border border-white/[0.07] bg-[#10131e]/90 p-3">
                            <div className="relative">
                                <FiSearch
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-300"
                                    size={16}
                                />

                                <input
                                    id="notification-search"
                                    type="text"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder="Search notifications, sources or metadata..."
                                    className="w-full rounded-xl border border-white/[0.07] bg-[#090c15] py-3 pl-10 pr-16 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400/40 focus:ring-2 focus:ring-violet-400/[0.07]"
                                />

                                <span className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-white/[0.08] px-1.5 py-1 font-mono text-[9px] text-slate-600 sm:block">
                                    CTRL K
                                </span>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="mr-1 text-[9px] font-bold uppercase tracking-wider text-slate-600">
                                        Severity
                                    </span>

                                    {["all", "high", "normal", "info"].map((level) => (
                                        <button
                                            key={level}
                                            onClick={() => setSeverityFilter(level)}
                                            className={`rounded-lg border px-2.5 py-1.5 text-[9px] font-semibold capitalize transition ${
                                                severityFilter === level
                                                    ? "border-violet-400/25 bg-violet-500/10 text-violet-200"
                                                    : "border-white/[0.06] bg-white/[0.02] text-slate-500 hover:text-white"
                                            }`}
                                        >
                                            {level === "all" ? "All levels" : level}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-[9px] text-slate-600">
                                        Sort:
                                    </span>
                                    <button
                                        onClick={() =>
                                            setSortOrder((previous) =>
                                                previous === "newest" ? "oldest" : "newest"
                                            )
                                        }
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[9px] font-semibold text-slate-400 transition hover:text-white"
                                    >
                                        <FiClock size={12} />
                                        {sortOrder === "newest" ? "Newest first" : "Oldest first"}
                                        <FiChevronDown size={12} />
                                    </button>
                                </div>
                            </div>

                            {(searchQuery || filter !== "all" || severityFilter !== "all") && (
                                <div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-3">
                                    <span className="text-[10px] text-slate-500">
                                        Active filters applied
                                    </span>
                                    <button
                                        onClick={resetFilters}
                                        className="text-[10px] font-semibold text-violet-300 transition hover:text-violet-200"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="mb-3 flex items-center justify-between px-1">
                            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-600">
                                Notification records
                            </span>
                            <span className="font-mono text-[9px] text-slate-600">
                                {filteredNotifications.length} RESULTS
                            </span>
                        </div>

                        <div className="space-y-3">
                            {filteredNotifications.length > 0 ? (
                                filteredNotifications.map((notification) => {
                                    const category =
                                        CATEGORY_STYLES[notification.category] ||
                                        CATEGORY_STYLES.system;

                                    const Icon = category.icon;
                                    const selected = selectedId === notification.id;

                                    return (
                                        <article
                                            key={notification.id}
                                            onClick={() => selectNotification(notification)}
                                            onKeyDown={(event) => {
                                                if (event.key === "Enter" || event.key === " ") {
                                                    event.preventDefault();
                                                    selectNotification(notification);
                                                }
                                            }}
                                            role="button"
                                            tabIndex={0}
                                            aria-pressed={selected}
                                            className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-4 text-left transition duration-200 sm:p-5 ${
                                                selected ? "border-violet-400/35 bg-violet-500/[0.06]" : "border-white/[0.07] bg-[#10131e]/90 hover:border-white/[0.14] hover:bg-[#131725]"
                                            }`}
                                        >
                                            {!notification.read && (
                                                <div className="absolute bottom-0 left-0 top-0 w-[2px] bg-gradient-to-b from-violet-400 to-cyan-400" />
                                            )}

                                            <div className="flex items-start gap-3 sm:gap-4">
                                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11 ${category.border} ${category.background} ${category.text}`}>
                                                    <Icon size={18} />
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <div className="mb-2 flex flex-wrap items-center gap-2">
                                                        <span className="font-mono text-[9px] font-bold text-violet-300">
                                                            {notification.id}
                                                        </span>

                                                        <span className="text-slate-700">/</span>

                                                        <span className="text-[9px] text-slate-500">
                                                            {formatDate(notification.timestamp)}
                                                        </span>

                                                        {!notification.read && (
                                                            <span className="rounded-full border border-violet-400/15 bg-violet-500/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-violet-300">
                                                                Unread
                                                            </span>
                                                        )}
                                                    </div>

                                                    <h3 className="text-sm font-bold leading-6 text-slate-100 transition group-hover:text-violet-200">
                                                        {notification.title}
                                                    </h3>

                                                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-5 text-slate-400">
                                                        {notification.description}
                                                    </p>

                                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                                        <span className={`rounded-md border px-2 py-1 text-[8px] font-bold uppercase tracking-wider ${category.border} ${category.background} ${category.text}`}>
                                                            {category.label}
                                                        </span>

                                                        <span className={`rounded-md border px-2 py-1 text-[8px] font-bold uppercase tracking-wider ${SEVERITY_STYLES[notification.severity] || SEVERITY_STYLES.info}`}>
                                                            {SEVERITY_LABELS[notification.severity] || "Informational"}
                                                        </span>

                                                        <span className="max-w-full truncate text-[9px] text-slate-600">
                                                            {notification.source}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex shrink-0 flex-col items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={(event) =>
                                                            toggleReadStatus(notification.id, event)
                                                        }
                                                        title={notification.read ? "Mark as unread" : "Mark as read"}
                                                        aria-label={notification.read ? "Mark as unread" : "Mark as read"}
                                                        className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2 text-slate-500 transition hover:border-emerald-400/25 hover:text-emerald-300"
                                                    >
                                                        {notification.read ? (
                                                            <FiBell size={13} />
                                                        ) : (
                                                            <FiCheck size={13} />
                                                        )}
                                                    </button>

                                                    <FiChevronRight
                                                        size={16}
                                                        className={`transition ${
                                                            selected
                                                                ? "text-violet-300"
                                                                : "text-slate-600 group-hover:translate-x-0.5 group-hover:text-white"
                                                        }`}
                                                    />
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })
                            ) : (
                                <div className="rounded-2xl border border-white/[0.07] bg-[#10131e]/90 px-5 py-16 text-center">
                                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/15 bg-violet-500/[0.07] text-violet-300">
                                        <FiInbox size={24} />
                                    </div>

                                    <h3 className="mt-5 text-base font-bold text-white">
                                        No notifications found
                                    </h3>

                                    <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500">
                                        There are no records matching the selected
                                        category, severity or search query.
                                    </p>

                                    <button
                                        onClick={resetFilters}
                                        className="mt-5 rounded-lg border border-violet-400/20 bg-violet-500/10 px-4 py-2.5 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/15"
                                    >
                                        Reset filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </main>

                    <aside
                        className={`min-w-0 xl:sticky xl:top-28 ${
                            showDetails ? "block" : "hidden xl:block"
                        }`}
                    >
                        <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#10131e]/95">
                            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
                                <div className="flex items-center gap-2">
                                    <FiEye className="text-violet-300" size={16} />
                                    <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-white">
                                        Event details
                                    </h2>
                                </div>

                                <button
                                    onClick={() => setShowDetails(false)}
                                    className="rounded-lg p-2 text-slate-500 transition hover:bg-white/[0.05] hover:text-white xl:hidden"
                                    aria-label="Close details"
                                >
                                    <FiX size={16} />
                                </button>
                            </div>

                            {selectedNotification ? (
                                <div className="p-5">
                                    {(() => {
                                        const category =
                                            CATEGORY_STYLES[selectedNotification.category] ||
                                            CATEGORY_STYLES.system;

                                        const Icon = category.icon;

                                        return (
                                            <>
                                                <div className="flex items-center justify-between gap-3">
                                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${category.border} ${category.background} ${category.text}`}>
                                                        <Icon size={21} />
                                                    </div>

                                                    <span className={`rounded-lg border px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-wider ${SEVERITY_STYLES[selectedNotification.severity] || SEVERITY_STYLES.info}`}>
                                                        {selectedNotification.severity}
                                                    </span>
                                                </div>

                                                <p className="mt-5 font-mono text-[10px] font-bold text-violet-300">
                                                    {selectedNotification.id}
                                                </p>

                                                <h3 className="mt-2 text-lg font-black leading-7 text-white">
                                                    {selectedNotification.title}
                                                </h3>

                                                <p className="mt-3 text-[11px] leading-6 text-slate-400">
                                                    {selectedNotification.description}
                                                </p>

                                                <div className="my-5 h-px bg-white/[0.06]" />

                                                <div className="space-y-4">
                                                    <DetailItem
                                                        icon={FiLayers}
                                                        label="Category"
                                                        value={category.label}
                                                    />
                                                    <DetailItem
                                                        icon={FiClock}
                                                        label="Timestamp"
                                                        value={formatDate(selectedNotification.timestamp)}
                                                    />
                                                    <DetailItem
                                                        icon={FiServer}
                                                        label="Event source"
                                                        value={selectedNotification.source}
                                                    />
                                                    <DetailItem
                                                        icon={FiCheckCircle}
                                                        label="Read status"
                                                        value={selectedNotification.read ? "Acknowledged" : "Unread"}
                                                    />
                                                </div>

                                                <div className="my-5 h-px bg-white/[0.06]" />

                                                <div>
                                                    <div className="mb-3 flex items-center gap-2">
                                                        <FiDatabase className="text-cyan-300" size={15} />
                                                        <h4 className="text-[9px] font-bold uppercase tracking-[0.16em] text-cyan-300">
                                                            Payload metadata
                                                        </h4>
                                                    </div>

                                                    <div className="space-y-3 rounded-xl border border-cyan-400/10 bg-[#090d16] p-4">
                                                        {Object.entries(
                                                            selectedNotification.payloadData || {}
                                                        ).map(([key, value]) => (
                                                            <div
                                                                key={key}
                                                                className="flex flex-col gap-1 border-b border-white/[0.05] pb-2 last:border-0 last:pb-0"
                                                            >
                                                                <span className="text-[8px] font-bold uppercase tracking-wider text-slate-600">
                                                                    {key}
                                                                </span>
                                                                <span className="break-all font-mono text-[10px] text-cyan-200">
                                                                    {String(value)}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="mt-5 flex flex-col gap-2">
                                                    <button
                                                        onClick={() =>
                                                            toggleReadStatus(selectedNotification.id)
                                                        }
                                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-4 py-3 text-[11px] font-semibold text-violet-200 transition hover:bg-violet-500/15"
                                                    >
                                                        <FiCheckCircle size={14} />
                                                        {selectedNotification.read
                                                            ? "Mark as unread"
                                                            : "Mark as read"}
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            deleteNotification(selectedNotification.id)
                                                        }
                                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/15 bg-rose-500/[0.04] px-4 py-3 text-[11px] font-semibold text-rose-300 transition hover:border-rose-400/30 hover:bg-rose-500/10"
                                                    >
                                                        <FiTrash2 size={14} />
                                                        Delete notification
                                                    </button>
                                                </div>
                                            </>
                                        );
                                    })()}
                                </div>
                            ) : (
                                <div className="px-5 py-16 text-center">
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] text-slate-500">
                                        <FiEye size={20} />
                                    </div>
                                    <h3 className="mt-4 text-sm font-bold text-slate-300">
                                        No event selected
                                    </h3>
                                    <p className="mt-2 text-[11px] leading-6 text-slate-500">
                                        Select a notification from the activity
                                        feed to inspect its information.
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
                        description="Notification records are classified by category and severity to simplify event review and operational monitoring."
                        tag="EVENT ENGINE"
                        color="purple"
                    />

                    <SystemInfoCard
                        icon={FiShield}
                        title="Security monitoring"
                        description="Security-related notifications provide visibility into authentication activity and important protective events."
                        tag="SECURITY LAYER"
                        color="rose"
                    />

                    <SystemInfoCard
                        icon={FiDatabase}
                        title="Data management"
                        description="Structured notification metadata can be exported and prepared for integration with a persistent database."
                        tag="DATA LAYER"
                        color="cyan"
                    />
                </div>

                <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#10131e]/90 p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                        <div>
                            <div className="flex items-center gap-2">
                                <FiFileText className="text-violet-300" size={17} />
                                <h2 className="text-sm font-bold text-white">
                                    Data management
                                </h2>
                            </div>
                            <p className="mt-2 max-w-xl text-[11px] leading-5 text-slate-500">
                                Export the current notification collection for
                                external analysis or restore the original
                                demonstration records.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={exportCSV}
                                disabled={notifications.length === 0}
                                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/15 bg-cyan-500/[0.05] px-4 py-2.5 text-[10px] font-semibold text-cyan-200 transition hover:border-cyan-400/30 hover:bg-cyan-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiDownload size={14} />
                                Export CSV
                            </button>

                            <button
                                onClick={exportJSON}
                                disabled={notifications.length === 0}
                                className="inline-flex items-center gap-2 rounded-xl border border-violet-400/15 bg-violet-500/[0.05] px-4 py-2.5 text-[10px] font-semibold text-violet-200 transition hover:border-violet-400/30 hover:bg-violet-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <FiDownload size={14} />
                                Export JSON
                            </button>

                            <button
                                onClick={resetDemoData}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 text-[10px] font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.05]"
                            >
                                <FiRefreshCw size={14} />
                                Restore demo data
                            </button>
                        </div>
                    </div>
                </div>

                <footer className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/15 bg-violet-500/[0.07] text-violet-300">
                            <FiActivity size={15} />
                        </div>

                        <span className="text-xs font-bold text-slate-300">
                            Brainwave
                        </span>
                        <span className="text-xs text-slate-600">
                            / Notification Center
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[9px] text-slate-600">
                            LOCAL DEMONSTRATION DATA
                        </span>
                        <span className="h-1 w-1 rounded-full bg-slate-700" />
                        <span className="text-[9px] text-slate-600">
                            Notification management module
                        </span>
                    </div>
                </footer>
            </div>
        </section>
    );
};

const SidebarModule = ({ icon: Icon, label, status, color }) => (
    <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
            <Icon className={`shrink-0 ${color}`} size={14} />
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
        <Icon className="mt-0.5 shrink-0 text-slate-500" size={14} />

        <div className="min-w-0 flex-1">
            <p className="text-[8px] font-bold uppercase tracking-wider text-slate-600">
                {label}
            </p>
            <p className="mt-1 break-words text-[11px] text-slate-300">
                {value}
            </p>
        </div>
    </div>
);

const SystemInfoCard = ({icon: Icon, title, description, color, tag}) => {
    const styles = {
        purple: "border-violet-400/15 bg-violet-500/[0.04] text-violet-300",
        rose: "border-rose-400/15 bg-rose-500/[0.04] text-rose-300",
        cyan: "border-cyan-400/15 bg-cyan-500/[0.04] text-cyan-300",
    };

    return (
        <div className={`rounded-2xl border p-5 ${styles[color] || styles.purple}`}>
            <div className="flex items-center justify-between">
                <Icon size={19} />
                <span className="text-[8px] font-bold tracking-[0.16em] opacity-60">
                    {tag}
                </span>
            </div>

            <h3 className="mt-5 text-sm font-bold text-white">
                {title}
            </h3>

            <p className="mt-2 text-[11px] leading-6 text-slate-400">
                {description}
            </p>
        </div>
    );
};

export default NotificationsCenter;