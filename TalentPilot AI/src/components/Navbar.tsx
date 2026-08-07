import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  Bell,
  UserCheck,
  ShieldAlert,
  ChevronDown,
  LogOut,
  User as UserIcon,
  Briefcase,
  Layers,
  HelpCircle,
  Menu,
  X,
} from 'lucide-react';
import { User, JobDescription } from '../types';

interface NavbarProps {
  currentUser: User | null;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onToggleRole: () => void;
  onLogout: () => void;
  onOpenLanding?: () => void;
  jobDescriptions: JobDescription[];
  selectedJobId: string;
  onSelectJob: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  unreadNotificationsCount: number;
  onOpenNotifications: () => void;
  onToggleSidebarMobile?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onOpenAuth,
  onOpenProfile,
  onToggleRole,
  onLogout,
  onOpenLanding,
  jobDescriptions,
  selectedJobId,
  onSelectJob,
  searchQuery,
  onSearchChange,
  unreadNotificationsCount,
  onOpenNotifications,
  onToggleSidebarMobile,
}) => {
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/90 px-4 md:px-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
      {/* Left section: Logo & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebarMobile}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 md:hidden"
          title="Toggle Navigation Menu"
          id="mobile-menu-toggle-btn"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-blue-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                HireSense<span className="text-blue-600 dark:text-blue-400">.AI</span>
              </span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                Enterprise
              </span>
            </div>
          </div>
        </div>

        {/* Global Active Job Selector */}
        <div className="hidden lg:flex items-center ml-6 pl-6 border-l border-slate-200 dark:border-slate-800">
          <Briefcase className="h-4 w-4 text-slate-400 mr-2" />
          <span className="text-xs font-medium text-slate-500 mr-2">Target Role:</span>
          <select
            value={selectedJobId}
            onChange={(e) => onSelectJob(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 py-1.5 px-3 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            id="global-target-job-select"
          >
            <option value="all">All Active Job Roles ({jobDescriptions.length})</option>
            {jobDescriptions.map((j) => (
              <option key={j.id} value={j.id}>
                {j.title} ({j.department})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="hidden md:flex flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search candidates, skills, roles or email..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-900"
            id="global-candidate-search-input"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {onOpenLanding && (
          <button
            onClick={onOpenLanding}
            className="hidden lg:flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300"
            title="View Public Showcase Landing Page"
          >
            <Layers className="h-3.5 w-3.5 text-blue-500" />
            <span>Showcase Landing</span>
          </button>
        )}
        {/* Quick Role Toggle Switcher (Recruiter vs Admin) */}
        {currentUser && (
          <button
            onClick={onToggleRole}
            className={`hidden sm:flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition-all ${
              currentUser.role === 'admin'
                ? 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800'
                : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800'
            }`}
            title="Click to quickly switch role context"
            id="role-context-toggle-btn"
          >
            {currentUser.role === 'admin' ? (
              <>
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Admin View</span>
              </>
            ) : (
              <>
                <UserCheck className="h-3.5 w-3.5" />
                <span>Recruiter View</span>
              </>
            )}
            <span className="ml-1 text-[10px] opacity-60 underline">Switch</span>
          </button>
        )}

        {/* Notifications Icon */}
        <button
          onClick={onOpenNotifications}
          className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          title="System Activity & Alerts"
          id="notifications-bell-btn"
        >
          <Bell className="h-5 w-5" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
              {unreadNotificationsCount}
            </span>
          )}
        </button>

        {/* User Account / Login */}
        {currentUser ? (
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 p-1 pr-2.5 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800 transition-colors"
              id="user-profile-menu-btn"
            >
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'}
                alt={currentUser.name}
                className="h-7 w-7 rounded-lg object-cover ring-1 ring-blue-500/30"
              />
              <div className="hidden md:block text-left">
                <div className="text-xs font-bold leading-tight text-slate-900 dark:text-white">
                  {currentUser.name}
                </div>
                <div className="text-[10px] font-medium text-slate-500 capitalize">
                  {currentUser.role}
                </div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</div>
                  <div className="text-[11px] text-slate-500 truncate">{currentUser.email}</div>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {currentUser.company}
                    </span>
                  </div>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      onOpenProfile();
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    id="profile-settings-dropdown-item"
                  >
                    <UserIcon className="h-4 w-4 text-slate-400" />
                    <span>Profile & Account</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      onToggleRole();
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    id="switch-role-dropdown-item"
                  >
                    <Layers className="h-4 w-4 text-purple-500" />
                    <span>Switch Role Context</span>
                  </button>
                </div>

                <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      onLogout();
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                    id="logout-dropdown-item"
                  >
                    <LogOut className="h-4 w-4 text-red-500" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-all"
            id="sign-in-btn"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};
