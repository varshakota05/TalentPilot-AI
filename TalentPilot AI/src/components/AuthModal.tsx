import React, { useState } from 'react';
import { X, Sparkles, UserCheck, ShieldAlert, KeyRound, Mail, User as UserIcon, Building, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { User, UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [tab, setTab] = useState<'login' | 'register' | 'forgot' | 'verification'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('Enterprise Client Corp');
  const [role, setRole] = useState<UserRole>('recruiter');
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'forgot') {
      setSuccessMessage('Password reset instructions dispatches to your work email.');
      setTimeout(() => setSuccessMessage(''), 4000);
      return;
    }

    if (tab === 'register') {
      setTab('verification');
      return;
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: name || (role === 'admin' ? 'David Miller (Admin)' : 'Sarah Jenkins (Recruiter)'),
      email: email || (role === 'admin' ? 'admin@hiresense.ai' : 'recruiter@hiresense.ai'),
      role,
      company: company || 'HireSense Corp',
      title: role === 'admin' ? 'VP of Global Talent' : 'Senior Technical Recruiter',
      createdAt: new Date().toISOString(),
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    };

    onLogin(newUser);
    onClose();
  };

  const handleSocialLogin = (provider: 'Google' | 'GitHub') => {
    const socialUser: User = {
      id: `usr-social-${Date.now()}`,
      name: provider === 'Google' ? 'Alex Rivera' : 'Jordan Blake',
      email: provider === 'Google' ? 'alex.rivera@enterprise.com' : 'jordan.b@github-corp.io',
      role: 'recruiter',
      company: provider === 'Google' ? 'Google Cloud Partner' : 'GitHub OpenSource Lead',
      title: 'Principal Talent Acquisition Lead',
      createdAt: new Date().toISOString(),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    };
    onLogin(socialUser);
    onClose();
  };

  const quickDemoLogin = (selectedRole: UserRole) => {
    const demoUser: User = {
      id: selectedRole === 'admin' ? 'usr-2' : 'usr-1',
      name: selectedRole === 'admin' ? 'David Miller' : 'Sarah Jenkins',
      email: selectedRole === 'admin' ? 'admin@hiresense.ai' : 'sarah.j@hiresense.ai',
      role: selectedRole,
      company: 'TechCorp Enterprise',
      title: selectedRole === 'admin' ? 'VP of Human Resources' : 'Senior Talent Acquisition Lead',
      createdAt: new Date().toISOString(),
      avatar:
        selectedRole === 'admin'
          ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
          : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    };
    onLogin(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          id="auth-modal-close-btn"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-5 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {tab === 'login' && 'Welcome Back to HireSense AI'}
            {tab === 'register' && 'Create Enterprise Recruiter Account'}
            {tab === 'forgot' && 'Reset Your Password'}
            {tab === 'verification' && 'Verify Work Email'}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Intelligent Enterprise ATS & Talent Intelligence Platform
          </p>
        </div>

        {/* Quick Demo Credentials */}
        <div className="mb-5 rounded-2xl border border-blue-100 bg-blue-50/70 p-3 dark:border-blue-900/50 dark:bg-blue-950/30">
          <div className="mb-2 text-[11px] font-bold text-blue-900 dark:text-blue-300 uppercase tracking-wider text-center">
            ⚡ Quick Demo Accounts (1-Click Login)
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => quickDemoLogin('recruiter')}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white py-2 text-xs font-bold text-blue-700 shadow-sm hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-800 dark:text-blue-300"
              id="demo-recruiter-login-btn"
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>Recruiter Role</span>
            </button>
            <button
              type="button"
              onClick={() => quickDemoLogin('admin')}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-purple-200 bg-white py-2 text-xs font-bold text-purple-700 shadow-sm hover:bg-purple-50 dark:border-purple-800 dark:bg-slate-800 dark:text-purple-300"
              id="demo-admin-login-btn"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Admin Role</span>
            </button>
          </div>
        </div>

        {/* Social SSO Logins */}
        {tab === 'login' && (
          <div className="mb-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Google SSO</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('GitHub')}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <svg className="h-4 w-4 fill-current text-slate-900 dark:text-white" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub SSO</span>
              </button>
            </div>

            <div className="relative flex items-center justify-center my-3">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-slate-800" /></div>
              <span className="relative bg-white px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider dark:bg-slate-900">
                Or Work Email
              </span>
            </div>
          </div>
        )}

        {/* Tabs switcher */}
        {tab !== 'verification' && (
          <div className="mb-4 flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              onClick={() => setTab('login')}
              className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-all ${
                tab === 'login'
                  ? 'bg-white text-slate-900 shadow dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setTab('register')}
              className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-all ${
                tab === 'register'
                  ? 'bg-white text-slate-900 shadow dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Register
            </button>
          </div>
        )}

        {/* Verification Step State */}
        {tab === 'verification' ? (
          <div className="text-center py-4 space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Verification Email Sent!
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                We sent a 6-digit confirmation code to <strong className="text-slate-800 dark:text-slate-200">{email || 'your email'}</strong>.
              </p>
            </div>
            <button
              onClick={() => {
                const newUser: User = {
                  id: `usr-${Date.now()}`,
                  name: name || 'Sarah Jenkins',
                  email: email || 'sarah@enterprise.com',
                  role,
                  company: company || 'Enterprise Corp',
                  title: 'Recruiting Manager',
                  createdAt: new Date().toISOString(),
                  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
                };
                onLogin(newUser);
                onClose();
              }}
              className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all"
            >
              Confirm Email & Launch Dashboard
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="space-y-3">
            {successMessage && (
              <div className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200">
                {successMessage}
              </div>
            )}

            {tab === 'register' && (
              <>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Company / Organization
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. TechCorp Enterprise"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Platform Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="recruiter">Recruiter (Upload, Match JD, AI Interview)</option>
                    <option value="admin">System Admin (Full Access & User Governance)</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                Work Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            {tab !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  {tab === 'login' && (
                    <button
                      type="button"
                      onClick={() => setTab('forgot')}
                      className="text-[11px] font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-10 py-2 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {tab === 'login' && (
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Remember my session</span>
                </label>
              </div>
            )}

            <button
              type="submit"
              className="mt-4 w-full rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all"
              id="auth-submit-btn"
            >
              {tab === 'login' && 'Sign In to Enterprise Workspace'}
              {tab === 'register' && 'Continue to Email Verification'}
              {tab === 'forgot' && 'Send Reset Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

