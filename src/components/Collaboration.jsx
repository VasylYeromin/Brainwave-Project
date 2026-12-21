
import React, { useState } from "react";
import Section from "./Section";

import {
    FaRobot,
    FaBrain,
    FaBolt,
    FaCode,
    FaMagic,
    FaCheckCircle,
    FaArrowRight,
    FaShieldAlt,
    FaLightbulb,
    FaLayerGroup,
    FaNetworkWired,
    FaChevronDown,
    FaCheck,
    FaPuzzlePiece,
    FaCubes,
    FaRegLightbulb,
    FaSitemap,
} from "react-icons/fa";

import service from "../assets/services/service-1.png";
import service2 from "../assets/services/service-2.png";
import service3 from "../assets/services/service-3.png";

const aiModels = [
    {
        id: "chatgpt",
        name: "ChatGPT",
        provider: "OpenAI",
        icon: <FaRobot />,
        category: "General-purpose AI",
        description:
            "A conversational AI assistant designed to support writing, programming, research, reasoning and everyday problem-solving.",
        bestFor:
            "Developing ideas, explaining complex topics, writing content and exploring programming solutions.",
        capabilities: [
            "Writing",
            "Coding",
            "Reasoning",
            "Analysis",
        ],
        gradient: "from-pink-500 to-rose-600",
        soft: "bg-pink-500/10",
        border: "border-pink-400/30",
        text: "text-pink-300",
        accent: "bg-pink-400",
    },
    {
        id: "gemini",
        name: "Gemini",
        provider: "Google",
        icon: <FaBrain />,
        category: "Multimodal AI",
        description:
            "An AI assistant developed to work with different types of information and support research, reasoning and content analysis.",
        bestFor:
            "Exploring information, working with supported media formats and analyzing complex topics.",
        capabilities: [
            "Research",
            "Vision",
            "Reasoning",
            "Analysis",
        ],
        gradient: "from-cyan-500 to-blue-600",
        soft: "bg-cyan-500/10",
        border: "border-cyan-400/30",
        text: "text-cyan-300",
        accent: "bg-cyan-400",
    },
    {
        id: "copilot",
        name: "Copilot",
        provider: "Microsoft",
        icon: <FaCode />,
        category: "Developer AI",
        description:
            "An AI assistant that supports software development through code suggestions, explanations and programming workflow assistance.",
        bestFor:
            "Understanding code, investigating errors and improving everyday development workflows.",
        capabilities: [
            "Programming",
            "Debugging",
            "Refactoring",
            "Productivity",
        ],
        gradient: "from-emerald-500 to-green-600",
        soft: "bg-emerald-500/10",
        border: "border-emerald-400/30",
        text: "text-emerald-300",
        accent: "bg-emerald-400",
    },
];

const overviewItems = [
    {
        value: "03",
        label: "AI assistants",
        description: "Presented AI platforms",
        icon: <FaRobot />,
        color: "text-pink-300",
        soft: "bg-pink-500/10",
    },
    {
        value: "04",
        label: "Platform concepts",
        description: "Development directions",
        icon: <FaLayerGroup />,
        color: "text-cyan-300",
        soft: "bg-cyan-500/10",
    },
    {
        value: "06",
        label: "Core capabilities",
        description: "Areas of application",
        icon: <FaBolt />,
        color: "text-amber-300",
        soft: "bg-amber-500/10",
    },
    {
        value: "01",
        label: "Unified workspace",
        description: "One platform experience",
        icon: <FaNetworkWired />,
        color: "text-purple-300",
        soft: "bg-purple-500/10",
    },
];

