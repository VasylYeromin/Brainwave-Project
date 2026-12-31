import { useEffect, useState } from "react";
import { FiCheck, FiMonitor, FiMoon, FiSun } from "react-icons/fi";

const STORAGE_KEY = "brainwave-theme";

const THEME_CONFIG = {
    dark: {
        label: "Dark mode",
        next: "light",
        icon: FiMoon,
        button: "border-violet-400/20 bg-[#171426] hover:border-violet-400/50",
        iconBox: "bg-violet-500/15 text-violet-300",
        eyebrow: "text-slate-500",
        text: "text-white",
        track: "bg-violet-600",
        thumb: "translate-x-0",
        check: "text-violet-600",
        tooltip: "border-white/10 bg-[#171426] text-slate-300",
    },
    light: {
        label: "Light mode",
        next: "dark",
        icon: FiSun,
        button: "border-amber-400/30 bg-amber-50 hover:border-amber-400/60",
        iconBox: "bg-amber-400/20 text-amber-600",
        eyebrow: "text-amber-700",
        text: "text-slate-900",
        track: "bg-amber-400",
        thumb: "translate-x-5",
        check: "text-amber-600",
        tooltip: "border-slate-200 bg-white text-slate-700",
    },
};

const getInitialTheme = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored === "light" || stored === "dark" ? stored : "dark";
    } catch {
        return "dark";
    }
};

const DarkMode = () => {
    const [theme, setTheme] = useState(getInitialTheme);
    const [showLabel, setShowLabel] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        document.body.setAttribute("data-theme", theme);
        document.documentElement.style.colorScheme = theme;

        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch {

        }
    }, [theme]);

    const config = THEME_CONFIG[theme];
    const ThemeIcon = config.icon;

    const toggleTheme = () => {
        setTheme((current) => THEME_CONFIG[current].next);
    };

    return (
        <div className="relative inline-flex items-center" onMouseEnter={() => setShowLabel(true)} onMouseLeave={() => setShowLabel(false)}>
            <button type="button" onClick={toggleTheme} aria-label={`Switch to ${config.next} theme`} aria-pressed={theme === "light"} className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border px-3 py-2.5 transition-all duration-300 ${config.button}`}>

                <span className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 ${config.iconBox}`}>
                    <ThemeIcon size={17} />
                </span>

                <span className="min-w-[75px] text-left">
                    <span className={`block text-[9px] font-bold uppercase tracking-widest ${config.eyebrow}`}>
                        Appearance
                    </span>
                    <span className={`mt-0.5 block text-xs font-semibold ${config.text}`}>
                        {config.label}
                    </span>
                </span>

                <span className={`relative ml-1 flex h-6 w-11 items-center rounded-full p-1 transition-colors duration-300 ${config.track}`}>
                    <span className={`flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${config.thumb}`}>
                        <FiCheck size={9} className={config.check} />
                    </span>
                </span>

            </button>

            {showLabel && (
                <div role="tooltip" className={`absolute right-0 top-full z-50 mt-2 flex items-center whitespace-nowrap rounded-lg border px-3 py-2 text-[10px] shadow-xl ${config.tooltip}`}>
                    <FiMonitor className="mr-2 shrink-0" />
                    Switch to {config.next} appearance
                </div>
            )}
        </div>
    );
};

export default DarkMode;