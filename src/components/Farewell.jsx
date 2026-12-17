
import React from "react";

const Farewell = () => {

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <section id="farewell" className="relative isolate min-h-[85vh] w-full overflow-hidden bg-[#090714] text-white flex items-center justify-center px-5 sm:px-8 py-24">

            <div className="absolute inset-0 -z-10 pointer-events-none">

                <div
                    className="absolute inset-0 opacity-[0.10]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(139,92,246,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.25) 1px, transparent 1px)",
                        backgroundSize: "55px 55px"
                    }}
                />

                <div className="absolute -top-52 -left-40 w-[550px] h-[550px] rounded-full bg-purple-700/20 blur-[150px]" />

                <div className="absolute -bottom-52 -right-40 w-[550px] h-[550px] rounded-full bg-cyan-500/15 blur-[150px]" />

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-purple-500/10 rounded-full" />

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-cyan-400/10" />

            </div>

            <div className="relative z-10 w-full max-w-5xl mx-auto text-center">

                <div className="flex justify-center mb-9">

                    <div className="relative group">

                        <div className="absolute inset-0 rounded-[28px] bg-gradient-to-r from-purple-600 to-cyan-400 blur-2xl opacity-40 group-hover:opacity-70 transition duration-500" />

                        <div className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-[28px] bg-gradient-to-br from-purple-600 via-violet-500 to-cyan-400 shadow-2xl shadow-purple-500/30 border border-white/20">

                            <span className="text-5xl sm:text-6xl font-black text-white tracking-tighter">
                                B
                            </span>

                        </div>

                    </div>

                </div>

                <div className="inline-flex items-center gap-3 px-5 py-2.5 mb-8 rounded-full border border-purple-400/20 bg-purple-500/10">

                    <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />

                    <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-purple-300">
                        Brainwave Project
                    </span>

                </div>

                <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-8">

                    Technology creates

                    <span className="block mt-3 bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                        new possibilities.
                    </span>

                </h2>

                <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl leading-relaxed text-gray-400 mb-14">

                    Brainwave brings together interactive interfaces,
                    system analytics, user telemetry and 3D visualization
                    in one technological environment.

                    Every feature is another step toward smarter
                    information systems.

                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 max-w-4xl mx-auto mb-16">

                    <div className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-md p-5 sm:p-6 hover:bg-purple-500/[0.08] hover:border-purple-400/30 transition-all duration-300">

                        <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center bg-purple-500/10 text-purple-400 text-2xl font-bold group-hover:scale-110 transition-transform">
                            ◈
                        </div>

                        <h3 className="text-sm sm:text-base font-bold text-white mb-2">
                            Analytics
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-500">
                            System insights
                        </p>

                    </div>

                    <div className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-md p-5 sm:p-6 hover:bg-purple-500/[0.08] hover:border-purple-400/30 transition-all duration-300">

                        <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center bg-cyan-500/10 text-cyan-400 text-2xl font-bold group-hover:scale-110 transition-transform">
                            ⌘
                        </div>

                        <h3 className="text-sm sm:text-base font-bold text-white mb-2">
                            Telemetry
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-500">
                            Data monitoring
                        </p>

                    </div>

                    <div className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-md p-5 sm:p-6 hover:bg-purple-500/[0.08] hover:border-purple-400/30 transition-all duration-300">

                        <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center bg-fuchsia-500/10 text-fuchsia-400 text-2xl font-bold group-hover:scale-110 transition-transform">
                            ◉
                        </div>

                        <h3 className="text-sm sm:text-base font-bold text-white mb-2">
                            3D Visualization
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-500">
                            Interactive graphics
                        </p>

                    </div>

                    <div className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-md p-5 sm:p-6 hover:bg-purple-500/[0.08] hover:border-purple-400/30 transition-all duration-300">

                        <div className="w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center bg-indigo-500/10 text-indigo-400 text-2xl font-bold group-hover:scale-110 transition-transform">
                            {"</>"}
                        </div>

                        <h3 className="text-sm sm:text-base font-bold text-white mb-2">
                            Technology
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-500">
                            Modern development
                        </p>

                    </div>

                </div>

                <div className="flex items-center justify-center gap-4 mb-12">

                    <div className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-purple-500/50" />

                    <div className="text-pink-400 text-2xl">
                        ♥
                    </div>

                    <div className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-cyan-400/50" />

                </div>

                <h3 className="text-2xl sm:text-3xl font-bold mb-5">
                    Thank You for Exploring Brainwave
                </h3>

                <p className="max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-gray-400 mb-10">

                    Thank you for taking the time to explore this project.
                    We hope this experience has demonstrated how technology,
                    creativity and engineering can work together.

                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold shadow-xl shadow-purple-600/20 hover:shadow-purple-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
                    >
                        Explore Brainwave

                        <span className="text-xl group-hover:translate-x-1 transition-transform">
                            →
                        </span>

                    </button>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 font-semibold hover:bg-white/10 hover:text-white active:scale-95 transition-all duration-300"
                    >
                        ↑

                        Back to Top

                    </button>

                </div>

                <div className="mt-20">

                    <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent mb-7" />

                    <p className="text-xs sm:text-sm tracking-[0.25em] uppercase text-gray-500">
                        BRAINWAVE
                        <span className="text-purple-400 mx-2">/</span>
                        Interactive Information System
                    </p>

                    <p className="mt-3 text-xs text-gray-600">
                        Built with passion, creativity and technology.
                    </p>

                </div>

            </div>

        </section>
    );
};

export default Farewell;