const versions = [
    {
        id: "next",
        number: "01",
        image: service,
        title: "Next Generation",
        subtitle: "Modern platform",
        badge: "CURRENT CONCEPT",
        status: "Designed for expansion",
        description:
            "A modern direction for the Brainwave platform, focused on a consistent interface, reusable components and flexible integration of additional services.",
        highlights: [
            "Reusable interface components",
            "Modular application structure",
            "Flexible service integration",
        ],
        gradient: "from-pink-500 to-purple-500",
        color: "text-pink-300",
    },
    {
        id: "previous",
        number: "02",
        image: service2,
        title: "Previous Generation",
        subtitle: "Legacy direction",
        badge: "LEGACY CONCEPT",
        status: "Focused on compatibility",
        description:
            "A conceptual representation of earlier platform approaches, where maintaining existing interface patterns and compatibility is an important consideration.",
        highlights: [
            "Earlier interface patterns",
            "Compatibility considerations",
            "Migration planning",
        ],
        gradient: "from-cyan-500 to-blue-500",
        color: "text-cyan-300",
    },
    {
        id: "future",
        number: "03",
        image: service3,
        title: "Future Generation",
        subtitle: "Further development",
        badge: "FUTURE CONCEPT",
        status: "Exploring new possibilities",
        description:
            "An exploratory direction for the future development of Brainwave, including new interaction patterns, additional services and interface improvements.",
        highlights: [
            "New interaction scenarios",
            "Additional platform services",
            "Interface improvements",
        ],
        gradient: "from-purple-500 to-indigo-500",
        color: "text-purple-300",
    },
    {
        id: "limited",
        number: "04",
        image: service,
        title: "Specialized Generation",
        subtitle: "Focused experience",
        badge: "SPECIAL CONCEPT",
        status: "Designed around specific tasks",
        description:
            "A concept for a more focused workspace with a smaller set of tools and components organized around a particular workflow or project requirement.",
        highlights: [
            "Task-oriented interface",
            "Configurable components",
            "Focused functionality",
        ],
        gradient: "from-amber-400 to-orange-500",
        color: "text-amber-300",
    },
];

const features = [
    {
        id: "workflow",
        number: "01",
        icon: <FaBolt />,
        title: "Efficient workflows",
        description:
            "Organize recurring activities and reduce the amount of repetitive work.",
        details: [
            "Prepare drafts and structured outlines.",
            "Organize information into manageable sections.",
            "Reuse approaches for recurring tasks.",
        ],
        color: "text-amber-300",
        soft: "bg-amber-400/10",
        category: "Productivity",
    },
    {
        id: "analysis",
        number: "02",
        icon: <FaBrain />,
        title: "Analytical assistance",
        description:
            "Explore complex topics and organize information into understandable results.",
        details: [
            "Divide complex problems into smaller steps.",
            "Compare alternative approaches.",
            "Review conclusions and supporting information.",
        ],
        color: "text-cyan-300",
        soft: "bg-cyan-400/10",
        category: "Research",
    },
    {
        id: "creative",
        number: "03",
        icon: <FaMagic />,
        title: "Creative exploration",
        description:
            "Develop initial ideas into concepts, plans and structured content.",
        details: [
            "Explore alternative ideas.",
            "Create project outlines and concepts.",
            "Adapt content to different requirements.",
        ],
        color: "text-pink-300",
        soft: "bg-pink-400/10",
        category: "Creativity",
    },
    {
        id: "development",
        number: "04",
        icon: <FaCode />,
        title: "Programming support",
        description:
            "Use AI assistance to understand code and investigate development issues.",
        details: [
            "Explain unfamiliar code and APIs.",
            "Investigate errors and possible solutions.",
            "Review code suggestions before implementation.",
        ],
        color: "text-emerald-300",
        soft: "bg-emerald-400/10",
        category: "Development",
    },
    {
        id: "architecture",
        number: "05",
        icon: <FaPuzzlePiece />,
        title: "Modular architecture",
        description:
            "Structure application components to support future development and maintenance.",
        details: [
            "Separate application logic from presentation.",
            "Create reusable interface components.",
            "Organize external service integrations.",
        ],
        color: "text-purple-300",
        soft: "bg-purple-400/10",
        category: "Architecture",
    },
    {
        id: "security",
        number: "06",
        icon: <FaShieldAlt />,
        title: "Responsible AI use",
        description:
            "Promote careful handling of information and verification of generated results.",
        details: [
            "Verify important generated information.",
            "Avoid sharing confidential data with unapproved services.",
            "Protect API credentials on the server side.",
        ],
        color: "text-blue-300",
        soft: "bg-blue-400/10",
        category: "Security",
    },
];

