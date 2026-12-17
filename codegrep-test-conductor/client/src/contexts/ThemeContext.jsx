import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext(undefined);

const STORAGE_KEY = 'higen_theme';

function getInitialTheme() {
    if (typeof window === 'undefined') return 'light';
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved;
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
    } catch {
        // Fallback to light if storage is unavailable
    }
    return 'light';
}

function applyThemeToDOM(theme) {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    if (theme === 'dark') {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }
    root.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
        meta.setAttribute('content', theme === 'dark' ? '#0F0E1A' : '#6D3FE0');
    }
}

export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(getInitialTheme);

    useEffect(() => {
        applyThemeToDOM(theme);
    }, [theme]);

    // Sync with system theme changes when user hasn't explicitly saved a preference
    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return;
        const mql = window.matchMedia('(prefers-color-scheme: dark)');
        const handleSystemChange = (e) => {
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                if (!saved) {
                    setThemeState(e.matches ? 'dark' : 'light');
                }
            } catch {
                // Ignore storage errors
            }
        };
        mql.addEventListener('change', handleSystemChange);
        return () => mql.removeEventListener('change', handleSystemChange);
    }, []);

    // Sync across tabs if user toggles theme in another tab
    useEffect(() => {
        const handleStorage = (e) => {
            if (e.key === STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
                setThemeState(e.newValue);
            }
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const setTheme = useCallback((nextTheme) => {
        const normalized = nextTheme === 'dark' ? 'dark' : 'light';
        try {
            localStorage.setItem(STORAGE_KEY, normalized);
        } catch {
            // Ignore storage errors
        }
        setThemeState(normalized);
    }, []);

    const toggleTheme = useCallback(() => {
        setThemeState((prev) => {
            const next = prev === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch {
                // Ignore storage errors
            }
            return next;
        });
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, isDark: theme === 'dark', setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        return {
            theme: 'light',
            isDark: false,
            setTheme: () => { },
            toggleTheme: () => { },
        };
    }
    return ctx;
};

