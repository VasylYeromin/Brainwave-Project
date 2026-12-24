
import React, { useEffect, useMemo, useState } from "react";

import service from "../assets/services/service-1.png";
import service2 from "../assets/services/service-2.png";
import service3 from "../assets/services/service-3.png";

import Section from "../components/Section";

import {
    FiUsers,
    FiLayers,
    FiActivity,
    FiPlus,
    FiSearch,
    FiEdit2,
    FiTrash2,
    FiX,
    FiCheck,
    FiCheckCircle,
    FiCalendar,
    FiArrowUpRight,
    FiTarget,
    FiCpu,
    FiMoreHorizontal,
    FiDatabase,
    FiMonitor,
    FiZap,
    FiList,
    FiGrid,
} from "react-icons/fi";

const STORAGE_KEY = "brainwave_collaboration_v3";

const PROJECTS = [
    {
        id: "neural",
        name: "Neural Telemetry",
        category: "Artificial Intelligence",
        description:
            "Development of an intelligent telemetry system for monitoring, processing and analyzing real-time data.",
        image: service,
        color: "#a78bfa",
        icon: FiCpu,
        deadline: "2027-02-15"
    },
    {
        id: "integration",
        name: "System Integration",
        category: "Backend Development",
        description:
            "Integration of application services, database communication and external system modules.",
        image: service2,
        color: "#22d3ee",
        icon: FiDatabase,
        deadline: "2027-02-25"
    },
    {
        id: "interface",
        name: "Interactive Platform",
        category: "Frontend Development",
        description:
            "Implementation of responsive interfaces, interactive dashboards and user collaboration tools.",
        image: service3,
        color: "#f472b6",
        icon: FiMonitor,
        deadline: "2027-03-10"
    }
];

const TEAM = [
    {
        id: "alex",
        name: "Alex Morgan",
        role: "Project Manager",
        initials: "AM",
        color: "#a78bfa",
        online: true
    },
    {
        id: "emily",
        name: "Emily Carter",
        role: "Frontend Developer",
        initials: "EC",
        color: "#22d3ee",
        online: true
    },
    {
        id: "daniel",
        name: "Daniel Wilson",
        role: "Backend Developer",
        initials: "DW",
        color: "#f472b6",
        online: false
    },
    {
        id: "sophia",
        name: "Sophia Bennett",
        role: "AI Engineer",
        initials: "SB",
        color: "#34d399",
        online: true
    }
];

const COLUMNS = [
    { id: "todo", label: "To Do", color: "#a78bfa" },
    { id: "progress", label: "In Progress", color: "#22d3ee" },
    { id: "review", label: "In Review", color: "#fbbf24" },
    { id: "done", label: "Completed", color: "#34d399" }
];

const PRIORITIES = {
    Low: "text-slate-300 bg-slate-500/10 border-slate-500/20",
    Medium: "text-blue-300 bg-blue-500/10 border-blue-500/20",
    High: "text-orange-300 bg-orange-500/10 border-orange-500/20",
    Critical: "text-rose-300 bg-rose-500/10 border-rose-500/20"
};

const INITIAL_TASKS = [
    {
        id: "task-1",
        title: "Design telemetry architecture",
        description: "Define the architecture of the neural telemetry module.",
        project: "neural",
        assignee: "alex",
        status: "todo",
        priority: "High",
        due: "2027-01-15"
    },
    {
        id: "task-2",
        title: "Implement data processing",
        description: "Prepare the initial data processing pipeline.",
        project: "neural",
        assignee: "sophia",
        status: "progress",
        priority: "Critical",
        due: "2027-01-20"
    },
    {
        id: "task-3",
        title: "Develop analytics dashboard",
        description: "Create interactive telemetry visualization components.",
        project: "interface",
        assignee: "emily",
        status: "progress",
        priority: "High",
        due: "2027-01-25"
    },
    {
        id: "task-4",
        title: "Configure database connection",
        description: "Configure communication with the MongoDB database.",
        project: "integration",
        assignee: "daniel",
        status: "review",
        priority: "Medium",
        due: "2027-01-18"
    },
    {
        id: "task-5",
        title: "Create responsive navigation",
        description: "Improve navigation across desktop and mobile devices.",
        project: "interface",
        assignee: "emily",
        status: "done",
        priority: "Medium",
        due: "2027-01-10"
    },
    {
        id: "task-6",
        title: "Prepare API endpoints",
        description: "Implement communication endpoints for application modules.",
        project: "integration",
        assignee: "daniel",
        status: "todo",
        priority: "High",
        due: "2027-01-30"
    },
    {
        id: "task-7",
        title: "Configure anomaly detection",
        description: "Implement telemetry anomaly detection logic.",
        project: "neural",
        assignee: "sophia",
        status: "review",
        priority: "Critical",
        due: "2027-02-05"
    },
    {
        id: "task-8",
        title: "Create interface components",
        description: "Develop reusable components for the platform.",
        project: "interface",
        assignee: "alex",
        status: "done",
        priority: "Low",
        due: "2027-01-12"
    }
];