const SectionHeading = ({eyebrow, title, description, number}) => (
    <div className="mb-10 sm:mb-14">
        <div className="mb-4 flex flex-wrap items-center gap-3">
            {number && (
                <span className="rounded-md border border-purple-400/20 bg-purple-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-purple-300">
                    {number}
                </span>
            )}

            <span className="h-px w-7 bg-purple-400/70" />

            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-purple-300">
                {eyebrow}
            </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <h2 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {title}
                <span className="text-purple-400">.</span>
            </h2>

            <p className="max-w-xl text-sm leading-7 text-slate-400 lg:justify-self-end">
                {description}
            </p>
        </div>
    </div>
);

const SmallLabel = ({ children }) => (
    <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
        {children}
    </span>
);

const CapabilityTag = ({ children, active = false }) => (
    <span
        className={`rounded-lg border px-3 py-2 text-[10px] font-semibold transition ${
            active ? "border-purple-400/30 bg-purple-500/10 text-purple-200" : "border-white/[0.08] bg-white/[0.025] text-slate-400"
        }`}
    >
        {children}
    </span>
);

const Collaboration = () => {
    const [selectedModelId, setSelectedModelId] = useState("chatgpt");
    const [expandedFeature, setExpandedFeature] = useState(null);
    const [expandedVersion, setExpandedVersion] = useState(null);

    const selectedModel =
        aiModels.find((model) => model.id === selectedModelId) ||
        aiModels[0];

    const handleModelSelect = (id) => {
        setSelectedModelId(id);
    };

    const toggleFeature = (id) => {
        setExpandedFeature((current) =>
            current === id ? null : id
        );
    };

    const toggleVersion = (id) => {
        setExpandedVersion((current) =>
            current === id ? null : id
        );
    };

    return (
        <Section id="collaboration" className="relative min-h-screen overflow-hidden bg-[#070611] px-4 py-24 text-white sm:px-6 lg:py-28">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-52 top-20 h-[480px] w-[480px] rounded-full bg-purple-600/[0.10] blur-[150px]" />

                <div className="absolute -right-52 top-[1000px] h-[480px] w-[480px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />

                <div className="absolute -left-48 top-[2200px] h-[450px] w-[450px] rounded-full bg-pink-600/[0.06] blur-[150px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
            </div>

            <div className="relative mx-auto max-w-7xl">

                <header className="mb-24 grid items-center gap-14 lg:mb-32 lg:grid-cols-[1.05fr_0.95fr]">

                    <div>
                        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-purple-400/20 bg-purple-500/[0.07] px-4 py-2.5">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute h-full w-full animate-ping rounded-full bg-purple-400 opacity-40" />
                                <span className="relative h-2 w-2 rounded-full bg-purple-400" />
                            </span>

                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-purple-200">
                                Brainwave / Collaboration Hub
                            </span>
                        </div>

                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                            Artificial intelligence ecosystem
                        </p>

                        <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl">
                            Intelligence
                            <span className="mt-2 block bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                                without limits.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                            Discover AI assistants, explore their
                            capabilities and find new ways to approach
                            everyday tasks, creative projects and
                            software development.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <a href="#ai-models" className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-purple-900/20 transition duration-300 hover:-translate-y-1 hover:from-purple-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-purple-300">
                                Explore AI assistants

                                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                            </a>

                            <a href="#platform-features" className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-6 py-4 text-sm font-bold text-slate-200 transition hover:border-purple-400/40 hover:bg-purple-500/[0.08] focus:outline-none focus:ring-2 focus:ring-purple-300">
                                Discover capabilities
                            </a>
                        </div>

                        <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-xs text-slate-500">
                            <span className="flex items-center gap-2">
                                <FaCheckCircle className="text-emerald-400" />
                                Multiple AI platforms
                            </span>

                            <span className="flex items-center gap-2">
                                <FaCheckCircle className="text-emerald-400" />
                                Modular workspace concept
                            </span>
                        </div>

                        <div className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/[0.08] pt-7">
                            <div>
                                <p className="text-2xl font-black text-white">
                                    03
                                </p>
                                <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">
                                    Platforms
                                </p>
                            </div>

                            <div className="border-l border-white/[0.08] pl-5">
                                <p className="text-2xl font-black text-white">
                                    06
                                </p>
                                <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">
                                    Capabilities
                                </p>
                            </div>

                            <div className="border-l border-white/[0.08] pl-5">
                                <p className="text-2xl font-black text-white">
                                    01
                                </p>
                                <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">
                                    Workspace
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-lg">
                        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0a18] shadow-2xl shadow-purple-950/20">

                            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5 sm:px-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-lg text-purple-300">
                                        <FaBrain />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-white">
                                            AI Explorer
                                        </p>
                                        <p className="mt-1 text-[11px] text-slate-500">
                                            Assistant comparison interface
                                        </p>
                                    </div>
                                </div>

                                <SmallLabel>Interactive</SmallLabel>
                            </div>

                            <div className="p-5 sm:p-6">
                                <div className="mb-5 flex items-center justify-between">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                                        Select an assistant
                                    </p>

                                    <span className="text-[10px] text-slate-600">
                                        03 available
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    {aiModels.map((model) => {
                                        const active = model.id === selectedModelId;

                                        return (
                                            <button
                                                key={model.id}
                                                type="button"
                                                onClick={() =>
                                                    handleModelSelect(model.id)
                                                }
                                                aria-pressed={active}
                                                className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400/50 ${
                                                    active ? `${model.border} ${model.soft}` : "border-white/[0.07] bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.04]"
                                                }`}
                                            >
                                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${model.gradient} text-lg text-white shadow-lg transition group-hover:scale-105`}>
                                                    {model.icon}
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-bold text-white">
                                                            {model.name}
                                                        </span>

                                                        {active && (
                                                            <span className={`rounded-full border ${model.border} bg-black/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${model.text}`}>
                                                                Selected
                                                            </span>
                                                        )}
                                                    </div>

                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {model.category}
                                                    </p>
                                                </div>

                                                <FaArrowRight
                                                    className={`shrink-0 text-xs transition group-hover:translate-x-1 ${
                                                        active ? model.text : "text-slate-600"
                                                    }`}
                                                />
                                            </button>
                                        );
                                    })}
                                </div>

                                <div aria-live="polite" className="mt-5 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-transparent p-5">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                                            Selected assistant
                                        </span>

                                        <span className={`text-xs font-bold ${selectedModel.text}`}>
                                            {selectedModel.provider}
                                        </span>
                                    </div>

                                    <h3 className="mt-3 text-xl font-black text-white">
                                        {selectedModel.name}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        {selectedModel.bestFor}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {selectedModel.capabilities.map(
                                            (capability) => (
                                                <CapabilityTag
                                                    key={capability}
                                                    active
                                                >
                                                    {capability}
                                                </CapabilityTag>
                                            )
                                        )}
                                    </div>
                                </div>

                                <p className="mt-4 text-[10px] leading-5 text-slate-600">
                                    This interactive section presents general
                                    information about AI platforms. It does not
                                    establish a connection to external AI
                                    services.
                                </p>
                            </div>
                        </div>
                    </div>
                </header>

                <section className="mb-28" aria-labelledby="overview-heading">
                    <SectionHeading
                        number="01"
                        eyebrow="Platform overview"
                        title="One workspace. Multiple possibilities."
                        description="A concise overview of the AI platforms, development concepts and capabilities presented in Brainwave."
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {overviewItems.map((item, index) => (
                            <article
                                key={item.label}
                                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0b19] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-400/30"
                            >
                                <div className="mb-6 flex items-start justify-between">
                                    <span className="text-[10px] font-bold tracking-[0.18em] text-slate-600">
                                        OVERVIEW / 0{index + 1}
                                    </span>

                                    <div
                                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.soft} ${item.color} text-lg transition group-hover:scale-110`}
                                    >
                                        {item.icon}
                                    </div>
                                </div>

                                <p className="text-4xl font-black tracking-tight text-white">
                                    {item.value}
                                </p>

                                <h3 className="mt-3 text-sm font-bold text-slate-200">
                                    {item.label}
                                </h3>

                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                    {item.description}
                                </p>

                                <div className="mt-6 h-px w-full bg-white/[0.06]">
                                    <div
                                        className={`h-px w-1/3 ${item.color.replace(
                                            "text-",
                                            "bg-"
                                        )}`}
                                    />
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="ai-models" aria-labelledby="models-heading" className="mb-28 scroll-mt-28">
                    <SectionHeading
                        number="02"
                        eyebrow="AI platforms"
                        title="Choose your AI assistant."
                        description="Explore different AI platforms and compare their general areas of application and key capabilities."
                    />

                    <div className="grid gap-5 lg:grid-cols-3">
                        {aiModels.map((model) => {
                            const active =
                                model.id === selectedModelId;

                            return (
                                <button
                                    key={model.id}
                                    type="button"
                                    onClick={() =>
                                        handleModelSelect(model.id)
                                    }
                                    aria-pressed={active}
                                    className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 text-left transition duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-purple-400/50 sm:p-7 ${
                                        active ? `${model.border} bg-[#100d1d]` : "border-white/[0.08] bg-[#0d0b19] hover:border-white/20"
                                    }`}
                                >
                                    <div
                                        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${model.gradient} transition-opacity ${
                                            active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                        }`}
                                    />

                                    <div className="flex items-start justify-between gap-4">
                                        <div
                                            className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${model.gradient} text-xl text-white shadow-lg transition group-hover:scale-105`}
                                        >
                                            {model.icon}
                                        </div>

                                        <span
                                            className={`rounded-full border px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider ${
                                                active ? `${model.border} ${model.text} bg-black/20` : "border-white/10 text-slate-500"
                                            }`}
                                        >
                                            {active ? "Selected" : "Explore"}
                                        </span>
                                    </div>

                                    <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                                        {model.provider}
                                    </p>

                                    <h3 className="mt-2 text-2xl font-black text-white">
                                        {model.name}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-400">
                                        {model.description}
                                    </p>

                                    <div className="mt-7">
                                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                                            Main capabilities
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {model.capabilities.map(
                                                (capability) => (
                                                    <CapabilityTag
                                                        key={capability}
                                                        active={active}
                                                    >
                                                        {capability}
                                                    </CapabilityTag>
                                                )
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5 mt-7">
                                        <span className="text-xs font-semibold text-slate-500">
                                            {model.category}
                                        </span>

                                        <span className={`flex items-center gap-2 text-xs font-bold ${model.text}`}>
                                            View details
                                            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div aria-live="polite" className="mt-7 overflow-hidden rounded-3xl border border-purple-400/20 bg-[#0d0b19]">
                        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
                            <div className="flex items-start gap-4">
                                <div
                                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedModel.gradient} text-xl text-white`}
                                >
                                    {selectedModel.icon}
                                </div>

                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                                        Assistant overview
                                    </p>

                                    <h3 className="mt-2 text-2xl font-black text-white">
                                        {selectedModel.name}
                                    </h3>

                                    <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
                                        {selectedModel.bestFor}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/[0.08] bg-black/25 p-5 lg:min-w-56">
                                <p className="text-xs text-slate-500">
                                    Platform category
                                </p>

                                <p
                                    className={`mt-2 font-bold ${selectedModel.text}`}
                                >
                                    {selectedModel.category}
                                </p>

                                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                                    <FaLayerGroup />
                                    {selectedModel.capabilities.length}{" "}
                                    capabilities
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="ai-versions" aria-labelledby="versions-heading" className="mb-28 scroll-mt-28">

                    <SectionHeading
                        number="03"
                        eyebrow="Platform development"
                        title="Explore the generations."
                        description="Different conceptual directions illustrating how the Brainwave platform can evolve and adapt to changing requirements."
                    />

                    <div className="grid gap-6 md:grid-cols-2">
                        {versions.map((version) => {
                            const expanded =
                                expandedVersion === version.id;

                            return (
                                <article key={version.id} className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0d0b19] transition duration-300 hover:-translate-y-1 hover:border-purple-400/30">
                                    <div className="relative h-56 overflow-hidden sm:h-64">
                                        <img
                                            src={version.image}
                                            alt={`${version.title} concept`}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-[#080611] via-[#080611]/35 to-transparent" />

                                        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                                            <span className="rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 text-[9px] font-black tracking-[0.15em] text-white backdrop-blur-md">
                                                {version.badge}
                                            </span>

                                            <span className="rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 text-[9px] font-bold text-slate-300 backdrop-blur-md">
                                                CONCEPT {version.number}
                                            </span>
                                        </div>

                                        <div className="absolute bottom-5 left-5 right-5">
                                            <p className={`text-xs font-bold ${version.color}`}>
                                                {version.subtitle}
                                            </p>

                                            <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                                                {version.title}
                                            </h3>

                                            <div
                                                className={`mt-3 h-0.5 w-16 rounded-full bg-gradient-to-r ${version.gradient}`}
                                            />
                                        </div>
                                    </div>

                                    <div className="p-6 sm:p-7">
                                        <p className="text-sm leading-7 text-slate-400">
                                            {version.description}
                                        </p>

                                        <div className="mt-5 flex items-center gap-3">
                                            <span
                                                className={`h-2 w-2 rounded-full bg-gradient-to-r ${version.gradient}`}
                                            />

                                            <span className="text-xs font-medium text-slate-400">
                                                {version.status}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleVersion(version.id)
                                            }
                                            aria-expanded={expanded}
                                            className="mt-6 flex w-full items-center justify-between border-t border-white/[0.07] pt-5 text-left text-sm font-bold text-slate-300 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-400/40"
                                        >
                                            {expanded ? "Hide details" : "Explore concept"}

                                            <FaChevronDown
                                                className={`text-xs transition-transform duration-300 ${
                                                    expanded ? "rotate-180 text-purple-300" : "text-slate-500"
                                                }`}
                                            />
                                        </button>

                                        {expanded && (
                                            <div className="mt-5 space-y-4 rounded-xl border border-white/[0.06] bg-black/20 p-4">
                                                {version.highlights.map(
                                                    (highlight) => (
                                                        <div
                                                            key={highlight}
                                                            className="flex items-start gap-3 text-sm text-slate-400"
                                                        >
                                                            <FaCheck
                                                                className={`mt-1 shrink-0 ${version.color}`}
                                                            />

                                                            <span>
                                                                {highlight}
                                                            </span>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                        <FaLightbulb className="mt-0.5 shrink-0 text-amber-300" />

                        <p className="text-xs leading-6 text-slate-500">
                            The generation labels represent conceptual
                            development directions within the project and do
                            not indicate official software releases.
                        </p>
                    </div>
                </section>

                <section id="platform-features" aria-labelledby="features-heading" className="scroll-mt-28">

                    <SectionHeading
                        number="04"
                        eyebrow="Core capabilities"
                        title="Designed for better workflows."
                        description="Explore the main areas where AI assistance and modular application design can support everyday activities."
                    />

                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {features.map((feature) => {
                            const expanded =
                                expandedFeature === feature.id;

                            return (
                                <article
                                    key={feature.id}
                                    className={`group relative overflow-hidden rounded-2xl border bg-[#0d0b19] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 ${
                                        expanded ? "border-white/20" : "border-white/[0.08]"
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] ${feature.soft} ${feature.color} text-lg transition group-hover:scale-105`}
                                        >
                                            {feature.icon}
                                        </div>

                                        <span className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                                            {feature.category}
                                        </span>
                                    </div>

                                    <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-600">
                                        Capability {feature.number}
                                    </p>

                                    <h3 className="mt-2 text-lg font-bold text-white">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-slate-400">
                                        {feature.description}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            toggleFeature(feature.id)
                                        }
                                        aria-expanded={expanded}
                                        className={`mt-6 flex w-full items-center justify-between border-t border-white/[0.07] pt-5 text-left text-xs font-bold ${feature.color} transition hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-400/40`}
                                    >
                                        {expanded ? "Show less" : "Explore applications"}

                                        <FaChevronDown
                                            className={`text-[10px] transition-transform duration-300 ${
                                                expanded ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    {expanded && (
                                        <div className="mt-5 space-y-4 rounded-xl border border-white/[0.06] bg-black/25 p-4">
                                            {feature.details.map((detail) => (
                                                <div
                                                    key={detail}
                                                    className="flex items-start gap-3 text-xs leading-6 text-slate-400"
                                                >
                                                    <FaCheck
                                                        className={`mt-1 shrink-0 ${feature.color}`}
                                                    />

                                                    <span>{detail}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className="mt-28">
                    <div className="mb-10">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="h-px w-7 bg-cyan-400/70" />

                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">
                                Integration approach
                            </p>
                        </div>

                        <h2 className="max-w-3xl text-3xl font-black leading-tight text-white sm:text-4xl">
                            A modular foundation for
                            <span className="text-cyan-300">
                                {" "}collaboration.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
                            Brainwave is organized around a modular
                            application concept. Individual interface
                            components and service integrations can be
                            developed and maintained as separate parts
                            of the platform.
                        </p>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-3">
                        <article className="rounded-2xl border border-white/[0.08] bg-[#0d0b19] p-6">
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-lg text-purple-300">
                                <FaCubes />
                            </div>

                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                Layer 01
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-white">
                                User interface
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-400">
                                React-based interface components provide
                                navigation, interactive controls and
                                consistent presentation of information.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-white/[0.08] bg-[#0d0b19] p-6">
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-lg text-cyan-300">
                                <FaSitemap />
                            </div>

                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                Layer 02
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-white">
                                Application services
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-400">
                                Server-side application logic provides
                                a place for data processing, application
                                operations and integration management.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-white/[0.08] bg-[#0d0b19] p-6">
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/10 text-lg text-pink-300">
                                <FaNetworkWired />
                            </div>

                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                Layer 03
                            </p>

                            <h3 className="mt-2 text-lg font-bold text-white">
                                External services
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-400">
                                External platforms can be integrated
                                through appropriate interfaces and
                                controlled service connections.
                            </p>
                        </article>
                    </div>

                    <div className="mt-5 rounded-2xl border border-cyan-400/15 bg-cyan-500/[0.035] p-5 sm:p-6">
                        <div className="flex items-start gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300">
                                <FaRegLightbulb />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-white">
                                    Architecture note
                                </h3>

                                <p className="mt-2 text-xs leading-6 text-slate-400">
                                    This diagrammatic overview describes
                                    the intended modular organization of
                                    the application. The AI assistant
                                    cards above are informational and
                                    do not represent active API
                                    integrations.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mt-28">
                    <div className="group relative overflow-hidden rounded-3xl border border-purple-400/20 bg-gradient-to-br from-[#190d2b] via-[#0d0b19] to-[#08131b] p-7 transition duration-500 hover:border-purple-300/35 sm:p-10 lg:p-12">

                        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-purple-500/15 blur-[110px]" />

                        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-500/[0.08] blur-[100px]" />

                        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                            <div className="max-w-2xl">
                                <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-purple-300">
                                    <FaLightbulb className="text-base" />
                                    Discover new possibilities
                                </div>

                                <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">
                                    Think further.
                                    <span className="mt-2 block bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                                        Create something better.
                                    </span>
                                </h2>

                                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                                    Explore different AI platforms,
                                    discover useful capabilities and
                                    develop a workflow that supports
                                    your goals.
                                </p>
                            </div>

                            <a
                                href="#ai-models"
                                className="group/button inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 text-sm font-black text-white transition duration-300 hover:-translate-y-1 hover:from-purple-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
                            >
                                Explore AI assistants

                                <FaArrowRight className="text-xs transition-transform group-hover/button:translate-x-1" />
                            </a>
                        </div>
                    </div>
                </section>

                <footer className="mt-14 border-t border-white/[0.07] pt-8">
                    <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                                <FaBrain />
                            </div>

                            <div>
                                <p className="text-sm font-black tracking-wide text-white">
                                    Brainwave
                                </p>

                                <p className="mt-1 text-[10px] text-slate-500">
                                    AI collaboration workspace
                                </p>
                            </div>
                        </div>

                        <nav aria-label="Collaboration page navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500">
                            <a href="#ai-models" className="transition hover:text-purple-300">
                                AI assistants
                            </a>

                            <a href="#ai-versions" className="transition hover:text-purple-300">
                                Generations
                            </a>

                            <a href="#platform-features" className="transition hover:text-purple-300">
                                Capabilities
                            </a>
                        </nav>

                        <p className="text-[10px] text-slate-600">
                            Brainwave · Collaboration
                        </p>
                    </div>
                </footer>
            </div>
        </Section>
    );
};

export default Collaboration;