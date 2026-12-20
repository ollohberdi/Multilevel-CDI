import React from 'react';
import {
  BookOpen,
  Home,
  Headphones,
  Mic,
  PenLine,
  BarChart2,
  Crown,
  ChevronRight,
  LogIn,
} from 'lucide-react';
import { ExamSectionId } from '../types/exam';
import { AuthUserProfile } from './UserProgressHub';
import { ThemeMode } from '../utils/theme';
import { ThemeToggleButton } from './ThemeToggleButton';

export type NavTabId = 'home' | ExamSectionId | 'history' | 'account';

interface SidebarNavProps {
  activeTab: NavTabId;
  user: AuthUserProfile | null;
  isSigningIn?: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectTab: (tab: NavTabId) => void;
  onSignInWithGoogle: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeTab,
  user,
  isSigningIn = false,
  theme,
  onToggleTheme,
  onSelectTab,
  onSignInWithGoogle,
}) => {
  const navItems: {
    id: NavTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'reading', label: 'Reading', icon: BookOpen },
    { id: 'listening', label: 'Listening', icon: Headphones },
    { id: 'speaking', label: 'Speaking', icon: Mic },
    { id: 'writing', label: 'Writing', icon: PenLine },
    { id: 'history', label: 'Results', icon: BarChart2 },
  ];

  const displayName = user?.displayName || 'My Account';
  const avatarInitial = (user?.displayName || 'M').charAt(0).toUpperCase();
  const isAccountActive = activeTab === 'account';

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex md:w-64 shrink-0 flex-col justify-between bg-white border-r border-slate-200/80 min-h-screen px-4 py-6 select-none">
        <div>
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-3 px-3 mb-7 text-left hover:opacity-90 transition-opacity cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#185ADB] text-white flex items-center justify-center shadow-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-[19px] font-bold tracking-tight text-slate-900">
              Multilevel Prep
            </span>
          </button>

          {/* Navigation Links */}
          <nav aria-label="Main Navigation" className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative w-full flex items-center gap-3.5 text-left px-4 py-3 rounded-xl text-[15px] transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#EBF2FF] text-[#185ADB] font-bold shadow-[inset_3px_0_0_0_#185ADB]'
                      : 'text-slate-700 font-medium hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? 'text-[#185ADB]' : 'text-slate-500'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Premium Card & User Account / Progress Trigger */}
        <div className="space-y-3 pt-6">
          <div className="bg-[#F5F8FF] border border-blue-100 rounded-2xl p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-500 flex items-center justify-center shrink-0">
                <Crown className="w-4 h-4 fill-amber-400 text-amber-500" />
              </div>
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-slate-900">
                  Upgrade to Premium
                </div>
                <p className="text-xs text-slate-500 leading-snug">
                  Get more practice and detailed analytics
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('reading')}
              className="w-full py-2.5 px-4 rounded-xl bg-[#185ADB] hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-sm cursor-pointer"
            >
              Go Premium
            </button>
          </div>

          <ThemeToggleButton
            theme={theme}
            onToggle={onToggleTheme}
            variant="sidebar"
          />

          {!user && (
            <button
              type="button"
              onClick={onSignInWithGoogle}
              disabled={isSigningIn}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-slate-800 text-xs font-bold transition-all shadow-2xs cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-3.5 h-3.5 text-[#185ADB]" />
              <span>{isSigningIn ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>
          )}

          {/* Account Button -> Opens User's Personal Progress */}
          <button
            type="button"
            onClick={() => onSelectTab('account')}
            aria-current={isAccountActive ? 'page' : undefined}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
              isAccountActive
                ? 'bg-[#EBF2FF] text-[#185ADB] shadow-[inset_3px_0_0_0_#185ADB]'
                : 'hover:bg-slate-100/80 text-slate-800'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-blue-200 shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-[#185ADB] text-white font-bold text-sm flex items-center justify-center shadow-sm shrink-0">
                  {avatarInitial}
                </div>
              )}
              <div className="text-left min-w-0">
                <div
                  className={`text-sm font-bold truncate ${
                    isAccountActive ? 'text-[#185ADB]' : 'text-slate-800'
                  }`}
                >
                  {displayName}
                </div>
                <div className="text-[11px] font-medium text-slate-500 truncate">
                  My Progress
                </div>
              </div>
            </div>
            <ChevronRight
              className={`w-4 h-4 shrink-0 ${
                isAccountActive ? 'text-[#185ADB]' : 'text-slate-400'
              }`}
            />
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-30 space-y-2.5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-lg bg-[#185ADB] text-white flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <span>Multilevel Prep</span>
          </button>

          <div className="flex items-center gap-2">
            <ThemeToggleButton
              theme={theme}
              onToggle={onToggleTheme}
              variant="icon"
            />
            <button
              type="button"
              onClick={() => onSelectTab('account')}
              aria-label="Open My Account & Progress"
              className={`flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs font-bold cursor-pointer ${
                isAccountActive
                  ? 'bg-[#EBF2FF] border-blue-300 text-[#185ADB]'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 rounded-full object-cover"
                />
              ) : (
                <div className="w-5 h-5 rounded-full bg-[#185ADB] text-white font-bold text-[10px] flex items-center justify-center">
                  {avatarInitial}
                </div>
              )}
              <span className="max-w-[100px] truncate">{displayName}</span>
            </button>
          </div>
        </div>
        <nav
          aria-label="Mobile Navigation"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EBF2FF] text-[#185ADB] font-bold'
                    : 'text-slate-700 font-semibold hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>
    </>
  );
};