function createId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function loadWorkspace() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed.tasks) && Array.isArray(parsed.activity)) {
                return parsed;
            }
        }
    } catch (error) {
        console.error("Workspace loading error:", error);
    }

    return {
        tasks: INITIAL_TASKS,
        activity: [
            {
                id: "activity-1",
                message: "Brainwave collaboration workspace initialized.",
                time: new Date().toISOString(),
                type: "system"
            }
        ]
    };
}

function getMember(id) {
    return TEAM.find((member) => member.id === id);
}

function getProject(id) {
    return PROJECTS.find((project) => project.id === id);
}

function formatDate(date) {
    if (!date) return "No deadline";

    const parsed = new Date(`${date}T12:00:00`);

    if (Number.isNaN(parsed.getTime())) return "No deadline";

    return parsed.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

function Avatar({ member, size = "normal" }) {
    if (!member) return null;

    return (
        <div
            title={member.name}
            className={`relative flex shrink-0 items-center justify-center rounded-full border font-bold text-white ${
                size === "large" ? "h-12 w-12 text-sm" : "h-8 w-8 text-[10px]"
            }`}
            style={{
                backgroundColor: `${member.color}25`,
                borderColor: `${member.color}70`
            }}
        >
            {member.initials}

            {size === "large" && (
                <span
                    className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#151326] ${
                        member.online ? "bg-emerald-400" : "bg-slate-500"
                    }`}
                />
            )}
        </div>
    );
}

function ProgressBar({ value, color = "#8b5cf6" }) {
    return (
        <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
            <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                    width: `${Math.min(100, Math.max(0, value))}%`,
                    background: `linear-gradient(90deg, ${color}, #22d3ee)`
                }}
            />
        </div>
    );
}

function StatCard({ icon: Icon, title, value, description, color }) {
    return (
        <div className="group rounded-2xl border border-white/[0.08] bg-[#171529] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30">
            <div className="flex items-start justify-between">
                <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                        color,
                        backgroundColor: `${color}18`
                    }}
                >
                    <Icon size={21} />
                </div>

                <FiArrowUpRight className="text-slate-600 transition group-hover:text-violet-400" />
            </div>

            <div className="mt-5 text-3xl font-bold text-white">
                {value}
            </div>

            <div className="mt-1 font-medium text-slate-300">
                {title}
            </div>

            <p className="mt-2 text-xs text-slate-500">
                {description}
            </p>
        </div>
    );
}

