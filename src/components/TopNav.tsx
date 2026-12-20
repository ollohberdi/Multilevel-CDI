import React from 'react';
import {
  BookOpen,
  Mic,
  Headphones,
  PenTool,
  Award,
  Play,
} from 'lucide-react';
import { ExamSectionId } from '../types/exam';
import { INITIAL_STUDENT_RESULTS } from '../data/studentResults';
import { ThemeMode } from '../utils/theme';
import { ThemeToggleButton } from './ThemeToggleButton';

interface TopNavProps {
  activeTab: ExamSectionId | 'history';
  onSelectTab: (tab: ExamSectionId | 'history') => void;
  onStartFullTest: () => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  onStartFullTest,
  theme,
  onToggleTheme,
}) => {
  const navItems: {
    id: ExamSectionId | 'history';
    label: string;
    badge?: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'reading',
      label: 'Reading CDI',
      icon: <BookOpen className="w-3.5 h-3.5" />,
    },
    {
      id: 'speaking',
      label: 'Speaking Lab',
      icon: <Mic className="w-3.5 h-3.5" />,
    },
    {
      id: 'listening',
      label: 'Listening Guide',
      icon: <Headphones className="w-3.5 h-3.5" />,
    },
    {
      id: 'writing',
      label: 'Writing Guide',
      icon: <PenTool className="w-3.5 h-3.5" />,
    },
    {
      id: 'history',
      label: 'Results',
      badge: String(INITIAL_STUDENT_RESULTS.length),
      icon: <Award className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <header className="flex items-center justify-between gap-4 md:gap-6 px-4 sm:px-8 py-3.5 bg-white/95 backdrop-blur-xs border-b border-slate-200/90 sticky top-0 z-30">
      {/* Zone 1: Brand Wordmark & Educational Tagline */}
      <button
        type="button"
        onClick={() => onSelectTab('reading')}
        className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 rounded-lg"
      >
        <span className="w-8 h-8 rounded-lg bg-blue-700 text-white font-mono-tabular font-extrabold text-xs flex items-center justify-center shrink-0">
          CEFR
        </span>
        <div>
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-950 block leading-none">
            MultilevelCDI
          </span>
          <span className="text-[11px] font-medium text-slate-500 hidden md:block mt-0.5">
            National B1 · B2 · C1 Exam Platform
          </span>
        </div>
      </button>

      {/* Zone 2: Section Navigation Links */}
      <nav
        aria-label="Exam Sections"
        className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-semibold text-slate-600 overflow-x-auto no-scrollbar"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-blue-50 text-blue-700 font-bold'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge && (
                <span
                  className={`text-[11px] font-mono-tabular px-1.5 py-0.2 rounded-md ${
                    isActive
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-200/80 text-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Quick Exam Launch Action */}
      <div className="hidden lg:flex items-center gap-2 shrink-0">
        {theme && onToggleTheme && (
          <ThemeToggleButton
            theme={theme}
            onToggle={onToggleTheme}
            variant="compact"
          />
        )}
        <button
          type="button"
          onClick={onStartFullTest}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-slate-900 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>Start Full Reading Test</span>
        </button>
      </div>
    </header>
  );
};
