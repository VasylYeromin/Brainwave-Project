
import React from "react";

import {
    FaArrowRight,
    FaArrowUp,
    FaBrain,
    FaChartLine,
    FaCheckCircle,
    FaCode,
    FaCube,
    FaDatabase,
    FaHeart,
    FaLayerGroup,
    FaNetworkWired,
    FaShieldAlt,
    FaDesktop,
    FaLightbulb,
    FaRocket,
} from "react-icons/fa";

const projectAreas = [
    {
        number: "01",
        title: "Analytics",
        subtitle: "System insights",
        description:
            "Visual representation of application data and analytical information.",
        icon: <FaChartLine />,
        color: "text-purple-300",
        background: "bg-purple-500/10",
        border: "group-hover:border-purple-400/30",
    },
    {
        number: "02",
        title: "Telemetry",
        subtitle: "Data monitoring",
        description:
            "Monitoring of telemetry samples, signal changes and system activity.",
        icon: <FaNetworkWired />,
        color: "text-cyan-300",
        background: "bg-cyan-500/10",
        border: "group-hover:border-cyan-400/30",
    },
    {
        number: "03",
        title: "3D Visualization",
        subtitle: "Interactive graphics",
        description:
            "Three-dimensional visualization of data and interactive graphical elements.",
        icon: <FaCube />,
        color: "text-pink-300",
        background: "bg-pink-500/10",
        border: "group-hover:border-pink-400/30",
    },
    {
        number: "04",
        title: "Technology",
        subtitle: "Software engineering",
        description:
            "Modern web technologies and desktop development approaches.",
        icon: <FaCode />,
        color: "text-indigo-300",
        background: "bg-indigo-500/10",
        border: "group-hover:border-indigo-400/30",
    },
];

const technologies = [
    {
        name: "React",
        description: "Interactive web interface",
        icon: <FaCode />,
        color: "text-cyan-300",
    },
    {
        name: "MongoDB",
        description: "Data storage",
        icon: <FaDatabase />,
        color: "text-emerald-300",
    },
    {
        name: "OpenGL",
        description: "3D graphics",
        icon: <FaCube />,
        color: "text-purple-300",
    },
    {
        name: "MFC / C++",
        description: "Desktop application",
        icon: <FaDesktop />,
        color: "text-pink-300",
    },
];

const projectPrinciples = [
    {
        icon: <FaLayerGroup />,
        title: "Modular architecture",
        description:
            "Application functionality is organized into separate components and modules.",
    },
    {
        icon: <FaChartLine />,
        title: "Data visualization",
        description:
            "Information is presented through structured interfaces and graphical elements.",
    },
    {
        icon: <FaShieldAlt />,
        title: "Reliable development",
        description:
            "Attention to maintainability, clear structure and responsible data handling.",
    },
];

