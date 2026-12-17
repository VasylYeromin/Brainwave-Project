
import React from "react";
import Section from "./Section";

const Footer = () => {

    const currentYear = new Date().getFullYear();

    const navigation = [
        {
            title: "Platform",
            accent: "bg-purple-400",
            links: [
                { label: "Dashboard", href: "#analytics" },
                { label: "System Status", href: "#system-status" },
                { label: "User Accounts", href: "#accounts" },
                { label: "Administration", href: "#admin-panel" }
            ]
        },
        {
            title: "Monitoring",
            accent: "bg-cyan-400",
            links: [
                { label: "User Telemetry", href: "#telemetry" },
                { label: "Activity Log", href: "#activity-log" },
                { label: "Notifications", href: "#notifications" },
                { label: "3D Visualization", href: "#opengl" }
            ]
        },
        {
            title: "Discover",
            accent: "bg-pink-400",
            links: [
                { label: "Documentation", href: "#documentation" },
                { label: "Collaboration", href: "#collaboration" },
                { label: "Latest Updates", href: "#updates" },
                { label: "IntegrationHub", href: "#pricing" }
            ]
        }
    ];

    const technologies = [
        "React",
        "JavaScript",
        "Node.js",
        "MongoDB",
        "C++",
        "OpenGL"
    ];

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <Section id="footer">

            <footer className="relative isolate overflow-hidden bg-[#070711] text-white border-t border-white/[0.08]">

                <div className="absolute inset-0 -z-10 pointer-events-none">

                    <div
                        className="absolute inset-0 opacity-[0.035]"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)",
                            backgroundSize: "50px 50px"
                        }}
                    />

                    <div className="absolute -top-64 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-purple-600/[0.12] blur-[150px]" />

                    <div className="absolute -bottom-48 -left-40 w-[400px] h-[400px] rounded-full bg-pink-500/[0.07] blur-[130px]" />

                    <div className="absolute -bottom-48 -right-40 w-[400px] h-[400px] rounded-full bg-cyan-500/[0.08] blur-[130px]" />

                </div>

                <div className="relative mx-auto max-w-screen-xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center border-b border-white/[0.08] pb-14">

                        <div>

                            <button
                                type="button"
                                onClick={scrollToTop}
                                className="group inline-flex items-center gap-4 text-left"
                            >

                                <span className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 via-violet-500 to-cyan-400 text-2xl font-black shadow-xl shadow-purple-500/20 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">

                                    B

                                </span>

                                <span className="text-3xl font-black tracking-tight">
                                    Brainwave
                                    <span className="text-purple-400">.</span>
                                </span>

                            </button>

                            <div className="mt-8">

                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-purple-400 mb-4">
                                    Interactive Information System
                                </p>

                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight">

                                    Intelligence meets

                                    <span className="block mt-2 bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                                        visualization.
                                    </span>

                                </h2>

                                <p className="mt-6 max-w-lg text-sm sm:text-base leading-7 text-gray-400">

                                    An interactive environment designed to
                                    connect system analytics, user telemetry,
                                    administration and real-time 3D visualization
                                    through modern technologies.

                                </p>

                            </div>

                            <div className="flex flex-wrap gap-2 mt-7">

                                {technologies.map((technology) => (

                                    <span
                                        key={technology}
                                        className="px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] text-xs font-medium text-gray-400 hover:text-purple-300 hover:border-purple-400/30 transition-all duration-300"
                                    >
                                        {technology}
                                    </span>

                                ))}

                            </div>

                        </div>

                        <div className="relative group rounded-3xl border border-purple-400/15 bg-gradient-to-br from-[#171225] via-[#101321] to-[#0b1720] p-6 sm:p-8 shadow-2xl shadow-purple-950/20 hover:border-purple-400/30 transition-all duration-300">

                            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-purple-500/[0.12] blur-[80px] pointer-events-none" />

                            <div className="relative">

                                <div className="flex items-center justify-between mb-8">

                                    <div>

                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                                            Platform overview
                                        </p>

                                        <h3 className="mt-2 text-xl sm:text-2xl font-black">
                                            Brainwave Ecosystem
                                        </h3>

                                    </div>

                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-400/20 text-purple-300 text-xl font-bold">
                                        B
                                    </div>

                                </div>

                                <div className="space-y-4">

                                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.035] border border-white/[0.06]">

                                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-purple-500/10 text-purple-300 text-xl">
                                            ◈
                                        </div>

                                        <div className="flex-1 min-w-0">

                                            <p className="text-sm font-bold text-white">
                                                System Analytics
                                            </p>

                                            <p className="text-xs text-gray-500 mt-1">
                                                Data and performance insights
                                            </p>

                                        </div>

                                        <span className="text-xs text-purple-300">
                                            01
                                        </span>

                                    </div>

                                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.035] border border-white/[0.06]">

                                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-300 text-xl">
                                            ⌘
                                        </div>

                                        <div className="flex-1 min-w-0">

                                            <p className="text-sm font-bold text-white">
                                                User Telemetry
                                            </p>

                                            <p className="text-xs text-gray-500 mt-1">
                                                Monitoring and activity data
                                            </p>

                                        </div>

                                        <span className="text-xs text-cyan-300">
                                            02
                                        </span>

                                    </div>

                                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.035] border border-white/[0.06]">

                                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-fuchsia-500/10 text-fuchsia-300 text-xl">
                                            ◉
                                        </div>

                                        <div className="flex-1 min-w-0">

                                            <p className="text-sm font-bold text-white">
                                                3D Visualization
                                            </p>

                                            <p className="text-xs text-gray-500 mt-1">
                                                Interactive graphical environment
                                            </p>

                                        </div>

                                        <span className="text-xs text-fuchsia-300">
                                            03
                                        </span>

                                    </div>

                                </div>

                                <div className="mt-7 pt-6 border-t border-white/[0.08]">

                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        A unified environment for managing,
                                        monitoring and visualizing information.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-12 py-14 border-b border-white/[0.08]">

                        {navigation.map((group) => (

                            <div key={group.title}>

                                <div className="flex items-center gap-3 mb-7">

                                    <span className={`w-1.5 h-1.5 rounded-full ${group.accent}`} />

                                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-200">
                                        {group.title}
                                    </h3>

                                </div>

                                <ul className="space-y-4">

                                    {group.links.map((link) => (

                                        <li key={link.label}>

                                            <a
                                                href={link.href}
                                                className="group/link inline-flex items-center gap-2 text-sm text-gray-500 hover:text-cyan-300 transition-colors duration-200"
                                            >

                                                <span>
                                                    {link.label}
                                                </span>

                                                <span className="opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200">
                                                    →
                                                </span>

                                            </a>

                                        </li>

                                    ))}

                                </ul>

                            </div>

                        ))}

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-8">

                        <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02]">

                            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-purple-500/10 text-purple-300 text-lg">
                                {"</>"}
                            </div>

                            <div>

                                <p className="text-sm font-bold text-gray-200">
                                    Modern Technologies
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    Web development and native visualization
                                </p>

                            </div>

                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02]">

                            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-300 text-lg">
                                ◈
                            </div>

                            <div>

                                <p className="text-sm font-bold text-gray-200">
                                    Integrated Environment
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    Analytics, telemetry and visualization
                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-5 border-t border-white/[0.08] pt-7">

                        <div className="text-center sm:text-left">

                            <p className="text-xs text-gray-500">
                                © {currentYear} Brainwave Project.
                                All rights reserved.
                            </p>

                            <p className="mt-2 text-[11px] text-gray-600">
                                Interactive Information System
                            </p>

                        </div>

                        <div className="flex items-center gap-2 text-xs text-gray-500">

                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />

                            Designed for intelligent information systems

                        </div>

                        <button
                            type="button"
                            onClick={scrollToTop}
                            aria-label="Back to top"
                            className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 hover:text-white hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300"
                        >

                            <span className="text-sm font-semibold">
                                Back to Top
                            </span>

                            <span className="text-lg">
                                ↑
                            </span>

                        </button>

                    </div>

                </div>

            </footer>

        </Section>
    );
};

export default Footer;
