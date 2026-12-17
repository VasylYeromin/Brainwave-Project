
import { useMemo, useState } from "react";
import {
    FiActivity,
    FiUsers,
    FiUserCheck,
    FiUserX,
    FiSearch,
    FiPlus,
    FiEdit2,
    FiTrash2,
    FiShield,
    FiLock,
    FiUnlock,
    FiDownload,
    FiRefreshCw,
    FiX,
    FiSave,
    FiChevronDown,
    FiMail,
    FiCalendar,
    FiCheckCircle,
    FiAlertCircle,
    FiArrowUpRight,
    FiDatabase,
    FiSettings,
    FiUserPlus,
    FiTrendingUp,
    FiFilter,
    FiMoreHorizontal,
    FiCommand,
    FiArrowDownRight
} from "react-icons/fi";

const initialUsers = [
    {
        id: 1,
        name: "Alex Morgan",
        email: "alex.morgan@example.com",
        role: "Admin",
        status: "Active",
        joined: "2026-01-12"
    },
    {
        id: 2,
        name: "Emily Carter",
        email: "emily.carter@example.com",
        role: "Moderator",
        status: "Active",
        joined: "2026-02-04"
    },
    {
        id: 3,
        name: "Daniel Wilson",
        email: "daniel.wilson@example.com",
        role: "User",
        status: "Active",
        joined: "2026-02-18"
    },
    {
        id: 4,
        name: "Sophia Bennett",
        email: "sophia.bennett@example.com",
        role: "User",
        status: "Blocked",
        joined: "2026-03-02"
    },
    {
        id: 5,
        name: "James Anderson",
        email: "james.anderson@example.com",
        role: "Moderator",
        status: "Active",
        joined: "2026-03-15"
    },
    {
        id: 6,
        name: "Olivia Taylor",
        email: "olivia.taylor@example.com",
        role: "User",
        status: "Inactive",
        joined: "2026-04-01"
    },
    {
        id: 7,
        name: "William Brown",
        email: "william.brown@example.com",
        role: "User",
        status: "Active",
        joined: "2026-04-19"
    }
];

const roleStyles = {
    Admin: "border-purple-400/30 bg-purple-500/10 text-purple-300",
    Moderator: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
    User: "border-slate-500/30 bg-slate-500/10 text-slate-300"
};

const statusStyles = {
    Active: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
    Inactive: "border-amber-400/30 bg-amber-500/10 text-amber-300",
    Blocked: "border-red-400/30 bg-red-500/10 text-red-300"
};

const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#0b0a14] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-purple-400/30 focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/10";

const selectClass =
    "w-full rounded-xl border border-white/10 bg-[#0b0a14] px-4 py-3.5 text-sm text-slate-300 outline-none transition hover:border-purple-400/30 focus:border-purple-400/60";

function getInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

function Avatar({ name, size = "normal" }) {
    const sizeClass =
        size === "small"
            ? "h-9 w-9 rounded-xl text-xs"
            : "h-11 w-11 rounded-2xl text-sm";

    return (
        <div className={`flex shrink-0 items-center justify-center border border-purple-400/25 bg-gradient-to-br from-purple-500/30 via-fuchsia-500/15 to-cyan-500/20 font-black text-white ${sizeClass}`}>
            {getInitials(name)}
        </div>
    );
}

function StatusBadge({ status }) {
    return (
        <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${statusStyles[status]}`}>
            <span
                className={`h-1.5 w-1.5 rounded-full ${
                    status === "Active"
                        ? "bg-emerald-400"
                        : status === "Blocked"
                            ? "bg-red-400"
                            : "bg-amber-400"
                }`}
            />
            {status}
        </span>
    );
}

function RoleBadge({ role }) {
    return (
        <span className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${roleStyles[role]}`}>
            {role === "Admin" && <FiShield size={12} />}
            {role === "Moderator" && <FiActivity size={12} />}
            {role === "User" && <FiUsers size={12} />}
            {role}
        </span>
    );
}

