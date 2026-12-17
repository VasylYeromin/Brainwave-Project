
import React, { useCallback, useEffect, useRef, useState } from "react";

import cells from "../assets/robots/cells.png";

const networkNodes = [
    {
        id: 1,
        name: "Alpha",
        role: "Central server",
        type: "CORE",
        status: "Online",
        latency: 12,
        traffic: "2.4 MB/s",
        description:
            "The central Brainwave server processes incoming telemetry, manages connected clients and coordinates communication between network components.",
        color: "cyan",
        icon: "◇",
    },
    {
        id: 2,
        name: "Beta",
        role: "User gateway",
        type: "GATEWAY",
        status: "Online",
        latency: 24,
        traffic: "840 KB/s",
        description:
            "The user gateway receives client requests, transfers information to the central server and maintains an active connection with the system.",
        color: "violet",
        icon: "⌘",
    },
    {
        id: 3,
        name: "Gamma",
        role: "Telemetry module",
        type: "TELEMETRY",
        status: "Online",
        latency: 18,
        traffic: "1.2 MB/s",
        description:
            "The telemetry module collects runtime information, monitors network activity and provides data for system performance analysis.",
        color: "emerald",
        icon: "⌁",
    },
];

const visualizationModes = [
    {
        id: "network",
        label: "Network",
        description: "Network structure",
        icon: "◇",
    },
    {
        id: "traffic",
        label: "Data flow",
        description: "Data transmission",
        icon: "↗",
    },
    {
        id: "nodes",
        label: "Nodes",
        description: "Connected components",
        icon: "⌘",
    },
    {
        id: "diagnostics",
        label: "Diagnostics",
        description: "System diagnostics",
        icon: "⌁",
    },
];

const initialLogs = [
    "Brainwave network initialized",
    "Central server connected",
    "Telemetry module registered",
    "Network communication established",
];

function getTime() {
    return new Date().toLocaleTimeString("en-GB", {
        hour12: false,
    });
}

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function MetricCard({label, value, detail, icon, color = "cyan"}) {
    const colors = {
        cyan: {
            icon: "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
            glow: "group-hover:bg-cyan-400/10",
        },
        violet: {
            icon: "border-violet-400/20 bg-violet-400/10 text-violet-300",
            glow: "group-hover:bg-violet-400/10",
        },
        emerald: {
            icon: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
            glow: "group-hover:bg-emerald-400/10",
        },
        amber: {
            icon: "border-amber-400/20 bg-amber-400/10 text-amber-300",
            glow: "group-hover:bg-amber-400/10",
        },
    };

    const theme = colors[color] || colors.cyan;

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0c1220] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-xl hover:shadow-black/20">
            <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/[0.03] blur-3xl transition duration-500 ${theme.glow}`}
            />

            <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                        {label}
                    </p>

                    <p className="mt-3 truncate text-3xl font-semibold tracking-tight text-white">
                        {value}
                    </p>

                    <p className="mt-2 text-[11px] text-slate-500">
                        {detail}
                    </p>
                </div>

                <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl ${theme.icon}`}
                >
                    {icon}
                </div>
            </div>
        </div>
    );
}

function SectionHeading({eyebrow, title, description, action}) {
    return (
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-400">
                    {eyebrow}
                </p>

                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {title}
                </h2>

                {description && (
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                        {description}
                    </p>
                )}
            </div>

            {action}
        </div>
    );
}

function StatusIndicator({ status }) {
    const online = status === "Online";

    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider ${
                online
                    ? "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300"
                    : "border-amber-400/20 bg-amber-400/[0.07] text-amber-300"
            }`}
        >
            <span
                className={`h-1.5 w-1.5 rounded-full ${
                    online
                        ? "animate-pulse bg-emerald-400"
                        : "bg-amber-400"
                }`}
            />

            {status}
        </span>
    );
}

function ProgressBar({label, value, color = "cyan"}) {
    const colors = {
        cyan: "from-cyan-400 to-blue-500",
        violet: "from-violet-400 to-purple-500",
        emerald: "from-emerald-400 to-teal-500",
        amber: "from-amber-400 to-orange-500",
    };

    return (
        <div>
            <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-medium text-slate-400">
                    {label}
                </span>

                <span className="font-mono text-[10px] text-slate-300">
                    {value}%
                </span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                    className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${colors[color]}`}
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
}

