import React from 'react';
import { ExamSectionId } from '../types/exam';

interface TopNavProps {
  activeTab: ExamSectionId | 'history';
  onSelectTab: (tab: ExamSectionId | 'history') => void;
  onStartFullTest: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  onStartFullTest,
}) => {
  const navItems: { id: ExamSectionId | 'history'; label: string }[] = [
    { id: 'reading', label: 'Reading' },
    { id: 'listening', label: 'Listening' },
    { id: 'writing', label: 'Writing' },
    { id: 'speaking', label: 'Speaking' },
    { id: 'history', label: 'Results' },
  ];

  return (
    <header className="flex items-center justify-between gap-4 md:gap-8 px-4 sm:px-8 py-4 bg-white/95 backdrop-blur-xs border-b border-slate-200/80 sticky top-0 z-30">
      {/* Zone 1: Single text element wordmark */}
      <button
        type="button"
        onClick={() => onSelectTab('reading')}
        className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        MultilevelCDI
      </button>

      {/* Zone 2: 5 concise single-line text navigation links */}
      <nav
        aria-label="Exam Sections"
        className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                isActive
                  ? 'text-blue-700 border-blue-700 font-semibold'
                  : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: 1 primary action */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onStartFullTest}
          className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Start Full Reading Test
        </button>
      </div>
    </header>
  );
};