function StatCard({title, value, description, icon: Icon, color, percentage}) {
    const colors = {
        purple: {
            icon: "bg-purple-500/10 text-purple-300 border-purple-400/20",
            accent: "bg-purple-400",
            glow: "bg-purple-500/10",
            text: "text-purple-300"
        },
        cyan: {
            icon: "bg-cyan-500/10 text-cyan-300 border-cyan-400/20",
            accent: "bg-cyan-400",
            glow: "bg-cyan-500/10",
            text: "text-cyan-300"
        },
        green: {
            icon: "bg-emerald-500/10 text-emerald-300 border-emerald-400/20",
            accent: "bg-emerald-400",
            glow: "bg-emerald-500/10",
            text: "text-emerald-300"
        },
        red: {
            icon: "bg-red-500/10 text-red-300 border-red-400/20",
            accent: "bg-red-400",
            glow: "bg-red-500/10",
            text: "text-red-300"
        }
    };

    const style = colors[color];

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#11101b] p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-400/30">
            <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl transition duration-500 group-hover:opacity-100 ${style.glow}`} />

            <div className="relative flex items-start justify-between">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        {title}
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                        <h3 className="text-3xl font-black tracking-tight text-white">
                            {value}
                        </h3>

                        {percentage && (
                            <span className={`inline-flex items-center gap-1 text-[10px] font-bold ${style.text}`}>
                                <FiTrendingUp />
                                {percentage}
                            </span>
                        )}
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                        {description}
                    </p>
                </div>

                <div className={`rounded-xl border p-3 ${style.icon}`}>
                    <Icon size={21} />
                </div>
            </div>

            <div className="relative mt-5 h-1 overflow-hidden rounded-full bg-white/[0.04]">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${style.accent}`}
                    style={{
                        width: `${Math.min(Number(value) * 10, 100)}%`
                    }}
                />
            </div>
        </div>
    );
}

function SectionHeading({ eyebrow, title, description }) {
    return (
        <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-purple-400">
                {eyebrow}
            </p>

            <h2 className="mt-2 text-xl font-black tracking-tight text-white sm:text-2xl">
                {title}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                {description}
            </p>
        </div>
    );
}

function Modal({ title, subtitle, children, onClose }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-purple-400/20 bg-[#11101b] shadow-[0_25px_100px_rgba(0,0,0,0.6)]"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-start justify-between border-b border-white/[0.07] p-6 sm:p-7">
                    <div className="flex items-center gap-4">
                        <div className="rounded-2xl border border-purple-400/20 bg-purple-500/10 p-3 text-purple-300">
                            <FiUserPlus size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-black text-white">
                                {title}
                            </h2>

                            <p className="mt-1 text-xs text-slate-500">
                                {subtitle}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close dialog"
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-slate-400 transition hover:border-red-400/30 hover:text-red-300"
                    >
                        <FiX size={18} />
                    </button>
                </div>

                <div className="p-6 sm:p-7">
                    {children}
                </div>
            </div>
        </div>
    );
}