const Farewell = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <section id="farewell" className="relative isolate flex min-h-[90vh] w-full items-center overflow-hidden bg-[#080711] px-5 py-24 text-white sm:px-8 lg:py-32">

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.035)_1px,transparent_1px)] bg-[size:58px_58px]" />

                <div className="absolute -left-64 -top-48 h-[600px] w-[600px] rounded-full bg-purple-700/[0.12] blur-[150px]" />

                <div className="absolute -bottom-64 -right-48 h-[600px] w-[600px] rounded-full bg-cyan-500/[0.09] blur-[150px]" />

                <div className="absolute left-1/2 top-[25%] h-[650px] w-[650px] -translate-x-1/2 rounded-full border border-purple-400/[0.045]" />

                <div className="absolute left-1/2 top-[25%] h-[470px] w-[470px] -translate-x-1/2 rounded-full border border-cyan-400/[0.045]" />

                <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#080711] to-transparent" />
            </div>

            <div className="relative mx-auto w-full max-w-7xl">

                <header className="mx-auto max-w-5xl text-center">

                    <div className="mb-9 flex justify-center">
                        <div className="group relative">
                            <div className="absolute -inset-3 rounded-[30px] bg-gradient-to-r from-purple-600/30 to-cyan-400/30 opacity-70 blur-xl transition duration-500 group-hover:opacity-100" />

                            <div className="relative flex h-20 w-20 items-center justify-center rounded-[25px] border border-white/15 bg-gradient-to-br from-purple-600 via-violet-600 to-cyan-500 shadow-xl shadow-purple-950/30 sm:h-24 sm:w-24">
                                <span className="text-5xl font-black tracking-tighter text-white sm:text-6xl">
                                    B
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-purple-400/20 bg-purple-500/[0.08] px-5 py-2.5">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute h-full w-full animate-ping rounded-full bg-cyan-400 opacity-40" />
                            <span className="relative h-2 w-2 rounded-full bg-cyan-400" />
                        </span>

                        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-purple-200 sm:text-xs">
                            Brainwave · Project overview
                        </span>
                    </div>

                    <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 sm:text-xs">
                        Interactive information system
                    </p>

                    <h2 className="text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
                        Technology creates

                        <span className="mt-3 block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                            new possibilities.
                        </span>
                    </h2>

                    <p className="mx-auto mt-8 max-w-3xl text-sm leading-8 text-slate-400 sm:text-base lg:text-lg">
                        Brainwave brings together interactive web
                        technologies, system analytics, user telemetry
                        and 3D visualization in a unified technological
                        environment.

                        <span className="mt-2 block text-slate-500">
                            A project focused on the development of
                            modern and extensible information systems.
                        </span>
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <button type="button" onClick={scrollToTop} className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-purple-950/30 transition duration-300 hover:-translate-y-1 hover:from-purple-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-purple-300 sm:w-auto">
                            Explore Brainwave

                            <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                        </button>

                        <a href="#platform-overview" className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-7 py-4 text-sm font-semibold text-slate-300 transition hover:border-purple-400/30 hover:bg-purple-500/[0.07] hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-300 sm:w-auto">
                            Project overview

                            <FaArrowRight className="text-xs" />
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                        <span className="flex items-center gap-2">
                            <FaCheckCircle className="text-emerald-400" />
                            Web application
                        </span>

                        <span className="flex items-center gap-2">
                            <FaCheckCircle className="text-emerald-400" />
                            Telemetry
                        </span>

                        <span className="flex items-center gap-2">
                            <FaCheckCircle className="text-emerald-400" />
                            3D visualization
                        </span>
                    </div>
                </header>

                <div id="platform-overview" className="mt-28 scroll-mt-28">
                    <div className="mb-10 text-center">
                        <div className="mb-4 flex items-center justify-center gap-3">
                            <span className="h-px w-7 bg-purple-400/60" />

                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-purple-300">
                                Project scope
                            </p>

                            <span className="h-px w-7 bg-purple-400/60" />
                        </div>

                        <h3 className="text-2xl font-black text-white sm:text-4xl">
                            The core of Brainwave
                        </h3>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                            Four important directions that define the
                            technological scope of the project.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {projectAreas.map((area) => (
                            <article key={area.number} className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0b19] p-6 transition duration-300 hover:-translate-y-1 ${area.border}`}>
                                <div className="mb-7 flex items-center justify-between">
                                    <span className="text-[10px] font-bold tracking-[0.2em] text-slate-600">
                                        AREA / {area.number}
                                    </span>

                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${area.background} ${area.color} text-xl transition duration-300 group-hover:scale-110`}>
                                        {area.icon}
                                    </div>
                                </div>

                                <h4 className="text-lg font-bold text-white">
                                    {area.title}
                                </h4>

                                <p className={`mt-2 text-xs font-semibold ${area.color}`}>
                                    {area.subtitle}
                                </p>

                                <p className="mt-4 text-xs leading-6 text-slate-500">
                                    {area.description}
                                </p>

                                <div className="mt-6 h-px w-full bg-white/[0.06]">
                                    <div
                                        className={`h-px w-10 ${area.color.replace(
                                            "text-",
                                            "bg-"
                                        )}`}
                                    />
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-28">
                    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <div className="mb-4 flex items-center gap-3">
                                <span className="h-px w-7 bg-cyan-400/70" />

                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">
                                    Technology foundation
                                </p>
                            </div>

                            <h3 className="text-2xl font-black text-white sm:text-4xl">
                                Built with modern technologies.
                            </h3>
                        </div>

                        <p className="max-w-md text-sm leading-7 text-slate-500">
                            A combination of web development, data
                            management and desktop graphics technologies.
                        </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {technologies.map((technology, index) => (
                            <article key={technology.name} className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0d0b19] p-5 transition duration-300 hover:border-white/20 hover:bg-white/[0.035]">
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.035] text-lg ${technology.color} transition group-hover:scale-105`}>
                                    {technology.icon}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-sm font-bold text-white">
                                            {technology.name}
                                        </h4>

                                        <span className="text-[9px] text-slate-600">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {technology.description}
                                    </p>
                                </div>

                                <FaArrowRight className="shrink-0 text-[10px] text-slate-600 transition group-hover:translate-x-1 group-hover:text-purple-300" />
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-28">
                    <div className="mb-10 text-center">
                        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-purple-300">
                            Development principles
                        </p>

                        <h3 className="text-2xl font-black text-white sm:text-4xl">
                            More than an interface.
                        </h3>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                            The project combines software engineering
                            principles with an emphasis on usability,
                            visualization and extensibility.
                        </p>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-3">
                        {projectPrinciples.map((principle, index) => (
                            <article key={principle.title} className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.035] to-transparent p-6 sm:p-7">
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/15 bg-purple-500/10 text-lg text-purple-300">
                                        {principle.icon}
                                    </div>

                                    <span className="text-[10px] font-bold tracking-[0.2em] text-slate-600">
                                        PRINCIPLE / 0{index + 1}
                                    </span>
                                </div>

                                <h4 className="text-lg font-bold text-white">
                                    {principle.title}
                                </h4>

                                <p className="mt-3 text-sm leading-7 text-slate-400">
                                    {principle.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-28">
                    <div className="relative overflow-hidden rounded-[28px] border border-purple-400/20 bg-gradient-to-br from-[#17102a] via-[#100d1e] to-[#09141b] px-6 py-16 text-center sm:px-12 sm:py-20">

                        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-40 h-80 w-80 rounded-full bg-purple-500/15 blur-[100px]" />

                        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />

                        <div className="relative mx-auto max-w-3xl">

                            <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-400/20 bg-pink-500/10 text-xl text-pink-300">
                                <FaHeart />
                            </div>

                            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-purple-300">
                                End of presentation
                            </p>

                            <h3 className="text-3xl font-black leading-tight text-white sm:text-5xl">
                                Thank you for

                                <span className="mt-2 block bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                                    exploring Brainwave.
                                </span>
                            </h3>

                            <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
                                Thank you for taking the time to explore
                                this project. Brainwave demonstrates an
                                approach to combining modern software
                                technologies, information processing
                                and interactive visualization within
                                one development environment.
                            </p>

                            <div className="mx-auto my-9 flex max-w-xs items-center justify-center gap-4">
                                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-purple-400/50" />

                                <FaHeart className="text-sm text-pink-400" />

                                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-400/50" />
                            </div>

                            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                                <button type="button" onClick={scrollToTop} className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-purple-950/30 transition duration-300 hover:-translate-y-1 hover:from-purple-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-purple-300 sm:w-auto">
                                    Return to beginning

                                    <FaArrowUp className="text-xs transition-transform group-hover:-translate-y-1" />
                                </button>

                                <a href="#platform-overview" className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-slate-300 transition hover:border-purple-400/30 hover:bg-white/[0.08] hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-300 sm:w-auto">
                                    Project overview

                                    <FaArrowRight className="text-xs" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <footer className="mt-12 border-t border-white/[0.07] pt-8">
                    <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">

                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300">
                                <FaBrain />
                            </div>

                            <div>
                                <p className="text-sm font-black tracking-wide text-white">
                                    BRAINWAVE
                                </p>

                                <p className="mt-1 text-[10px] text-slate-500">
                                    Interactive Information System
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-500">
                            <a href="#platform-overview" className="transition hover:text-purple-300">
                                Overview
                            </a>

                            <button type="button" onClick={scrollToTop} className="transition hover:text-purple-300">
                                Back to top
                            </button>
                        </div>

                        <p className="text-[10px] text-slate-600">
                            Built with creativity and technology.
                        </p>
                    </div>

                    <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-white/[0.05] py-5 text-[10px] text-slate-600 sm:flex-row">
                        <span>
                            Brainwave · Software Engineering Project
                        </span>

                        <span>
                            © 2026 · All rights reserved
                        </span>
                    </div>
                </footer>
            </div>
        </section>
    );
};

export default Farewell;