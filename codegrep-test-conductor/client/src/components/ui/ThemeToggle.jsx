import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle = ({ className = '' }) => {
    const { isDark, toggleTheme } = useTheme();
    const label = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';

    return (
        <button
            type="button"
            onClick={toggleTheme}
            title={label}
            aria-label={label}
            className={`group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--color-primary)] hover:bg-[var(--color-accent)]/25 hover:border-[var(--color-accent)] active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] cursor-pointer shrink-0 ${className}`}
        >
            {isDark ? (
                <Sun className="h-[18px] w-[18px] text-[var(--primary)] transition-transform duration-300 group-hover:rotate-45" />
            ) : (
                <Moon className="h-[18px] w-[18px] text-[var(--primary)] transition-transform duration-300 group-hover:-rotate-12" />
            )}
        </button>
    );
};

export default ThemeToggle;

