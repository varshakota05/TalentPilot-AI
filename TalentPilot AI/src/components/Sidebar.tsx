import React from 'react';
import {
  LayoutDashboard,
  FileText,
  Target,
  Users,
  Brain,
  BarChart3,
  ShieldCheck,
  PlusCircle,
  Briefcase,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { UserRole } from '../types';

export type NavTab =
  | 'dashboard'
  | 'resumes'
  | 'jd_matcher'
  | 'compare'
  | 'interview_ai'
  | 'analytics'
  | 'admin';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  userRole: UserRole;
  onQuickUpload: () => void;
  candidateCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  userRole,
  onQuickUpload,
  candidateCount,
  mobileOpen,
  onCloseMobile,
}) => {
  const navItems = [
    {
      id: 'dashboard' as NavTab,
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'resumes' as NavTab,
      label: 'Resumes & Parser',
      icon: FileText,
      badge: candidateCount > 0 ? candidateCount : null,
    },
    {
      id: 'jd_matcher' as NavTab,
      label: 'JD Matcher',
      icon: Target,
      badge: 'AI',
    },
    {
      id: 'compare' as NavTab,
      label: 'Candidate Compare',
      icon: Users,
      badge: 'New',
    },
    {
      id: 'interview_ai' as NavTab,
      label: 'AI Interview Studio',
      icon: Brain,
      badge: 'AI',
    },
    {
      id: 'analytics' as NavTab,
      label: 'Hiring Analytics',
      icon: BarChart3,
      badge: null,
    },
    {
      id: 'admin' as NavTab,
      label: 'Admin Panel',
      icon: ShieldCheck,
      badge: userRole === 'admin' ? 'Admin' : 'Restricted',
    },
  ];

  return (
    <>
      {/* Backdrop for mobile view */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        className={`fixed md:sticky top-0 md:top-16 z-40 flex h-screen md:h-[calc(100vh-4rem)] w-64 flex-col justify-between border-r border-slate-200 bg-white p-4 transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Quick Action Upload CTA */}
          <div>
            <button
              onClick={() => {
                onQuickUpload();
                if (mobileOpen) onCloseMobile();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/25 hover:opacity-95 transition-all hover:scale-[1.01]"
              id="sidebar-quick-upload-btn"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Upload New Resume</span>
            </button>
          </div>

          {/* Nav Items Group */}
          <nav className="space-y-1">
            <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Platform Modules
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const isRestricted = item.id === 'admin' && userRole !== 'admin';

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    if (mobileOpen) onCloseMobile();
                  }}
                  className={`group relative flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
                  }`}
                  id={`nav-tab-${item.id}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 transition-colors ${
                        isActive
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== null && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        item.badge === 'AI'
                          ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                          : item.badge === 'Admin'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : isRestricted
                          ? 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                          : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                  {isActive && (
                    <div className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-blue-600 dark:bg-blue-400" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* System Health Card */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800/80 dark:bg-slate-800/50">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
              HireSense AI Engine Active
            </span>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
            High-throughput ATS parsing & intelligent candidate ranking active.
          </p>
        </div>
      </aside>
    </>
  );
};