function AdminPanel() {
    const [users, setUsers] = useState(initialUsers);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortOrder, setSortOrder] = useState("newest");

    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const [notice, setNotice] = useState("");
    const [noticeType, setNoticeType] = useState("success");

    const [form, setForm] = useState({
        name: "",
        email: "",
        role: "User",
        status: "Active"
    });

    const activeUsers = users.filter(
        (user) => user.status === "Active"
    ).length;

    const blockedUsers = users.filter(
        (user) => user.status === "Blocked"
    ).length;

    const adminUsers = users.filter(
        (user) => user.role === "Admin"
    ).length;

    const moderatorUsers = users.filter(
        (user) => user.role === "Moderator"
    ).length;

    const filteredUsers = useMemo(() => {
        let result = [...users];

        const query = search.trim().toLowerCase();

        if (query) {
            result = result.filter((user) =>
                user.name.toLowerCase().includes(query) ||
                user.email.toLowerCase().includes(query) ||
                user.role.toLowerCase().includes(query)
            );
        }

        if (roleFilter !== "All") {
            result = result.filter((user) => user.role === roleFilter);
        }

        if (statusFilter !== "All") {
            result = result.filter(
                (user) => user.status === statusFilter
            );
        }

        result.sort((a, b) => {
            if (sortOrder === "newest") {
                return new Date(b.joined) - new Date(a.joined);
            }

            if (sortOrder === "oldest") {
                return new Date(a.joined) - new Date(b.joined);
            }

            return a.name.localeCompare(b.name);
        });

        return result;
    }, [users, search, roleFilter, statusFilter, sortOrder]);

    const showNotice = (message, type = "success") => {
        setNotice(message);
        setNoticeType(type);
    };

    const updateForm = (field, value) => {
        setForm((previous) => ({
            ...previous,
            [field]: value
        }));
    };

    const openAddModal = () => {
        setEditingUser(null);

        setForm({
            name: "",
            email: "",
            role: "User",
            status: "Active"
        });

        setModalOpen(true);
    };

    const openEditModal = (user) => {
        setEditingUser(user);

        setForm({
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status
        });

        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditingUser(null);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const cleanName = form.name.trim();
        const cleanEmail = form.email.trim().toLowerCase();

        if (!cleanName || !cleanEmail) {
            showNotice("Please complete all required fields.", "error");
            return;
        }

        const emailExists = users.some(
            (user) =>
                user.email.toLowerCase() === cleanEmail &&
                user.id !== editingUser?.id
        );

        if (emailExists) {
            showNotice("An account with this email already exists.", "error");
            return;
        }

        const updatedForm = {
            ...form,
            name: cleanName,
            email: cleanEmail
        };

        if (editingUser) {
            setUsers((previous) =>
                previous.map((user) =>
                    user.id === editingUser.id
                        ? { ...user, ...updatedForm }
                        : user
                )
            );

            showNotice("User account successfully updated.");
        } else {
            const newUser = {
                id: Date.now(),
                ...updatedForm,
                joined: new Date().toISOString().split("T")[0]
            };

            setUsers((previous) => [newUser, ...previous]);

            showNotice("New user successfully created.");
        }

        closeModal();
    };

    const deleteUser = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmed) return;

        setUsers((previous) =>
            previous.filter((user) => user.id !== id)
        );

        showNotice("User account successfully deleted.");
    };

    const toggleBlock = (id) => {
        setUsers((previous) =>
            previous.map((user) => {
                if (user.id !== id) return user;

                return {
                    ...user,
                    status:
                        user.status === "Blocked"
                            ? "Active"
                            : "Blocked"
                };
            })
        );

        showNotice("User access status successfully changed.");
    };

    const resetUsers = () => {
        const confirmed = window.confirm(
            "Restore the original demonstration user list?"
        );

        if (!confirmed) return;

        setUsers(initialUsers);
        setSearch("");
        setRoleFilter("All");
        setStatusFilter("All");
        setSortOrder("newest");

        showNotice("Demonstration user list restored.");
    };

    const exportCSV = () => {
        const headers = [
            "ID",
            "Name",
            "Email",
            "Role",
            "Status",
            "Joined"
        ];

        const rows = filteredUsers.map((user) => [
            user.id,
            user.name,
            user.email,
            user.role,
            user.status,
            user.joined
        ]);

        const escapeCSV = (value) =>
            `"${String(value).replace(/"/g, '""')}"`;

        const csv = [
            headers.map(escapeCSV).join(","),
            ...rows.map((row) =>
                row.map(escapeCSV).join(",")
            )
        ].join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "brainwave_users.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        showNotice("User data exported successfully.");
    };

    const clearFilters = () => {
        setSearch("");
        setRoleFilter("All");
        setStatusFilter("All");
    };

    const hasActiveFilters = search.trim() !== "" || roleFilter !== "All" || statusFilter !== "All";

    return (
        <div id="admin" className="relative min-h-screen overflow-hidden bg-[#090812] px-4 py-7 text-white sm:px-6 lg:px-8">

            <div className="pointer-events-none fixed -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/[0.09] blur-[130px]" />
            <div className="pointer-events-none fixed -right-40 top-1/3 h-96 w-96 rounded-full bg-cyan-600/[0.07] blur-[130px]" />

            <div className="relative z-10 mx-auto max-w-[1500px]">

                <header className="mb-10 flex flex-col justify-between gap-5 border-b border-white/[0.07] pb-6 lg:flex-row lg:items-center">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/30 bg-gradient-to-br from-purple-500/20 to-fuchsia-500/10 text-purple-300">
                            <FiCommand size={24} />
                        </div>

                        <div>
                            <p className="text-lg font-black tracking-tight text-white">
                                BRAINWAVE
                            </p>

                            <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500">
                                Administration workspace
                            </p>
                        </div>

                        <div className="ml-3 hidden h-8 w-px bg-white/10 sm:block" />

                        <div className="hidden sm:block">
                            <p className="text-xs font-semibold text-slate-300">
                                Control Center
                            </p>

                            <p className="mt-1 text-[10px] text-slate-600">
                                Platform / Users
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] px-4 py-3">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                                System online
                            </span>
                        </div>

                        <button
                            onClick={resetUsers}
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-bold text-slate-400 transition hover:border-purple-400/40 hover:text-white"
                        >
                            <FiRefreshCw size={15} />
                            Reset data
                        </button>

                        <button
                            onClick={exportCSV}
                            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-500/[0.07] px-4 py-3 text-xs font-bold text-cyan-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/15"
                        >
                            <FiDownload size={15} />
                            Export
                        </button>
                    </div>
                </header>

                <section className="mb-9 flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-purple-400">
                            <FiActivity size={14} />
                            Administration / Overview
                        </div>

                        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                            User{" "}
                            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                                Control
                            </span>
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500">
                            Manage platform accounts, configure access
                            permissions and monitor user activity.
                        </p>
                    </div>

                    <button
                        onClick={openAddModal}
                        className="inline-flex items-center justify-center gap-3 self-start rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-6 py-4 text-sm font-black text-white shadow-[0_8px_30px_rgba(147,51,234,0.2)] transition hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(147,51,234,0.35)] xl:self-auto"
                    >
                        <FiPlus size={18} />
                        Create user account
                    </button>
                </section>

                {notice && (
                    <div
                        className={`mb-7 flex items-center justify-between gap-4 rounded-xl border px-5 py-4 ${
                            noticeType === "error"
                                ? "border-red-500/30 bg-red-500/[0.07] text-red-300"
                                : "border-emerald-500/30 bg-emerald-500/[0.07] text-emerald-300"
                        }`}
                    >
                        <div className="flex items-center gap-3 text-sm font-semibold">
                            {noticeType === "error"
                                ? <FiAlertCircle size={19} />
                                : <FiCheckCircle size={19} />
                            }

                            {notice}
                        </div>

                        <button
                            onClick={() => setNotice("")}
                            aria-label="Dismiss notification"
                            className="rounded-lg p-2 transition hover:bg-white/10"
                        >
                            <FiX size={17} />
                        </button>
                    </div>
                )}

                <section className="mb-10">
                    <div className="mb-5 flex items-end justify-between">
                        <SectionHeading
                            eyebrow="Platform analytics"
                            title="Account overview"
                            description="A summary of registered platform accounts."
                        />

                        <span className="hidden text-[10px] font-bold uppercase tracking-wider text-slate-600 sm:block">
                            Updated locally
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <StatCard
                            title="Total accounts"
                            value={users.length}
                            description="All registered accounts"
                            icon={FiUsers}
                            color="purple"
                            percentage="+12%"
                        />

                        <StatCard
                            title="Active accounts"
                            value={activeUsers}
                            description="Accounts with active status"
                            icon={FiUserCheck}
                            color="green"
                            percentage="+8%"
                        />

                        <StatCard
                            title="Administrators"
                            value={adminUsers}
                            description="Accounts with admin access"
                            icon={FiShield}
                            color="cyan"
                        />

                        <StatCard
                            title="Blocked accounts"
                            value={blockedUsers}
                            description="Accounts with restricted access"
                            icon={FiUserX}
                            color="red"
                        />
                    </div>
                </section>

                <section className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#11101b] shadow-2xl shadow-black/20">

                    <div className="flex flex-col justify-between gap-5 border-b border-white/[0.07] p-6 lg:flex-row lg:items-center lg:p-7">
                        <div className="flex items-center gap-4">
                            <div className="rounded-2xl border border-purple-400/20 bg-purple-500/10 p-3.5 text-purple-300">
                                <FiDatabase size={22} />
                            </div>

                            <div>
                                <h2 className="text-lg font-black text-white">
                                    User directory
                                </h2>

                                <p className="mt-1 text-xs text-slate-500">
                                    Account records and permission management
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-2.5">
                                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-600">
                                    Total users
                                </p>

                                <p className="mt-1 text-lg font-black text-white">
                                    {users.length}
                                </p>
                            </div>

                            <div className="rounded-xl border border-cyan-400/15 bg-cyan-500/[0.04] px-4 py-2.5">
                                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-600">
                                    Staff members
                                </p>

                                <p className="mt-1 text-lg font-black text-cyan-300">
                                    {adminUsers + moderatorUsers}
                                </p>
                            </div>

                            <div className="rounded-xl border border-emerald-400/15 bg-emerald-500/[0.04] px-4 py-2.5">
                                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-600">
                                    Active now
                                </p>

                                <p className="mt-1 text-lg font-black text-emerald-300">
                                    {activeUsers}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="border-b border-white/[0.07] p-5 lg:p-6">
                        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
                            <div className="relative flex-1">
                                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search users by name, email or role..."
                                    className="w-full rounded-xl border border-white/10 bg-[#0b0a14] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-purple-400/50 focus:ring-2 focus:ring-purple-500/10"
                                />
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <div className="flex items-center gap-2 text-slate-500">
                                    <FiFilter size={15} />
                                    <span className="text-[10px] font-bold uppercase tracking-wider">
                                        Filter by
                                    </span>
                                </div>

                                <select
                                    value={roleFilter}
                                    onChange={(event) => setRoleFilter(event.target.value)}
                                    className={`${selectClass} w-auto min-w-[135px]`}
                                >
                                    <option value="All">All roles</option>
                                    <option value="Admin">Admin</option>
                                    <option value="Moderator">Moderator</option>
                                    <option value="User">User</option>
                                </select>

                                <select
                                    value={statusFilter}
                                    onChange={(event) => setStatusFilter(event.target.value)}
                                    className={`${selectClass} w-auto min-w-[145px]`}
                                >
                                    <option value="All">All statuses</option>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Blocked">Blocked</option>
                                </select>

                                {hasActiveFilters && (
                                    <button
                                        onClick={clearFilters}
                                        className="rounded-xl border border-white/10 px-4 py-3.5 text-xs font-bold text-slate-400 transition hover:border-red-400/30 hover:text-red-300"
                                    >
                                        Clear filters
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                            Registered accounts
                        </p>

                        <button
                            onClick={() =>
                                setSortOrder((previous) =>
                                    previous === "newest"
                                        ? "oldest"
                                        : "newest"
                                )
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 transition hover:border-purple-400/30 hover:text-purple-300"
                        >
                            <FiArrowDownRight size={13} />
                            {sortOrder === "newest" ? "Newest first" : "Oldest first"}
                            <FiChevronDown
                                className={sortOrder === "oldest" ? "rotate-180" : ""}
                            />
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] border-collapse text-left">
                            <thead>
                            <tr className="border-y border-white/[0.06] bg-[#0d0c16] text-[9px] font-black uppercase tracking-[0.18em] text-slate-600">
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Registration date</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-white/[0.045]">
                            {filteredUsers.map((user) => (
                                <tr
                                    key={user.id}
                                    className="group transition hover:bg-purple-500/[0.035]"
                                >
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <Avatar name={user.name} />

                                            <div>
                                                <p className="text-sm font-bold text-white transition group-hover:text-purple-300">
                                                    {user.name}
                                                </p>

                                                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                                                    <FiMail size={11} />
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-6 py-5">
                                        <RoleBadge role={user.role} />
                                    </td>

                                    <td className="px-6 py-5">
                                        <StatusBadge status={user.status} />
                                    </td>

                                    <td className="px-6 py-5">
                                            <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                                                <FiCalendar className="text-purple-400/70" />
                                                {user.joined}
                                            </span>
                                    </td>

                                    <td className="px-6 py-5">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => openEditModal(user)}
                                                title="Edit user"
                                                aria-label={`Edit ${user.name}`}
                                                className="rounded-lg border border-purple-400/20 bg-purple-500/[0.07] p-2.5 text-purple-300 transition hover:border-purple-400/50 hover:bg-purple-500/20"
                                            >
                                                <FiEdit2 size={15} />
                                            </button>

                                            <button
                                                onClick={() => toggleBlock(user.id)}
                                                title={user.status === "Blocked" ? "Unblock user" : "Block user"}
                                                aria-label={user.status === "Blocked" ? `Unblock ${user.name}` : `Block ${user.name}`}
                                                className={`rounded-lg border p-2.5 transition ${
                                                    user.status === "Blocked"
                                                        ? "border-emerald-400/20 bg-emerald-500/[0.07] text-emerald-300 hover:border-emerald-400/50 hover:bg-emerald-500/20"
                                                        : "border-amber-400/20 bg-amber-500/[0.07] text-amber-300 hover:border-amber-400/50 hover:bg-amber-500/20"
                                                }`}
                                            >
                                                {user.status === "Blocked"
                                                    ? <FiUnlock size={15} />
                                                    : <FiLock size={15} />
                                                }
                                            </button>

                                            <button
                                                onClick={() => deleteUser(user.id)}
                                                title="Delete user"
                                                aria-label={`Delete ${user.name}`}
                                                className="rounded-lg border border-red-400/20 bg-red-500/[0.06] p-2.5 text-red-300 transition hover:border-red-400/50 hover:bg-red-500/20"
                                            >
                                                <FiTrash2 size={15} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-20 text-center">
                                        <div className="mx-auto flex max-w-sm flex-col items-center">
                                            <div className="mb-5 rounded-2xl border border-purple-400/20 bg-purple-500/10 p-5 text-purple-300">
                                                <FiSearch size={27} />
                                            </div>

                                            <h3 className="text-lg font-black text-white">
                                                No accounts found
                                            </h3>

                                            <p className="mt-2 text-sm text-slate-500">
                                                Try changing your search query or selected filters.
                                            </p>

                                            <button
                                                onClick={clearFilters}
                                                className="mt-5 rounded-xl border border-purple-400/25 bg-purple-500/10 px-5 py-3 text-xs font-bold text-purple-300 transition hover:bg-purple-500/20"
                                            >
                                                Clear all filters
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex flex-col justify-between gap-3 border-t border-white/[0.07] bg-[#0d0c16] px-6 py-5 sm:flex-row sm:items-center">
                        <p className="text-xs text-slate-500">
                            Showing{" "}
                            <span className="font-black text-purple-300">
                                {filteredUsers.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-black text-white">
                                {users.length}
                            </span>{" "}
                            accounts
                        </p>

                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                            <FiCheckCircle size={14} />
                            Directory available
                        </div>
                    </div>
                </section>

                <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">

                    <div className="group rounded-2xl border border-white/[0.07] bg-[#11101b] p-5 transition hover:border-purple-400/30">
                        <div className="mb-5 flex items-center justify-between">
                            <div className="rounded-xl border border-purple-400/20 bg-purple-500/10 p-3 text-purple-300">
                                <FiShield size={21} />
                            </div>

                            <FiArrowUpRight className="text-slate-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-300" />
                        </div>

                        <h3 className="font-bold text-white">
                            Access permissions
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            Manage administrator, moderator and standard user roles.
                        </p>
                    </div>

                    <div className="group rounded-2xl border border-white/[0.07] bg-[#11101b] p-5 transition hover:border-cyan-400/30">
                        <div className="mb-5 flex items-center justify-between">
                            <div className="rounded-xl border border-cyan-400/20 bg-cyan-500/10 p-3 text-cyan-300">
                                <FiDatabase size={21} />
                            </div>

                            <FiArrowUpRight className="text-slate-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" />
                        </div>

                        <h3 className="font-bold text-white">
                            Account directory
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            Review account records, registration dates and user statuses.
                        </p>
                    </div>

                    <div className="group rounded-2xl border border-white/[0.07] bg-[#11101b] p-5 transition hover:border-fuchsia-400/30">
                        <div className="mb-5 flex items-center justify-between">
                            <div className="rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/10 p-3 text-fuchsia-300">
                                <FiSettings size={21} />
                            </div>

                            <FiArrowUpRight className="text-slate-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fuchsia-300" />
                        </div>

                        <h3 className="font-bold text-white">
                            System administration
                        </h3>

                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                            Maintain account organization and monitor access settings.
                        </p>
                    </div>

                </section>

                <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-white/[0.07] py-6 text-[10px] text-slate-600 sm:flex-row sm:items-center">
                    <p className="font-semibold uppercase tracking-wider">
                        Brainwave Administration System
                        <span className="mx-2 text-purple-500">/</span>
                        User Control
                    </p>

                    <p className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Local demonstration environment
                    </p>
                </footer>
            </div>

            {modalOpen && (
                <Modal
                    title={editingUser ? "Edit user account" : "Create user account"}
                    subtitle="Configure account details and access permissions."
                    onClose={closeModal}
                >
                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div className="flex items-center gap-4 rounded-2xl border border-purple-400/15 bg-purple-500/[0.05] p-4">
                            <Avatar
                                name={form.name || "New User"}
                            />

                            <div>
                                <p className="text-sm font-bold text-white">
                                    {form.name || "New user"}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    {form.email || "user@example.com"}
                                </p>
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Full name
                            </label>

                            <input
                                type="text"
                                value={form.name}
                                onChange={(event) =>
                                    updateForm("name", event.target.value)
                                }
                                placeholder="Enter user's full name"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Email address
                            </label>

                            <input
                                type="email"
                                value={form.email}
                                onChange={(event) =>
                                    updateForm("email", event.target.value)
                                }
                                placeholder="example@email.com"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    Account role
                                </label>

                                <select
                                    value={form.role}
                                    onChange={(event) =>
                                        updateForm("role", event.target.value)
                                    }
                                    className={selectClass}
                                >
                                    <option value="User">User</option>
                                    <option value="Moderator">Moderator</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    Account status
                                </label>

                                <select
                                    value={form.status}
                                    onChange={(event) =>
                                        updateForm("status", event.target.value)
                                    }
                                    className={selectClass}
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Blocked">Blocked</option>
                                </select>
                            </div>
                        </div>

                        <div className="rounded-xl border border-purple-400/15 bg-purple-500/[0.05] p-4">
                            <div className="flex items-start gap-3">
                                <FiShield className="mt-0.5 shrink-0 text-purple-300" />

                                <div>
                                    <p className="text-xs font-bold text-purple-200">
                                        Access configuration
                                    </p>

                                    <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                                        The selected role determines the account's
                                        permission level. The status controls whether
                                        the account is active, inactive or blocked.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="rounded-xl border border-white/10 px-5 py-3 text-xs font-bold text-slate-400 transition hover:border-red-400/30 hover:text-red-300"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-6 py-3 text-xs font-black text-white shadow-lg shadow-purple-950/30 transition hover:brightness-110"
                            >
                                <FiSave size={15} />
                                {editingUser ? "Save changes" : "Create account"}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
}

export default AdminPanel;