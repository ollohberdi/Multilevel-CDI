import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { ThemeMode } from '../utils/theme';

interface ThemeToggleButtonProps {
  theme: ThemeMode;
  onToggle: () => void;
  variant?: 'sidebar' | 'compact' | 'headerDark' | 'icon';
  className?: string;
}

export const ThemeToggleButton: React.FC<ThemeToggleButtonProps> = ({
  theme,
  onToggle,
  variant = 'compact',
  className = '',
}) => {
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  if (variant === 'sidebar') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={label}
        aria-pressed={isDark}
        data-theme-toggle="true"
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 dark:border-slate-700/90 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-100 transition-colors cursor-pointer ${className}`}
      >
        <span className="flex items-center gap-2.5 text-xs font-bold">
          {isDark ? (
            <Sun className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <Moon className="w-4 h-4 text-[#185ADB] shrink-0" />
          )}
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </span>
        <span
          aria-hidden="true"
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
            isDark
              ? 'bg-[#2563EB] border-blue-400'
              : 'bg-slate-300 border-slate-300'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform ${
              isDark ? 'translate-x-4' : 'translate-x-0.5'
            }`}
          />
        </span>
      </button>
    );
  }

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={label}
        aria-pressed={isDark}
        title={label}
        data-theme-toggle="true"
        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-amber-300 transition-colors cursor-pointer shrink-0 ${className}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-amber-400" />
        ) : (
          <Moon className="w-4 h-4 text-[#185ADB]" />
        )}
      </button>
    );
  }

  if (variant === 'headerDark') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={label}
        aria-pressed={isDark}
        title={label}
        data-theme-toggle="true"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 transition-colors cursor-pointer shrink-0 ${className}`}
      >
        {isDark ? (
          <>
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Light</span>
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5 text-blue-300" />
            <span className="hidden sm:inline">Dark</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      data-theme-toggle="true"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 text-xs font-bold transition-colors cursor-pointer shrink-0 ${className}`}
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-[#185ADB]" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
};