function ProjectCard({ project, tasks, onOpen }) {
    const Icon = project.icon;

    const projectTasks = tasks.filter((task) => task.project === project.id);

    const completed = projectTasks.filter((task) => task.status === "done").length;

    const progress = projectTasks.length ? Math.round((completed / projectTasks.length) * 100) : 0;

    const members = TEAM.filter((member) => projectTasks.some((task) => task.assignee === member.id));

    return (
        <div className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#171529] transition duration-300 hover:-translate-y-1 hover:border-violet-400/40">
            <div className="relative h-48 overflow-hidden bg-[#211b39]">
                <img src={project.image} alt={`${project.name} illustration`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />

                <div className="absolute inset-0 bg-gradient-to-t from-[#171529] via-transparent to-black/10" />

                <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/40 backdrop-blur-md" style={{ color: project.color }}>
                    <Icon size={20} />
                </div>

                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs text-white backdrop-blur-md">
                    {project.category}
                </span>
            </div>

            <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-white">
                        {project.name}
                    </h3>

                    <FiMoreHorizontal className="shrink-0 text-slate-500" />
                </div>

                <p className="mt-2 min-h-[60px] text-sm leading-relaxed text-slate-400">
                    {project.description}
                </p>

                <div className="mt-5 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Project progress</span>
                    <span className="font-semibold text-white">
                        {progress}%
                    </span>
                </div>

                <div className="mt-2">
                    <ProgressBar value={progress} color={project.color} />
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <div className="flex -space-x-2">
                        {members.map((member) => (
                            <Avatar key={member.id} member={member} />
                        ))}
                    </div>

                    <span className="text-xs text-slate-400">
                        {projectTasks.length} tasks
                    </span>
                </div>

                <button type="button" onClick={onOpen} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 py-3 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/20">
                    Open project
                    <FiArrowUpRight />
                </button>
            </div>
        </div>
    );
}

function TaskCard({ task, onEdit, onMove }) {
    const member = getMember(task.assignee);
    const project = getProject(task.project);

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#1c1a31] p-4 transition hover:border-violet-400/30">
            <div className="flex items-center justify-between gap-2">
                <span
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                        PRIORITIES[task.priority] || PRIORITIES.Medium
                    }`}
                >
                    {task.priority}
                </span>

                <button type="button" onClick={onEdit} aria-label={`Edit ${task.title}`} className="rounded-lg p-2 text-slate-500 hover:bg-white/10 hover:text-white">
                    <FiEdit2 size={14} />
                </button>
            </div>

            <h4 className="mt-3 font-semibold leading-snug text-white">
                {task.title}
            </h4>

            <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {task.description}
            </p>

            {project && (
                <div className="mt-3 flex items-center gap-2 text-xs">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.color }} />
                    <span className="text-slate-300">
                        {project.name}
                    </span>
                </div>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                <div className="flex items-center gap-2">
                    <Avatar member={member} />
                    <span className="text-xs text-slate-400">
                        {member?.name || "Unassigned"}
                    </span>
                </div>

                {task.due && (
                    <span className="flex items-center gap-1 text-[10px] text-slate-500">
                        <FiCalendar />
                        {formatDate(task.due)}
                    </span>
                )}
            </div>

            <select aria-label={`Change status of ${task.title}`} value={task.status} onChange={(event) => onMove(event.target.value)} className="mt-4 w-full rounded-lg border border-white/[0.08] bg-[#111020] px-3 py-2 text-xs text-slate-300 outline-none focus:border-violet-400">
                {COLUMNS.map((column) => (
                    <option key={column.id} value={column.id}>
                        {column.label}
                    </option>
                ))}
            </select>
        </div>
    );
}

function TaskModal({ task, onClose, onSave, onDelete }) {
    const [form, setForm] = useState({ ...task });
    const [confirmDelete, setConfirmDelete] = useState(false);

    const update = (field, value) => {
        setForm((previous) => ({
            ...previous,
            [field]: value
        }));
    };

    const inputClass = "w-full rounded-xl border border-white/10 bg-[#111020] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-400";

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!form.title.trim()) return;

        onSave({
            ...form,
            title: form.title.trim(),
            description: form.description.trim()
        });
    };

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>

            <div role="dialog" aria-modal="true" aria-label={task.id ? "Edit task" : "Create task"} className="w-full max-w-xl rounded-3xl border border-violet-400/20 bg-[#19172c] p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                            Task management
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-white">
                            {task.id ? "Edit task" : "Create new task"}
                        </h3>
                    </div>

                    <button type="button" onClick={onClose} aria-label="Close" className="rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white">
                        <FiX size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="block space-y-2">
                        <span className="text-sm text-slate-300">
                            Task name
                        </span>

                        <input
                            required
                            autoFocus
                            value={form.title}
                            onChange={(e) => update("title", e.target.value)}
                            placeholder="Enter task name"
                            className={inputClass}
                        />
                    </label>

                    <label className="block space-y-2">
                        <span className="text-sm text-slate-300">
                            Description
                        </span>

                        <textarea
                            rows={3}
                            value={form.description}
                            onChange={(e) =>
                                update("description", e.target.value)
                            }
                            placeholder="Describe the task..."
                            className={inputClass}
                        />
                    </label>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block space-y-2">
                            <span className="text-sm text-slate-300">
                                Project
                            </span>

                            <select value={form.project} onChange={(e) => update("project", e.target.value)} className={inputClass}>
                                {PROJECTS.map((project) => (
                                    <option key={project.id} value={project.id}>
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block space-y-2">
                            <span className="text-sm text-slate-300">
                                Assigned member
                            </span>

                            <select value={form.assignee} onChange={(e) => update("assignee", e.target.value)} className={inputClass}>
                                {TEAM.map((member) => (
                                    <option key={member.id} value={member.id}>
                                        {member.name}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block space-y-2">
                            <span className="text-sm text-slate-300">
                                Priority
                            </span>

                            <select value={form.priority} onChange={(e) => update("priority", e.target.value)} className={inputClass}>
                                {Object.keys(PRIORITIES).map((priority) => (
                                    <option key={priority} value={priority}>
                                        {priority}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block space-y-2">
                            <span className="text-sm text-slate-300">
                                Status
                            </span>

                            <select value={form.status} onChange={(e) => update("status", e.target.value)} className={inputClass}>
                                {COLUMNS.map((column) => (
                                    <option key={column.id} value={column.id}>
                                        {column.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <label className="block space-y-2">
                        <span className="text-sm text-slate-300">
                            Deadline
                        </span>

                        <input type="date" value={form.due} onChange={(e) => update("due", e.target.value)} className={inputClass} />
                    </label>

                    <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">

                        <button type="submit" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500">
                            <FiCheck />
                            Save task
                        </button>

                        {task.id && (
                            <button
                                type="button"
                                onClick={() => {
                                    if (confirmDelete) {
                                        onDelete(task.id);
                                    } else {
                                        setConfirmDelete(true);
                                    }
                                }}
                                className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 hover:bg-rose-500/20"
                            >
                                <FiTrash2 />
                                {confirmDelete ? "Confirm" : "Delete"}
                            </button>

                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

const Collaboration = () => {
    const [workspace, setWorkspace] = useState(loadWorkspace);
    const [activeTab, setActiveTab] = useState("overview");
    const [selectedProject, setSelectedProject] = useState("all");
    const [search, setSearch] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("all");
    const [editingTask, setEditingTask] = useState(null);

    const { tasks, activity } = workspace;

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
        } catch (error) {
            console.error("Workspace saving error:", error);
        }
    }, [workspace]);

    const completed = tasks.filter((task) => task.status === "done").length;

    const inProgress = tasks.filter((task) => task.status === "progress").length;

    const review = tasks.filter((task) => task.status === "review").length;

    const completion = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

    const filteredTasks = useMemo(() => {
        const query = search.trim().toLowerCase();

        return tasks.filter((task) => {
            const matchesProject =
                selectedProject === "all" ||
                task.project === selectedProject;

            const matchesPriority =
                priorityFilter === "all" ||
                task.priority === priorityFilter;

            const matchesSearch =
                !query ||
                `${task.title} ${task.description}`
                    .toLowerCase()
                    .includes(query);

            return (
                matchesProject &&
                matchesPriority &&
                matchesSearch
            );
        });
    }, [tasks, selectedProject, priorityFilter, search]);

    const addActivity = (previous, message, type = "task") => [
        {
            id: createId(),
            message,
            time: new Date().toISOString(),
            type
        },
        ...previous
    ].slice(0, 50);

    const createTask = () => {
        setEditingTask({
            id: "",
            title: "",
            description: "",
            project: selectedProject === "all" ? PROJECTS[0].id : selectedProject,
            assignee: TEAM[0].id,
            status: "todo",
            priority: "Medium",
            due: ""
        });
    };

    const saveTask = (task) => {
        setWorkspace((previous) => {
            const isEditing = Boolean(task.id);

            const savedTask = {
                ...task,
                id: task.id || createId()
            };

            return {
                tasks: isEditing ? previous.tasks.map((item) => item.id === savedTask.id ? savedTask : item) : [...previous.tasks, savedTask],

                activity: addActivity(
                    previous.activity, `${isEditing ? "Updated" : "Created"} task: ${savedTask.title}`
                )
            };
        });

        setEditingTask(null);
    };

    const deleteTask = (id) => {
        setWorkspace((previous) => {
            const task = previous.tasks.find((item) => item.id === id);

            return {
                tasks: previous.tasks.filter((item) => item.id !== id),
                activity: addActivity(previous.activity, `Deleted task: ${task?.title || "Task"}`
                )
            };
        });

        setEditingTask(null);
    };

    const moveTask = (id, status) => {
        setWorkspace((previous) => {
            const task = previous.tasks.find((item) => item.id === id);

            if (!task || task.status === status) return previous;

            const column = COLUMNS.find((item) => item.id === status);

            return {
                tasks: previous.tasks.map((item) => item.id === id ? { ...item, status } : item),
                activity: addActivity(previous.activity, `${task.title} moved to ${column?.label || status}`)
            };
        });
    };

    const tabs = [
        { id: "overview", label: "Overview", icon: FiGrid },
        { id: "projects", label: "Projects", icon: FiLayers },
        { id: "board", label: "Task Board", icon: FiList },
        { id: "team", label: "Team", icon: FiUsers },
        { id: "activity", label: "Activity", icon: FiActivity }
    ];

    const openProject = (id) => {
        setSelectedProject(id);
        setActiveTab("board");
    };

    return (
        <Section id="collaboration">
            <div className="overflow-hidden rounded-3xl border border-violet-500/20 bg-[#100e1d] text-white">

                <div className="relative overflow-hidden border-b border-white/[0.07] bg-[#17132a] px-6 py-8 md:px-9 md:py-10">
                    <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />
                    <div className="absolute -bottom-40 right-1/3 h-72 w-72 rounded-full bg-cyan-500/[0.07] blur-3xl" />

                    <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
                        <div className="max-w-2xl">
                            <div className="mb-5 flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                                    Brainwave / Collaboration System
                                </span>
                            </div>

                            <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
                                Collaboration
                                <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                                    Workspace
                                </span>
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
                                A centralized environment for project
                                coordination, task management and team
                                performance monitoring within the Brainwave
                                information system.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                <button type="button" onClick={createTask} className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">
                                    <FiPlus size={17} />
                                    Create new task
                                </button>

                                <button type="button" onClick={() => setActiveTab("projects")} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
                                    View projects
                                    <FiArrowUpRight />
                                </button>
                            </div>
                        </div>

                        <div className="relative hidden w-full max-w-[320px] lg:block">

                            <img src={service} alt="Brainwave collaboration technology illustration" className="h-52 w-full rounded-2xl object-cover opacity-90" />

                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#17132a]/70 to-transparent" />

                            <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-black/30 px-4 py-2 backdrop-blur-md">
                                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                                    <FiZap />
                                    Connected workspace
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8 px-4 py-7 md:px-8">

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <StatCard
                            icon={FiLayers}
                            title="Total Projects"
                            value={PROJECTS.length}
                            description="Registered workspace projects"
                            color="#a78bfa"
                        />

                        <StatCard
                            icon={FiUsers}
                            title="Team Members"
                            value={TEAM.length}
                            description="Project collaboration members"
                            color="#22d3ee"
                        />

                        <StatCard
                            icon={FiActivity}
                            title="In Progress"
                            value={inProgress}
                            description="Currently active tasks"
                            color="#f472b6"
                        />

                        <StatCard
                            icon={FiCheckCircle}
                            title="Completed Tasks"
                            value={completed}
                            description={`${completion}% overall completion`}
                            color="#34d399"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;

                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                                        activeTab === tab.id ? "bg-violet-600 text-white shadow-lg shadow-violet-950/30" : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                                    }`}
                                >
                                    <Icon size={17} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    {activeTab === "overview" && (
                        <div className="space-y-8">
                            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                                <div className="rounded-2xl border border-white/[0.08] bg-[#171529] p-6 xl:col-span-2">
                                    <div className="flex items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-xl font-bold">
                                                Project performance
                                            </h3>
                                            <p className="mt-1 text-sm text-slate-400">
                                                Overall task completion status
                                            </p>
                                        </div>

                                        <FiTarget className="text-violet-400" size={25} />
                                    </div>

                                    <div className="mt-8 flex flex-col items-center gap-7 sm:flex-row">
                                        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full"
                                             style={{
                                                 background: `conic-gradient(#8b5cf6 ${completion}%, #29243e ${completion}% 100%)`
                                             }}
                                        >
                                            <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#171529]">
                                                <span className="text-3xl font-bold">
                                                    {completion}%
                                                </span>
                                                <span className="text-[10px] uppercase tracking-wider text-slate-500">
                                                    Completed
                                                </span>
                                            </div>
                                        </div>

                                        <div className="w-full space-y-5">
                                            {COLUMNS.map((column) => {
                                                const count = tasks.filter(
                                                    (task) => task.status === column.id
                                                ).length;

                                                return (
                                                    <div key={column.id}>
                                                        <div className="mb-2 flex justify-between text-sm">
                                                            <span className="text-slate-400">
                                                                {column.label}
                                                            </span>
                                                            <span className="font-semibold text-white">
                                                                {count}
                                                            </span>
                                                        </div>

                                                        <ProgressBar
                                                            value={
                                                                tasks.length ? count / tasks.length * 100 : 0
                                                            }
                                                            color={column.color}
                                                        />
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-white/[0.08] bg-[#171529] p-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-bold">
                                            Team availability
                                        </h3>
                                        <FiUsers className="text-cyan-400" size={22} />
                                    </div>

                                    <p className="mt-1 text-sm text-slate-400">
                                        Workspace member status
                                    </p>

                                    <div className="mt-6 space-y-5">
                                        {TEAM.map((member) => (

                                            <div key={member.id} className="flex items-center justify-between gap-3">
                                                <div className="flex items-center gap-3">
                                                    <Avatar member={member} size="large" />

                                                    <div>
                                                        <p className="text-sm font-semibold">
                                                            {member.name}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {member.role}
                                                        </p>
                                                    </div>
                                                </div>

                                                <span className={`h-2 w-2 rounded-full ${
                                                    member.online ? "bg-emerald-400" : "bg-slate-500"
                                                }`} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="mb-5 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold">
                                            Featured projects
                                        </h3>
                                        <p className="mt-1 text-sm text-slate-400">
                                            Overview of current development projects
                                        </p>
                                    </div>

                                    <button type="button" onClick={() => setActiveTab("projects")} className="text-sm font-semibold text-violet-400 hover:text-violet-300">
                                        View all
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                                    {PROJECTS.map((project) => (
                                        <ProjectCard
                                            key={project.id}
                                            project={project}
                                            tasks={tasks}
                                            onOpen={() => openProject(project.id)}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "projects" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-bold">
                                    Project management
                                </h3>
                                <p className="mt-2 text-sm text-slate-400">
                                    Manage development projects and monitor their progress.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                                {PROJECTS.map((project) => (
                                    <ProjectCard
                                        key={project.id}
                                        project={project}
                                        tasks={tasks}
                                        onOpen={() => openProject(project.id)}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "board" && (
                        <div className="space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Task management
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-400">
                                        Organize assignments and monitor development stages.
                                    </p>
                                </div>

                                <button type="button" onClick={createTask} className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold hover:bg-violet-500">
                                    <FiPlus />
                                    Add task
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-3 rounded-2xl border border-white/[0.08] bg-[#171529] p-4">
                                <div className="flex min-w-[180px] flex-1 items-center gap-3 rounded-xl border border-white/[0.08] bg-[#100e1d] px-4">
                                    <FiSearch className="text-slate-500" />
                                    <input
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search tasks..."
                                        className="w-full bg-transparent py-3 text-sm text-white outline-none"
                                    />
                                </div>

                                <select value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)} aria-label="Filter by project" className="rounded-xl border border-white/[0.08] bg-[#100e1d] px-4 py-3 text-sm text-slate-300 outline-none">
                                    <option value="all">All projects</option>
                                    {PROJECTS.map((project) => (
                                        <option key={project.id} value={project.id}>
                                            {project.name}
                                        </option>
                                    ))}
                                </select>

                                <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} aria-label="Filter by priority" className="rounded-xl border border-white/[0.08] bg-[#100e1d] px-4 py-3 text-sm text-slate-300 outline-none">
                                    <option value="all">All priorities</option>
                                    {Object.keys(PRIORITIES).map((priority) => (
                                        <option key={priority} value={priority}>
                                            {priority}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                {COLUMNS.map((column) => {
                                    const columnTasks = filteredTasks.filter(
                                        (task) => task.status === column.id
                                    );

                                    return (
                                        <div key={column.id} className="rounded-2xl border border-white/[0.08] bg-[#151326] p-3">

                                            <div className="mb-4 flex items-center justify-between border-b-2 pb-3" style={{ borderColor: column.color }}>

                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className="h-2 w-2 rounded-full"
                                                        style={{ backgroundColor: column.color }}
                                                    />
                                                    <h4 className="text-sm font-semibold">
                                                        {column.label}
                                                    </h4>
                                                </div>

                                                <span className="rounded-lg bg-white/[0.07] px-2 py-1 text-xs text-slate-300">
                                                    {columnTasks.length}
                                                </span>
                                            </div>

                                            <div className="space-y-3">
                                                {columnTasks.map((task) => (
                                                    <TaskCard
                                                        key={task.id}
                                                        task={task}
                                                        onEdit={() => setEditingTask(task)}
                                                        onMove={(status) =>
                                                            moveTask(task.id, status)
                                                        }
                                                    />
                                                ))}

                                                {columnTasks.length === 0 && (
                                                    <div className="rounded-xl border border-dashed border-white/10 py-8 text-center text-xs text-slate-500">
                                                        No tasks available
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {activeTab === "team" && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-bold">
                                    Team directory
                                </h3>
                                <p className="mt-2 text-sm text-slate-400">
                                    Members, responsibilities and task distribution.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                                {TEAM.map((member) => {
                                    const assigned = tasks.filter((task) => task.assignee === member.id);

                                    const done = assigned.filter((task) => task.status === "done").length;

                                    const percent = assigned.length ? Math.round(done / assigned.length * 100) : 0;

                                    return (

                                        <div key={member.id} className="rounded-2xl border border-white/[0.08] bg-[#171529] p-5 transition hover:border-violet-400/30">
                                            <div className="flex items-center gap-3">
                                                <Avatar member={member} size="large" />

                                                <div>
                                                    <h4 className="font-semibold text-white">
                                                        {member.name}
                                                    </h4>
                                                    <p className="text-xs text-slate-400">
                                                        {member.role}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="mt-6 flex justify-between text-sm">
                                                <span className="text-slate-400">
                                                    Assigned tasks
                                                </span>
                                                <span className="font-semibold">
                                                    {assigned.length}
                                                </span>
                                            </div>

                                            <div className="mb-2 mt-4 flex justify-between text-xs">
                                                <span className="text-slate-400">
                                                    Completed
                                                </span>
                                                <span className="text-white">
                                                    {percent}%
                                                </span>
                                            </div>

                                            <ProgressBar value={percent} color={member.color} />

                                            <div className="mt-5 flex items-center gap-2 text-xs">
                                                <span className={`h-2 w-2 rounded-full ${
                                                    member.online ? "bg-emerald-400" : "bg-slate-500"
                                                }`} />
                                                <span className="text-slate-400">
                                                    {member.online ? "Available" : "Offline"}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {activeTab === "activity" && (
                        <div className="space-y-5">
                            <div>
                                <h3 className="text-2xl font-bold">
                                    Activity history
                                </h3>
                                <p className="mt-2 text-sm text-slate-400">
                                    Records of changes made in the workspace.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/[0.08] bg-[#171529] p-5 md:p-7">
                                <div className="space-y-5">
                                    {activity.map((entry) => (
                                        <div key={entry.id} className="flex gap-4 border-b border-white/[0.06] pb-5 last:border-0 last:pb-0">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                                                {entry.type === "system" ? <FiCpu /> : <FiActivity />
                                                }
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm leading-relaxed text-slate-200">
                                                    {entry.message}
                                                </p>

                                                <p className="mt-2 text-xs text-slate-500">
                                                    {new Date(entry.time).toLocaleString("en-GB", {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit"
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                    ))}

                                    {activity.length === 0 && (
                                        <p className="py-8 text-center text-sm text-slate-500">
                                            No activity recorded yet.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-r from-[#201735] via-[#19172c] to-[#102432] p-6">
                        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                                    <FiTarget size={23} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-white">
                                        Workspace performance
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-400">
                                        Current completion across all projects.
                                    </p>
                                </div>
                            </div>

                            <div className="min-w-[180px]">
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-slate-400">
                                        Overall progress
                                    </span>
                                    <span className="font-bold text-cyan-300">
                                        {completion}%
                                    </span>
                                </div>

                                <ProgressBar value={completion} />
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
                            <div>
                                <p className="text-2xl font-bold text-white">
                                    {tasks.length}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Total tasks
                                </p>
                            </div>

                            <div>
                                <p className="text-2xl font-bold text-cyan-300">
                                    {inProgress}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    In progress
                                </p>
                            </div>

                            <div>
                                <p className="text-2xl font-bold text-amber-300">
                                    {review}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    In review
                                </p>
                            </div>

                            <div>
                                <p className="text-2xl font-bold text-emerald-300">
                                    {completed}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Completed
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {editingTask && (
                <TaskModal key={editingTask.id || "new-task"} task={editingTask} onClose={() => setEditingTask(null)} onSave={saveTask} onDelete={deleteTask} />
            )}
        </Section>
    );
};

export default Collaboration;