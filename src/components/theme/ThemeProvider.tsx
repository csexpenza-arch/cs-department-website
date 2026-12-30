
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useSyncExternalStore,
    type ReactNode,
} from "react";

type Theme = "light" | "dark";

type ThemeContextType = {
    theme: Theme;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_EVENT = "cs-theme-change";
const STORAGE_KEY = "cs-website-theme";

function getThemeSnapshot(): Theme {
    if (typeof document === "undefined") return "dark";

    return document.documentElement.dataset.theme === "light"
        ? "light"
        : "dark";
}

function getServerSnapshot(): Theme {
    return "dark";
}

function subscribe(callback: () => void) {
    window.addEventListener(THEME_EVENT, callback);
    window.addEventListener("storage", callback);

    return () => {
        window.removeEventListener(THEME_EVENT, callback);
        window.removeEventListener("storage", callback);
    };
}

function applyTheme(theme: Theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEY, theme);
    window.dispatchEvent(new Event(THEME_EVENT));
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const theme = useSyncExternalStore(
        subscribe,
        getThemeSnapshot,
        getServerSnapshot
    );

    useEffect(() => {
        const savedTheme = localStorage.getItem(STORAGE_KEY);

        if (savedTheme === "light" || savedTheme === "dark") {
            document.documentElement.dataset.theme = savedTheme;
            window.dispatchEvent(new Event(THEME_EVENT));
        }
    }, []);

    const toggleTheme = () => {
        applyTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;
}