function AnimatedNetwork({isSimulating, activeNode, visualizationMode}) {
    const modeFilters = {
        network: "",
        traffic: "saturate-150 brightness-125",
        nodes: "hue-rotate-20 saturate-150",
        diagnostics: "grayscale contrast-125",
    };

    const selectedFilter = modeFilters[visualizationMode] || "";

    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">

            <div className="relative flex h-full w-full items-center justify-center">

                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-cyan-500/[0.10] blur-[90px] sm:h-[470px] sm:w-[470px]" />

                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/[0.08] blur-[80px]" />


                <div
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/[0.13] sm:h-[500px] sm:w-[500px] ${
                        isSimulating ? "animate-[spin_45s_linear_infinite]" : ""
                    }`}
                >
                    <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.9)]" />

                    <span className="absolute bottom-[12%] right-[12%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_18px_rgba(167,139,250,0.9)]" />

                    <span className="absolute bottom-[18%] left-[10%] h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.9)]" />
                </div>

                <div
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-[275px] w-[275px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-violet-400/20 sm:h-[400px] sm:w-[400px] ${
                        isSimulating
                            ? "animate-[spin_32s_linear_infinite_reverse]"
                            : ""
                    }`}
                >
                    <span className="absolute left-[8%] top-[20%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_18px_rgba(167,139,250,0.9)]" />

                    <span className="absolute bottom-[12%] right-[20%] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.9)]" />
                </div>

                <div
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.16] sm:h-[310px] sm:w-[310px] ${
                        isSimulating
                            ? "animate-[spin_55s_linear_infinite]"
                            : ""
                    }`}
                />

                {[
                    {
                        position: "left-[19%] top-[28%]",
                        color: "bg-cyan-300",
                        delay: "[animation-delay:0ms]",
                    },
                    {
                        position: "right-[18%] top-[32%]",
                        color: "bg-violet-300",
                        delay: "[animation-delay:500ms]",
                    },
                    {
                        position: "left-[27%] bottom-[24%]",
                        color: "bg-emerald-300",
                        delay: "[animation-delay:1000ms]",
                    },
                    {
                        position: "right-[26%] bottom-[22%]",
                        color: "bg-blue-300",
                        delay: "[animation-delay:1500ms]",
                    },
                    {
                        position: "left-[50%] top-[12%]",
                        color: "bg-cyan-200",
                        delay: "[animation-delay:700ms]",
                    },
                    {
                        position: "left-[50%] bottom-[12%]",
                        color: "bg-violet-200",
                        delay: "[animation-delay:1200ms]",
                    },
                ].map((particle, index) => (
                    <span
                        key={index}
                        className={`pointer-events-none absolute z-[3] h-2 w-2 rounded-full ${particle.position} ${particle.color} shadow-[0_0_16px_currentColor] ${
                            isSimulating
                                ? `animate-ping ${particle.delay}`
                                : "opacity-40"
                        }`}
                    />
                ))}

                <div className="pointer-events-none absolute left-[15%] top-1/2 h-px w-[70%] -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                <div className="pointer-events-none absolute left-1/2 top-[15%] h-[70%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-violet-400/25 to-transparent" />

                <div className="relative z-[2] flex h-[72%] w-[90%] items-center justify-center sm:h-[82%]">

                    <div
                        className={`pointer-events-none absolute inset-[12%] rounded-full bg-cyan-400/[0.12] blur-[60px] transition-all duration-700 ${
                            isSimulating
                                ? "scale-110 opacity-100"
                                : "scale-90 opacity-40"
                        }`}
                    />

                    <div
                        className={`pointer-events-none absolute h-[75%] w-[75%] rounded-full border border-cyan-300/[0.08] ${
                            isSimulating
                                ? "animate-[spin_70s_linear_infinite]"
                                : ""
                        }`}
                    />

                    <img
                        src={cells}
                        alt="Brainwave neural network visualization"
                        draggable="false"
                        className={`relative z-[2] max-h-full max-w-full select-none object-contain drop-shadow-[0_0_25px_rgba(34,211,238,0.22)] transition-all duration-700 ${
                            isSimulating
                                ? "animate-[pulse_4s_ease-in-out_infinite] drop-shadow-[0_0_45px_rgba(34,211,238,0.35)]"
                                : "opacity-70"
                        } ${selectedFilter}`}
                    />

                    <div
                        className={`absolute left-[20%] top-[25%] z-[4] flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold backdrop-blur-md transition-all duration-500 ${
                            activeNode === 1
                                ? "scale-110 border-cyan-300/60 bg-cyan-400/20 text-cyan-200 shadow-[0_0_25px_rgba(34,211,238,0.55)]"
                                : "border-white/10 bg-black/40 text-slate-500"
                        }`}
                    >
                        A
                    </div>

                    <div
                        className={`absolute right-[20%] top-[35%] z-[4] flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold backdrop-blur-md transition-all duration-500 ${
                            activeNode === 2
                                ? "scale-110 border-violet-300/60 bg-violet-400/20 text-violet-200 shadow-[0_0_25px_rgba(167,139,250,0.55)]"
                                : "border-white/10 bg-black/40 text-slate-500"
                        }`}
                    >
                        B
                    </div>

                    <div
                        className={`absolute bottom-[23%] left-[44%] z-[4] flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold backdrop-blur-md transition-all duration-500 ${
                            activeNode === 3
                                ? "scale-110 border-emerald-300/60 bg-emerald-400/20 text-emerald-200 shadow-[0_0_25px_rgba(52,211,153,0.55)]"
                                : "border-white/10 bg-black/40 text-slate-500"
                        }`}
                    >
                        G
                    </div>

                    {isSimulating && (
                        <>
                            <span className="pointer-events-none absolute left-[20%] top-[25%] z-[3] h-8 w-8 animate-ping rounded-full border border-cyan-300/40" />

                            <span className="pointer-events-none absolute right-[20%] top-[35%] z-[3] h-8 w-8 animate-ping rounded-full border border-violet-300/40 [animation-delay:700ms]" />

                            <span className="pointer-events-none absolute bottom-[23%] left-[44%] z-[3] h-8 w-8 animate-ping rounded-full border border-emerald-300/40 [animation-delay:1200ms]" />
                        </>
                    )}
                </div>

                {isSimulating && (
                    <>
                        <span className="pointer-events-none absolute left-[30%] top-[30%] z-[4] h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-200 shadow-[0_0_12px_rgba(34,211,238,1)]" />

                        <span className="pointer-events-none absolute right-[30%] top-[45%] z-[4] h-1.5 w-1.5 animate-bounce rounded-full bg-violet-200 shadow-[0_0_12px_rgba(167,139,250,1)] [animation-delay:400ms]" />

                        <span className="pointer-events-none absolute bottom-[30%] left-[35%] z-[4] h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-200 shadow-[0_0_12px_rgba(52,211,153,1)] [animation-delay:800ms]" />

                        <span className="pointer-events-none absolute bottom-[40%] right-[35%] z-[4] h-1 w-1 animate-ping rounded-full bg-blue-200" />
                    </>
                )}
            </div>
        </div>
    );
}

function OpenGL() {
    const [activeNode, setActiveNode] = useState(1);

    const [visualizationMode, setVisualizationMode] =
        useState("network");

    const [isSimulating, setIsSimulating] = useState(true);

    const [zoom, setZoom] = useState(1);

    const [rotation, setRotation] = useState({
        x: -5,
        y: 0,
    });

    const [fps, setFps] = useState(120);
    const [gpuLoad, setGpuLoad] = useState(48);
    const [networkLoad, setNetworkLoad] = useState(36);
    const [packets, setPackets] = useState(1248);

    const [logs, setLogs] = useState(initialLogs);

    const dragRef = useRef({
        active: false,
        x: 0,
        y: 0,
        moved: false,
    });

    const activeNodeData = networkNodes.find((node) => node.id === activeNode) || networkNodes[0];

    const addLog = useCallback((message) => {
        setLogs((previous) =>
            [`[${getTime()}] ${message}`, ...previous].slice(0, 12)
        );
    }, []);

    const handleSelectNode = useCallback(
        (nodeId) => {
            const node = networkNodes.find(
                (item) => item.id === nodeId
            );

            if (!node) return;

            setActiveNode(nodeId);

            addLog(`Selected network node ${node.name}`);
        },
        [addLog]
    );

    const handleToggleSimulation = useCallback(() => {
        setIsSimulating((previous) => {
            const next = !previous;

            addLog(
                next ? "Network telemetry simulation resumed" : "Network telemetry simulation paused"
            );

            return next;
        });
    }, [addLog]);

    const handleModeChange = useCallback(
        (mode) => {
            setVisualizationMode(mode);

            const selectedMode = visualizationModes.find(
                (item) => item.id === mode
            );

            addLog(
                `Visualization changed to ${
                    selectedMode?.label || mode
                }`
            );
        },
        [addLog]
    );

    const handleResetCamera = useCallback(() => {
        setRotation({
            x: -5,
            y: 0,
        });

        setZoom(1);

        addLog("3D viewport camera reset");
    }, [addLog]);

    const handleZoomIn = () => {
        setZoom((value) =>
            Math.min(1.5, +(value + 0.1).toFixed(1))
        );
    };

    const handleZoomOut = () => {
        setZoom((value) =>
            Math.max(0.7, +(value - 0.1).toFixed(1))
        );
    };

    useEffect(() => {
        if (!isSimulating) return undefined;

        const interval = window.setInterval(() => {
            setFps(getRandomNumber(118, 122));

            setGpuLoad((previous) =>
                Math.min(
                    82,
                    Math.max(
                        30,
                        previous + getRandomNumber(-3, 3)
                    )
                )
            );

            setNetworkLoad((previous) =>
                Math.min(
                    90,
                    Math.max(
                        20,
                        previous + getRandomNumber(-4, 4)
                    )
                )
            );

            setPackets((previous) =>
                previous + getRandomNumber(2, 9)
            );
        }, 1200);

        return () => window.clearInterval(interval);
    }, [isSimulating]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            const target = event.target;

            if (
                target instanceof HTMLElement &&
                (
                    target.isContentEditable ||
                    ["INPUT", "TEXTAREA", "SELECT"].includes(
                        target.tagName
                    )
                )
            ) {
                return;
            }

            if (event.altKey || event.ctrlKey || event.metaKey) {
                return;
            }

            if (["1", "2", "3"].includes(event.key)) {
                handleSelectNode(Number(event.key));
            }

            if (event.code === "Space") {
                event.preventDefault();
                handleToggleSimulation();
            }

            if (event.key.toLowerCase() === "r") {
                handleResetCamera();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [
        handleSelectNode,
        handleToggleSimulation,
        handleResetCamera,
    ]);

    const handlePointerDown = (event) => {
        if (event.button !== 0) return;

        dragRef.current = {
            active: true,
            x: event.clientX,
            y: event.clientY,
            moved: false,
        };

        event.currentTarget.setPointerCapture?.(
            event.pointerId
        );
    };

    const handlePointerMove = (event) => {
        if (!dragRef.current.active) return;

        const deltaX =
            event.clientX - dragRef.current.x;

        const deltaY =
            event.clientY - dragRef.current.y;

        if (Math.abs(deltaX) + Math.abs(deltaY) > 2) {
            dragRef.current.moved = true;
        }

        setRotation((previous) => ({
            x: Math.max(
                -55,
                Math.min(55, previous.x - deltaY * 0.45)
            ),
            y: previous.y + deltaX * 0.45,
        }));

        dragRef.current.x = event.clientX;
        dragRef.current.y = event.clientY;
    };

    const handlePointerUp = () => {
        dragRef.current.active = false;
    };

    const getNodeColor = (color) => {
        const colors = {
            cyan: "border-cyan-400/30 bg-cyan-400/[0.08] text-cyan-300",
            violet: "border-violet-400/30 bg-violet-400/[0.08] text-violet-300",
            emerald: "border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300",
        };

        return colors[color] || colors.cyan;
    };

    return (
        <div id="openGL" className="relative min-h-screen overflow-x-hidden bg-[#070b14] font-sans text-slate-100 selection:bg-cyan-400/30">

            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
                <div className="absolute -left-48 -top-48 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.07] blur-[140px]" />

                <div className="absolute -right-48 top-[35%] h-[500px] w-[500px] rounded-full bg-violet-500/[0.07] blur-[140px]" />

                <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-blue-500/[0.05] blur-[120px]" />

                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(15,55,75,0.12),transparent_55%)]" />
            </div>

            <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#080c15]/90 backdrop-blur-2xl">
                <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

                    <a
                        href="#openGL"
                        className="group flex items-center gap-3"
                        aria-label="Brainwave Network home"
                    >
                        <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/20 to-blue-600/10 shadow-lg shadow-cyan-950/30 transition duration-300 group-hover:scale-105 group-hover:shadow-cyan-500/20">
                            <span className="text-2xl text-cyan-300">
                                ⌘
                            </span>

                            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-pulse rounded-full border-2 border-[#080c15] bg-emerald-400" />
                        </div>

                        <div>
                            <p className="text-base font-bold tracking-wide text-white">
                                Brainwave{" "}
                                <span className="text-cyan-400">
                                    Network
                                </span>
                            </p>

                            <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-slate-500">
                                3D visualization system
                            </p>
                        </div>
                    </a>

                    <div className="flex flex-wrap items-center gap-3">
                        <span className="hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[10px] text-slate-400 sm:inline-flex">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                            DIPLOMA PROJECT
                        </span>

                        <button
                            type="button"
                            onClick={handleToggleSimulation}
                            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                                isSimulating
                                    ? "border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300 hover:bg-emerald-400/[0.14]"
                                    : "border-amber-400/20 bg-amber-400/[0.08] text-amber-300 hover:bg-amber-400/[0.14]"
                            }`}
                        >
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                    isSimulating ? "animate-pulse bg-emerald-400" : "bg-amber-400"
                                }`}
                            />

                            {isSimulating ? "System online" : "Simulation paused"}
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative z-10 mx-auto max-w-[1800px] px-4 py-8 sm:px-6 lg:px-8">

                <section className="mb-9 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">

                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />

                            Brainwave system / 3D environment
                        </div>

                        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                            3D{" "}
                            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                                Network
                            </span>
                        </h1>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                            Explore the Brainwave network architecture
                            in an interactive three-dimensional
                            environment. Monitor connected nodes,
                            visualize data communication and observe
                            system telemetry.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {[
                                "Interactive visualization",
                                "Network monitoring",
                                "Telemetry simulation",
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[10px] text-slate-400"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <a
                            href="#viewport"
                            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-xs font-bold text-[#06101b] transition hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-500/20"
                        >
                            Explore network
                            <span>↓</span>
                        </a>

                        <button
                            type="button"
                            onClick={handleResetCamera}
                            className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                        >
                            ↺ Reset view
                        </button>
                    </div>
                </section>

                <section aria-label="Network overview" className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard
                        label="Connected nodes"
                        value="03"
                        detail="Registered network components"
                        color="cyan"
                        icon="◇"
                    />

                    <MetricCard
                        label="Data packets"
                        value={packets.toLocaleString("en-US")}
                        detail="Simulated transmitted packets"
                        color="violet"
                        icon="↗"
                    />

                    <MetricCard
                        label="Network load"
                        value={`${networkLoad}%`}
                        detail="Simulated network activity"
                        color="emerald"
                        icon="⌁"
                    />

                    <MetricCard
                        label="System status"
                        value={isSimulating ? "Active" : "Paused"}
                        detail="Telemetry simulation"
                        color={isSimulating ? "emerald" : "amber"}
                        icon="◎"
                    />
                </section>

                <section id="viewport" className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">

                    <div className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101d] shadow-2xl shadow-black/20">

                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-5 sm:px-6">
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h2 className="text-base font-semibold text-white">
                                        3D Network Viewport
                                    </h2>

                                    <span className="rounded-md border border-cyan-400/15 bg-cyan-400/[0.05] px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-cyan-300">
                                        Animated preview
                                    </span>
                                </div>

                                <p className="mt-1 text-xs text-slate-500">
                                    Interactive network visualization
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleZoomOut}
                                    disabled={zoom <= 0.7}
                                    aria-label="Zoom out"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.025] text-lg text-slate-300 transition hover:bg-white/[0.08] disabled:opacity-30"
                                >
                                    −
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setZoom(1)}
                                    className="min-w-[62px] rounded-lg border border-white/[0.08] bg-white/[0.025] px-2 py-2 font-mono text-xs text-cyan-300 transition hover:bg-white/[0.08]"
                                >
                                    {Math.round(zoom * 100)}%
                                </button>

                                <button
                                    type="button"
                                    onClick={handleZoomIn}
                                    disabled={zoom >= 1.5}
                                    aria-label="Zoom in"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.025] text-lg text-slate-300 transition hover:bg-white/[0.08] disabled:opacity-30"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div
                            className="relative min-h-[420px] overflow-hidden bg-[#060b14] sm:min-h-[540px] lg:min-h-[650px]"
                            style={{
                                touchAction: "pan-y",
                            }}
                            onPointerDown={handlePointerDown}
                            onPointerMove={handlePointerMove}
                            onPointerUp={handlePointerUp}
                            onPointerCancel={handlePointerUp}
                            onLostPointerCapture={handlePointerUp}
                        >

                            <div
                                className="pointer-events-none absolute inset-0 opacity-50"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(rgba(72,126,166,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(72,126,166,0.09) 1px, transparent 1px)",
                                    backgroundSize: "38px 38px",
                                }}
                            />

                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,100,130,0.20),transparent_68%)]" />

                            <div className="absolute left-5 top-5 z-10">
                                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                                    Active node
                                </p>

                                <p className="mt-1 font-mono text-sm font-semibold text-cyan-300">
                                    NODE_0{activeNode}
                                </p>
                            </div>

                            <div className="absolute right-5 top-5 z-10 text-right">
                                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                                    Visualization
                                </p>

                                <p className="mt-1 text-xs font-semibold text-slate-300">
                                    {
                                        visualizationModes.find(
                                            (mode) =>
                                                mode.id ===
                                                visualizationMode
                                        )?.description
                                    }
                                </p>
                            </div>

                            <div
                                className="absolute inset-0 transition-transform duration-100 ease-out"
                                style={{
                                    transform: `perspective(1200px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom})`,
                                }}
                            >
                                <AnimatedNetwork
                                    isSimulating={isSimulating}
                                    activeNode={activeNode}
                                    visualizationMode={visualizationMode}
                                />
                            </div>

                            <div
                                className="absolute bottom-[76px] left-0 right-0 z-10 flex flex-wrap items-center justify-center gap-2 px-3"
                                onPointerDown={(event) =>
                                    event.stopPropagation()
                                }
                            >
                                {networkNodes.map((node) => (
                                    <button
                                        key={node.id}
                                        type="button"
                                        onClick={() => {
                                            handleSelectNode(node.id);
                                        }}
                                        aria-pressed={
                                            activeNode === node.id
                                        }
                                        className={`rounded-xl border px-4 py-2.5 text-[10px] font-semibold transition sm:text-xs ${
                                            activeNode === node.id
                                                ? getNodeColor(node.color)
                                                : "border-white/[0.08] bg-[#080d17]/90 text-slate-400 hover:border-white/20 hover:text-white"
                                        }`}
                                    >
                                        {node.name}

                                        <span className="ml-2 opacity-50">
                                            {node.type}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            <div
                                className="absolute bottom-0 left-0 right-0 z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-[#080d17]/90 px-5 py-4 backdrop-blur-xl"
                                onPointerDown={(event) =>
                                    event.stopPropagation()
                                }
                            >
                                <div className="flex items-center gap-2">
                                    <span
                                        className={`h-1.5 w-1.5 rounded-full ${
                                            isSimulating
                                                ? "animate-pulse bg-emerald-400"
                                                : "bg-amber-400"
                                        }`}
                                    />

                                    <p className="text-[10px] text-slate-500">
                                        {isSimulating
                                            ? "Animation running"
                                            : "Animation paused"}
                                    </p>
                                </div>

                                <p className="hidden text-[10px] text-slate-500 sm:block">
                                    Drag to rotate · Use controls to zoom
                                </p>

                                <button
                                    type="button"
                                    onClick={handleResetCamera}
                                    className="text-[10px] font-semibold text-cyan-300 transition hover:text-cyan-200"
                                >
                                    Reset camera ↺
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06] sm:grid-cols-4 sm:divide-y-0">
                            <div className="p-4 sm:px-5">
                                <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                    Frame rate
                                </p>

                                <p className="mt-2 text-xl font-semibold text-emerald-300">
                                    {isSimulating ? fps : "—"}

                                    <span className="ml-1 text-[10px] font-normal text-slate-500">
                                        FPS
                                    </span>
                                </p>
                            </div>

                            <div className="p-4 sm:px-5">
                                <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                    GPU load
                                </p>

                                <p className="mt-2 text-xl font-semibold text-amber-300">
                                    {isSimulating
                                        ? `${gpuLoad}%`
                                        : "—"}
                                </p>
                            </div>

                            <div className="p-4 sm:px-5">
                                <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                    Node latency
                                </p>

                                <p className="mt-2 text-xl font-semibold text-cyan-300">
                                    {activeNodeData.latency}

                                    <span className="ml-1 text-[10px] font-normal text-slate-500">
                                        ms
                                    </span>
                                </p>
                            </div>

                            <div className="p-4 sm:px-5">
                                <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                    Camera zoom
                                </p>

                                <p className="mt-2 text-xl font-semibold text-violet-300">
                                    {Math.round(zoom * 100)}%
                                </p>
                            </div>
                        </div>
                    </div>

                    <aside className="flex min-w-0 flex-col gap-5">

                        <section className="rounded-2xl border border-white/[0.08] bg-[#0c1220] p-5">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                                        Network inspector
                                    </p>

                                    <h2 className="mt-1.5 text-base font-semibold text-white">
                                        Selected component
                                    </h2>
                                </div>

                                <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 font-mono text-xs text-slate-400">
                                    0{activeNode}
                                </span>
                            </div>

                            <div className="mb-5 rounded-xl border border-white/[0.06] bg-[#080d17] p-4">
                                <div className="mb-3 flex items-center justify-between gap-2">
                                    <span
                                        className={`rounded-lg border px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider ${getNodeColor(
                                            activeNodeData.color
                                        )}`}
                                    >
                                        {activeNodeData.type}
                                    </span>

                                    <StatusIndicator
                                        status={activeNodeData.status}
                                    />
                                </div>

                                <h3 className="text-lg font-semibold text-white">
                                    {activeNodeData.role}
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    Network node {activeNodeData.name}
                                </p>
                            </div>

                            <p className="mb-5 text-xs leading-6 text-slate-400">
                                {activeNodeData.description}
                            </p>

                            <div className="mb-5 grid grid-cols-2 gap-2">
                                <div className="rounded-xl border border-white/[0.06] bg-[#080d17] p-3">
                                    <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                        Latency
                                    </p>

                                    <p className="mt-2 text-xl font-semibold text-cyan-300">
                                        {activeNodeData.latency}

                                        <span className="ml-1 text-[10px] text-slate-500">
                                            ms
                                        </span>
                                    </p>
                                </div>

                                <div className="rounded-xl border border-white/[0.06] bg-[#080d17] p-3">
                                    <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                        Traffic
                                    </p>

                                    <p className="mt-2 text-sm font-semibold text-violet-300">
                                        {activeNodeData.traffic}
                                    </p>
                                </div>
                            </div>

                            <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                                Select network node
                            </p>

                            <div className="grid grid-cols-3 gap-2">
                                {networkNodes.map((node) => (
                                    <button
                                        type="button"
                                        key={node.id}
                                        onClick={() =>
                                            handleSelectNode(node.id)
                                        }
                                        aria-pressed={
                                            activeNode === node.id
                                        }
                                        className={`rounded-xl border px-2 py-3 text-xs font-semibold transition ${
                                            activeNode === node.id
                                                ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                                                : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:text-white"
                                        }`}
                                    >
                                        {node.name}
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="rounded-2xl border border-white/[0.08] bg-[#0c1220] p-5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400">
                                Runtime
                            </p>

                            <h2 className="mt-1.5 text-base font-semibold text-white">
                                Network controls
                            </h2>

                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                Manage the demonstration telemetry
                                simulation and network animation.
                            </p>

                            <button
                                type="button"
                                onClick={handleToggleSimulation}
                                className={`mt-5 flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition ${
                                    isSimulating
                                        ? "border-amber-400/20 bg-amber-400/[0.05] hover:bg-amber-400/[0.09]"
                                        : "border-emerald-400/20 bg-emerald-400/[0.05] hover:bg-emerald-400/[0.09]"
                                }`}
                            >
                                <span className="flex items-center gap-3">
                                    <span
                                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-base ${
                                            isSimulating
                                                ? "bg-amber-400/10 text-amber-300"
                                                : "bg-emerald-400/10 text-emerald-300"
                                        }`}
                                    >
                                        {isSimulating ? "Ⅱ" : "▶"}
                                    </span>

                                    <span>
                                        <span className="block text-xs font-semibold text-white">
                                            {isSimulating
                                                ? "Pause simulation"
                                                : "Resume simulation"}
                                        </span>

                                        <span className="mt-1 block text-[10px] text-slate-500">
                                            {isSimulating
                                                ? "Animation and metrics are updating"
                                                : "Animation and metrics are paused"}
                                        </span>
                                    </span>
                                </span>

                                <span
                                    className={`h-2 w-2 rounded-full ${
                                        isSimulating
                                            ? "bg-emerald-400"
                                            : "bg-amber-400"
                                    }`}
                                />
                            </button>
                        </section>

                        <section className="rounded-2xl border border-white/[0.08] bg-[#0c1220] p-5">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                                        Performance
                                    </p>

                                    <h2 className="mt-1.5 text-base font-semibold text-white">
                                        System monitor
                                    </h2>
                                </div>

                                <span className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.06] px-2.5 py-1.5 text-[9px] font-semibold text-emerald-300">
                                    DEMO
                                </span>
                            </div>

                            <div className="space-y-5">
                                <ProgressBar
                                    label="GPU utilization"
                                    value={isSimulating ? gpuLoad : 0}
                                    color="amber"
                                />

                                <ProgressBar
                                    label="Network activity"
                                    value={isSimulating ? networkLoad : 0}
                                    color="cyan"
                                />

                                <ProgressBar
                                    label="Rendering workload"
                                    value={isSimulating ? 64 : 0}
                                    color="violet"
                                />
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-4">
                                <div>
                                    <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                        Frame rate
                                    </p>

                                    <p className="mt-1 font-mono text-sm text-emerald-300">
                                        {isSimulating ? `${fps} FPS` : "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                        Packets
                                    </p>

                                    <p className="mt-1 font-mono text-sm text-cyan-300">
                                        {packets.toLocaleString("en-US")}
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="rounded-2xl border border-white/[0.08] bg-[#0c1220] p-5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                                Visualization
                            </p>

                            <h2 className="mt-1.5 text-base font-semibold text-white">
                                Display modes
                            </h2>

                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                Change the appearance of the network
                                preview.
                            </p>

                            <div className="mt-5 grid grid-cols-2 gap-2">
                                {visualizationModes.map((mode) => (
                                    <button
                                        type="button"
                                        key={mode.id}
                                        onClick={() =>
                                            handleModeChange(mode.id)
                                        }
                                        aria-pressed={
                                            visualizationMode === mode.id
                                        }
                                        className={`rounded-xl border p-3 text-left transition ${
                                            visualizationMode === mode.id
                                                ? "border-cyan-400/25 bg-cyan-400/[0.07]"
                                                : "border-white/[0.06] bg-white/[0.015] hover:border-white/[0.13] hover:bg-white/[0.04]"
                                        }`}
                                    >
                                        <span className="flex items-center justify-between gap-2">
                                            <span
                                                className={`text-xs font-semibold ${
                                                    visualizationMode ===
                                                    mode.id
                                                        ? "text-cyan-300"
                                                        : "text-slate-300"
                                                }`}
                                            >
                                                {mode.icon} {mode.label}
                                            </span>

                                            <span
                                                className={`h-1.5 w-1.5 rounded-full ${
                                                    visualizationMode ===
                                                    mode.id
                                                        ? "bg-cyan-300"
                                                        : "bg-slate-700"
                                                }`}
                                            />
                                        </span>

                                        <span className="mt-2 block text-[10px] text-slate-500">
                                            {mode.description}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            <p className="mt-4 text-[10px] leading-5 text-slate-500">
                                Display modes apply CSS-based effects to
                                the existing image preview. They do not
                                compile native OpenGL shaders.
                            </p>
                        </section>

                        <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c1220]">
                            <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-4">
                                <div>
                                    <h2 className="text-sm font-semibold text-white">
                                        Network terminal
                                    </h2>

                                    <p className="mt-1 text-[10px] text-slate-500">
                                        Recent system activity
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setLogs([]);
                                        addLog("Terminal cleared");
                                    }}
                                    className="rounded-lg border border-white/[0.08] px-3 py-2 text-[10px] font-medium text-slate-400 transition hover:border-white/20 hover:text-white"
                                >
                                    Clear
                                </button>
                            </div>

                            <div
                                className="h-48 space-y-3 overflow-y-auto bg-[#070b12] p-4 font-mono"
                                aria-label="Recent network events"
                                aria-live="polite"
                            >
                                {logs.length === 0 ? (
                                    <p className="text-xs text-slate-600">
                                        No events to display.
                                    </p>
                                ) : (
                                    logs.map((log, index) => (
                                        <div
                                            key={`${log}-${index}`}
                                            className="flex items-start gap-2 text-[10px] leading-5"
                                        >
                                            <span className="text-cyan-400">
                                                &gt;
                                            </span>

                                            <span className="break-words text-slate-400">
                                                {log}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3">
                                <span className="text-[9px] uppercase tracking-widest text-slate-500">
                                    Local event log
                                </span>

                                <span className="font-mono text-[9px] text-cyan-400">
                                    {logs.length} EVENTS
                                </span>
                            </div>
                        </section>
                    </aside>
                </section>

                <section id="nodes" className="mt-16 sm:mt-20">
                    <SectionHeading
                        eyebrow="Network architecture / 01—03"
                        title="Network components"
                        description="Explore the main components of the Brainwave information system and inspect their roles in the network architecture."
                        action={
                            <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-xs text-slate-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                3 components registered
                            </span>
                        }
                    />

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {networkNodes.map((node) => {
                            const isActive =
                                activeNode === node.id;

                            return (
                                <article
                                    key={node.id}
                                    className={`group overflow-hidden rounded-2xl border bg-[#0c1220] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20 ${
                                        isActive
                                            ? "border-cyan-400/30"
                                            : "border-white/[0.07] hover:border-white/[0.15]"
                                    }`}
                                >

                                    <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[#080d17]">
                                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(28,145,180,0.12),transparent_68%)]" />

                                        <div
                                            className={`absolute h-28 w-28 rounded-full border border-dashed transition duration-700 ${
                                                isActive
                                                    ? "animate-[spin_18s_linear_infinite] border-cyan-400/30"
                                                    : "border-white/[0.07]"
                                            }`}
                                        />

                                        <div
                                            className={`relative z-[1] flex h-20 w-20 items-center justify-center rounded-2xl border text-4xl transition duration-500 group-hover:scale-110 ${
                                                getNodeColor(node.color)
                                            }`}
                                        >
                                            {node.icon}
                                        </div>

                                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0c1220] to-transparent" />

                                        <span className="absolute right-4 top-4 rounded-lg border border-white/[0.08] bg-[#070b14]/80 px-2.5 py-1.5 font-mono text-[9px] text-slate-400">
                                            NODE_0{node.id}
                                        </span>
                                    </div>

                                    <div className="p-5 sm:p-6">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                                                    {node.type}
                                                </p>

                                                <h3 className="mt-2 text-lg font-semibold text-white">
                                                    {node.role}
                                                </h3>
                                            </div>

                                            <StatusIndicator
                                                status={node.status}
                                            />
                                        </div>

                                        <p className="mt-3 min-h-[72px] text-xs leading-6 text-slate-400">
                                            {node.description}
                                        </p>

                                        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4">
                                            <div>
                                                <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                                    Latency
                                                </p>

                                                <p className="mt-1 font-mono text-xs text-cyan-300">
                                                    {node.latency} ms
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-[9px] uppercase tracking-widest text-slate-500">
                                                    Data traffic
                                                </p>

                                                <p className="mt-1 font-mono text-xs text-violet-300">
                                                    {node.traffic}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                handleSelectNode(node.id);

                                                document
                                                    .getElementById("viewport")
                                                    ?.scrollIntoView({
                                                        behavior: "smooth",
                                                        block: "start",
                                                    });
                                            }}
                                            className={`mt-5 w-full rounded-xl border px-3 py-3 text-xs font-semibold transition ${
                                                isActive
                                                    ? "border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
                                                    : "border-white/[0.08] bg-white/[0.025] text-slate-300 hover:border-cyan-400/25 hover:text-cyan-300"
                                            }`}
                                        >
                                            {isActive
                                                ? "Currently selected ✓"
                                                : "Inspect component →"}
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className="mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c1220] sm:mt-16">
                    <div className="grid grid-cols-1 divide-y divide-white/[0.07] md:grid-cols-3 md:divide-x md:divide-y-0">

                        <div className="p-6 sm:p-7">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[0.07] text-xl text-cyan-300">
                                ◇
                            </div>

                            <h3 className="text-sm font-semibold text-white">
                                3D visualization
                            </h3>

                            <p className="mt-2 text-xs leading-6 text-slate-400">
                                Three-dimensional representation of
                                network components, their connections
                                and structural relationships.
                            </p>
                        </div>

                        <div className="p-6 sm:p-7">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07] text-xl text-emerald-300">
                                ⌁
                            </div>

                            <h3 className="text-sm font-semibold text-white">
                                Telemetry monitoring
                            </h3>

                            <p className="mt-2 text-xs leading-6 text-slate-400">
                                Monitoring of network activity,
                                component latency, data traffic and
                                runtime indicators.
                            </p>
                        </div>

                        <div className="p-6 sm:p-7">
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/[0.07] text-xl text-violet-300">
                                {"</>"}
                            </div>

                            <h3 className="text-sm font-semibold text-white">
                                System integration
                            </h3>

                            <p className="mt-2 text-xs leading-6 text-slate-400">
                                Integration of the React interface,
                                system components and the native
                                OpenGL visualization module.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                        <div>
                            <h2 className="text-sm font-semibold text-white">
                                Keyboard shortcuts
                            </h2>

                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                Use these shortcuts when focus is not
                                inside a text field.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 sm:gap-6">
                            {[
                                ["1", "Select Alpha"],
                                ["2", "Select Beta"],
                                ["3", "Select Gamma"],
                                ["Space", "Pause / resume"],
                                ["R", "Reset camera"],
                            ].map(([key, label]) => (
                                <div
                                    key={key}
                                    className="flex items-center gap-2"
                                >
                                    <kbd className="min-w-7 rounded-lg border border-white/10 bg-[#0a101d] px-2 py-1.5 text-center font-mono text-[10px] text-cyan-300">
                                        {key}
                                    </kbd>

                                    <span className="text-[10px] text-slate-400">
                                        {label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <footer className="mt-8 flex flex-col justify-between gap-3 border-t border-white/[0.07] py-6 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-xs font-semibold text-slate-300">
                            Brainwave 3D Network
                        </p>

                        <p className="mt-1 text-[10px] text-slate-600">
                            3D network visualization · Telemetry monitoring · Diploma project
                        </p>
                    </div>

                    <p className="max-w-xl text-[10px] leading-5 text-slate-500">
                        Network traffic, FPS, GPU load and latency
                        values are simulated demonstration data.
                        The animated image preview does not replace
                        the native OpenGL rendering module.
                    </p>
                </footer>
            </main>
        </div>
    );
}

export default OpenGL;