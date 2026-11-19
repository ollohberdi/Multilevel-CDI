import React from 'react';
import { ExamSectionId } from '../types/exam';

export type NavTabId = 'home' | ExamSectionId | 'history';

interface SidebarNavProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const navItems: { id: NavTabId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'reading', label: 'Reading' },
    { id: 'listening', label: 'Listening' },
    { id: 'speaking', label: 'Speaking' },
    { id: 'writing', label: 'Writing' },
    { id: 'history', label: 'Results' },
  ];

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex md:w-60 lg:w-64 shrink-0 flex-col bg-white border-r border-slate-200/90 min-h-screen px-4 py-7 select-none">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="px-4 mb-6 text-left text-xl font-bold tracking-tight text-[#185ADB] hover:opacity-90 transition-opacity cursor-pointer"
        >
          Multilevel Prep
        </button>

        <nav aria-label="Main Navigation" className="flex flex-col gap-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-4 py-3 rounded-xl text-[15px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EBF2FF] text-[#185ADB] font-bold'
                    : 'text-slate-800 font-semibold hover:bg-slate-100/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-30 space-y-2.5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="text-lg font-bold tracking-tight text-[#185ADB] cursor-pointer"
          >
            Multilevel Prep
          </button>
        </div>
        <nav
          aria-label="Mobile Navigation"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-lg text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EBF2FF] text-[#185ADB] font-bold'
                    : 'text-slate-700 font-semibold hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>
    </>
  );
};
