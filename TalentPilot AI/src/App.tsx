import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { ResumeManagementView } from './components/ResumeManagementView';
import { JDMatcherView } from './components/JDMatcherView';
import { CandidateComparisonView } from './components/CandidateComparisonView';
import { LandingPage } from './components/LandingPage';
import { CandidateDetailModal } from './components/CandidateDetailModal';
import { ProfileModal } from './components/ProfileModal';
import { AuthModal } from './components/AuthModal';

import {
  INITIAL_USERS,
  INITIAL_JOB_DESCRIPTIONS,
  INITIAL_CANDIDATES,
  INITIAL_ACTIVITY_LOGS,
} from './data/mockData';
import { Candidate, CandidateStatus, JobDescription, User, ActivityLog } from './types';
import {
  Brain,
  BarChart3,
  ShieldCheck,
  Sparkles,
  Users,
  Briefcase,
  Printer,
  RotateCw,
  PlusCircle,
  Clock,
  Trash2,
  CheckCircle2,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { printInterviewScorecard } from './utils/exportUtils';

export default function App() {
  // Global State
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [currentUser, setCurrentUser] = useState<User | null>(INITIAL_USERS[0]);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES);
  const [jobDescriptions, setJobDescriptions] = useState<JobDescription[]>(INITIAL_JOB_DESCRIPTIONS);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);

  // Selected Filters and Active Modals
  const [showLandingPage, setShowLandingPage] = useState<boolean>(false);
  const [selectedJobId, setSelectedJobId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [profileModalOpen, setProfileModalOpen] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Quick Notification Drawer State
  const [showNotifications, setShowNotifications] = useState<boolean>(false);

  // State for AI Interview Studio View
  const [interviewCandidateId, setInterviewCandidateId] = useState<string>(candidates[0]?.id || '');
  const [interviewQuestions, setInterviewQuestions] = useState<any>(null);
  const [loadingInterviewGen, setLoadingInterviewGen] = useState<boolean>(false);

  // State for Admin New Job Modal
  const [showNewJobModal, setShowNewJobModal] = useState<boolean>(false);
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobDept, setNewJobDept] = useState('Engineering');
  const [newJobDesc, setNewJobDesc] = useState('');
  const [newJobSkills, setNewJobSkills] = useState('');

  // Handlers
  const handleToggleRole = () => {
    if (!currentUser) return;
    const newRole = currentUser.role === 'admin' ? 'recruiter' : 'admin';
    setCurrentUser({ ...currentUser, role: newRole });
  };

  const handleAddCandidate = (newCand: Candidate) => {
    setCandidates((prev) => [newCand, ...prev]);
    // Add Activity Log
    const log: ActivityLog = {
      id: `act-${Date.now()}`,
      type: 'upload',
      description: `Uploaded resume "${newCand.resumeFileName}" - ATS Score ${newCand.atsScore}%`,
      timestamp: new Date().toISOString(),
      user: currentUser?.name || 'Recruiter',
    };
    setActivityLogs((prev) => [log, ...prev]);
  };

  const handleDeleteCandidate = (id: string) => {
    setCandidates((prev) => prev.filter((c) => c.id !== id));
  };

  const handleUpdateCandidateStatus = (id: string, status: CandidateStatus) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
    const cand = candidates.find((c) => c.id === id);
    if (cand) {
      const log: ActivityLog = {
        id: `act-${Date.now()}`,
        type: 'status_change',
        description: `Updated status for "${cand.name}" to ${status}`,
        timestamp: new Date().toISOString(),
        user: currentUser?.name || 'Recruiter',
      };
      setActivityLogs((prev) => [log, ...prev]);
    }
  };

  const handleGenerateAIInterviewKit = async (cand: Candidate) => {
    setLoadingInterviewGen(true);
    setInterviewQuestions(null);
    try {
      const targetJob = jobDescriptions.find((j) => cand.appliedRole.includes(j.title));
      const response = await fetch('/api/gemini/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidate: cand,
          jobDescription: targetJob || jobDescriptions[0],
        }),
      });

      const result = await response.json();
      if (result.success && result.data) {
        setInterviewQuestions(result.data);
      } else {
        // Fallback Qs if offline
        setInterviewQuestions(getFallbackInterviewQuestions(cand));
      }
    } catch (err) {
      setInterviewQuestions(getFallbackInterviewQuestions(cand));
    }
    setLoadingInterviewGen(false);
  };

  const getFallbackInterviewQuestions = (cand: Candidate) => {
    return {
      candidateId: cand.id,
      candidateName: cand.name,
      jobTitle: cand.appliedRole,
      technicalQuestions: [
        {
          question: `Explain how you architected your recent ${cand.technicalSkills?.[0] || 'core project'} for high scalability and sub-100ms API response times.`,
          idealAnswerKey: 'Candidate should discuss microservice boundaries, caching strategy (Redis), DB indexing, and asynchronous job processing.',
          difficulty: 'Hard',
          topic: cand.technicalSkills?.[0] || 'System Architecture',
        },
        {
          question: `How do you approach state management and bundle optimization in modern ${cand.technicalSkills?.[1] || 'React'} applications?`,
          idealAnswerKey: 'Mentions dynamic imports, code splitting, memoization, and server-side state hydration.',
          difficulty: 'Medium',
          topic: cand.technicalSkills?.[1] || 'Frontend Engineering',
        },
        {
          question: 'Describe your methodology for writing unit and integration tests for critical business endpoints.',
          idealAnswerKey: 'Discusses Jest/Vitest, mock databases, coverage targets (80%+), and continuous integration pipelines.',
          difficulty: 'Easy',
          topic: 'Quality Assurance & Testing',
        },
      ],
      hrQuestions: [
        {
          question: 'Walk us through a situation where a critical production bug occurred right before a major release. How did you handle stakeholder alignment?',
          focusArea: 'Crisis Management & Ownership',
          evaluationCriteria: 'Calm under pressure, clear communication, root cause analysis mindset.',
        },
        {
          question: 'What environment brings out your best engineering performance, and how do you mentor junior developers on your team?',
          focusArea: 'Leadership & Culture Fit',
          evaluationCriteria: 'Empathy, constructive code reviews, structured feedback.',
        },
      ],
      summaryRecommendation: `${cand.name} displays strong technical maturity with ${cand.experienceYears} years experience. Recommended for technical panel interview.`,
    };
  };

  const handleCreateNewJob = (e: React.FormEvent) => {
    e.preventDefault();
    const skillsArray = newJobSkills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newJob: JobDescription = {
      id: `job-${Date.now()}`,
      title: newJobTitle,
      department: newJobDept,
      location: 'Remote / Hybrid',
      type: 'Full-Time',
      experienceRequired: '3+ Years',
      description: newJobDesc,
      requiredSkills: skillsArray.length > 0 ? skillsArray : ['React', 'TypeScript', 'Node.js'],
      preferredSkills: ['GCP', 'Docker', 'GraphQL'],
      responsibilities: ['Architect scalable feature modules.', 'Collaborate with AI and product teams.'],
      status: 'Active',
      createdAt: new Date().toISOString(),
    };

    setJobDescriptions((prev) => [newJob, ...prev]);
    setShowNewJobModal(false);
    setNewJobTitle('');
    setNewJobDesc('');
    setNewJobSkills('');
  };

  if (showLandingPage) {
    return (
      <LandingPage
        onOpenAuth={() => {
          setShowLandingPage(false);
          setAuthModalOpen(true);
        }}
        onExploreDemo={() => setShowLandingPage(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased flex flex-col">
      {/* Top Navbar */}
      <Navbar
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenProfile={() => setProfileModalOpen(true)}
        onToggleRole={handleToggleRole}
        onLogout={() => setCurrentUser(null)}
        onOpenLanding={() => setShowLandingPage(true)}
        jobDescriptions={jobDescriptions}
        selectedJobId={selectedJobId}
        onSelectJob={(id) => setSelectedJobId(id)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        unreadNotificationsCount={activityLogs.length}
        onOpenNotifications={() => setShowNotifications(!showNotifications)}
        onToggleSidebarMobile={() => setMobileSidebarOpen(!mobileSidebarOpen)}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab)}
          userRole={currentUser?.role || 'recruiter'}
          onQuickUpload={() => setActiveTab('resumes')}
          candidateCount={candidates.length}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Main Canvas View Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <DashboardView
              currentUser={currentUser}
              candidates={candidates}
              jobDescriptions={jobDescriptions}
              onSelectCandidate={(c) => setSelectedCandidate(c)}
              onNavigateToTab={(t) => setActiveTab(t)}
              onOpenUpload={() => setActiveTab('resumes')}
              selectedJobId={selectedJobId}
            />
          )}

          {/* TAB 2: RESUME MANAGEMENT & PARSER */}
          {activeTab === 'resumes' && (
            <ResumeManagementView
              candidates={candidates}
              jobDescriptions={jobDescriptions}
              onSelectCandidate={(c) => setSelectedCandidate(c)}
              onDeleteCandidate={handleDeleteCandidate}
              onUpdateCandidateStatus={handleUpdateCandidateStatus}
              onAddCandidate={handleAddCandidate}
              onQuickMatchJD={(c) => {
                setSelectedCandidate(c);
                setActiveTab('jd_matcher');
              }}
              onQuickInterviewAI={(c) => {
                setInterviewCandidateId(c.id);
                setActiveTab('interview_ai');
                handleGenerateAIInterviewKit(c);
              }}
            />
          )}

          {/* TAB 3: JD MATCHER */}
          {activeTab === 'jd_matcher' && (
            <JDMatcherView
              candidates={candidates}
              jobDescriptions={jobDescriptions}
              onSelectCandidate={(c) => setSelectedCandidate(c)}
              onShortlistCandidate={(id) => handleUpdateCandidateStatus(id, 'Shortlisted')}
            />
          )}

          {/* TAB 3.5: CANDIDATE COMPARISON */}
          {activeTab === 'compare' && (
            <CandidateComparisonView
              candidates={candidates}
              onSelectCandidate={(c) => setSelectedCandidate(c)}
              onGenerateInterview={(c) => {
                setInterviewCandidateId(c.id);
                setActiveTab('interview_ai');
                handleGenerateAIInterviewKit(c);
              }}
            />
          )}

          {/* TAB 4: AI INTERVIEW STUDIO */}
          {activeTab === 'interview_ai' && (
            <div className="space-y-6 pb-12 animate-in fade-in duration-300">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 mb-2">
                      <Brain className="h-3.5 w-3.5" />
                      <span>HireSense AI Engine Question Generator</span>
                    </div>
                    <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      AI Interview Question Studio & Scorecard Generator
                    </h1>
                    <p className="text-xs text-slate-500">
                      Generate tailored technical deep-dives, HR cultural fit questions, and print interviewer scorecards.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {interviewQuestions && (
                      <button
                        onClick={() => {
                          const cand = candidates.find((c) => c.id === interviewCandidateId);
                          if (cand) printInterviewScorecard(cand.name, cand.appliedRole, interviewQuestions);
                        }}
                        className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        id="studio-print-scorecard-btn"
                      >
                        <Printer className="h-4 w-4 text-indigo-500" />
                        <span>Print Assessment Scorecard</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Candidate Selection Bar */}
                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Select Target Candidate
                    </label>
                    <select
                      value={interviewCandidateId}
                      onChange={(e) => {
                        setInterviewCandidateId(e.target.value);
                        const selectedCand = candidates.find((c) => c.id === e.target.value);
                        if (selectedCand) handleGenerateAIInterviewKit(selectedCand);
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      id="studio-candidate-select"
                    >
                      {candidates.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.appliedRole} - {c.atsScore}% ATS)
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={() => {
                      const cand = candidates.find((c) => c.id === interviewCandidateId);
                      if (cand) handleGenerateAIInterviewKit(cand);
                    }}
                    disabled={loadingInterviewGen}
                    className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {loadingInterviewGen ? (
                      <>
                        <RotateCw className="h-4 w-4 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        <span>Regenerate Interview Kit</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Display Generated Questions */}
              {loadingInterviewGen ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
                  <RotateCw className="mx-auto h-8 w-8 animate-spin text-indigo-600 mb-2" />
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                    Synthesizing Tailored Interview Questions...
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Analyzing candidate resume skills & generating ideal answer pointers.
                  </p>
                </div>
              ) : interviewQuestions ? (
                <div className="space-y-6">
                  {/* Technical Section */}
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <h2 className="text-base font-extrabold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                      <Brain className="h-5 w-5 text-indigo-500" />
                      <span>Technical Architecture & Coding Questions</span>
                    </h2>

                    <div className="space-y-4">
                      {(interviewQuestions.technicalQuestions || []).map((q: any, i: number) => (
                        <div
                          key={i}
                          className="rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-bold text-xs text-slate-900 dark:text-white">
                              Question #{i + 1} ({q.topic})
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                q.difficulty === 'Hard'
                                  ? 'bg-red-100 text-red-700'
                                  : q.difficulty === 'Medium'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              {q.difficulty}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
                            {q.question}
                          </p>
                          <div className="rounded-xl border border-blue-200/60 bg-blue-50/70 p-3 text-xs text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-200">
                            <strong>Ideal Answer Guide:</strong> {q.idealAnswerKey}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* HR & Behavioral Section */}
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <h2 className="text-base font-extrabold text-slate-900 dark:text-white mb-4">
                      HR Culture Fit & Behavioral Leadership Questions
                    </h2>

                    <div className="space-y-4">
                      {(interviewQuestions.hrQuestions || []).map((q: any, i: number) => (
                        <div
                          key={i}
                          className="rounded-2xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                        >
                          <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                            {q.question}
                          </p>
                          <p className="text-xs text-slate-500">
                            <strong>Focus Area & Criteria:</strong> {q.evaluationCriteria || q.focusArea}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {/* TAB 5: HIRING ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6 pb-12 animate-in fade-in duration-300">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Enterprise Recruitment Analytics & Velocity
                </h1>
                <p className="text-xs text-slate-500">
                  Real-time pipeline metrics, conversion funnel, and candidate skill density.
                </p>
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Pipeline Funnel
                  </span>
                  <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                    {candidates.length} Total Sourced
                  </div>
                  <p className="text-xs text-emerald-600 font-bold mt-1">
                    {candidates.filter((c) => c.status === 'Offered' || c.status === 'Hired').length} Offers Extended
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Average ATS Benchmark Score
                  </span>
                  <div className="mt-2 text-2xl font-extrabold text-blue-600">
                    {Math.round(candidates.reduce((a, b) => a + b.atsScore, 0) / (candidates.length || 1))}%
                  </div>
                  <p className="text-xs text-slate-500 mt-1">High qualification threshold</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Active Job Openings
                  </span>
                  <div className="mt-2 text-2xl font-extrabold text-purple-600">
                    {jobDescriptions.length} Roles
                  </div>
                  <p className="text-xs text-purple-600 font-bold mt-1">100% Fully Configured</p>
                </div>
              </div>

              {/* Status Funnel Breakdown */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                  Candidate Pipeline Stage Breakdown
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                  {['Sourced', 'Screened', 'Shortlisted', 'Interviewing', 'Offered', 'Hired', 'Rejected'].map(
                    (st) => {
                      const count = candidates.filter((c) => c.status === st).length;
                      return (
                        <div
                          key={st}
                          className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-center dark:border-slate-800 dark:bg-slate-800/50"
                        >
                          <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                            {count}
                          </div>
                          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">
                            {st}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: ADMIN PANEL */}
          {activeTab === 'admin' && (
            <div className="space-y-6 pb-12 animate-in fade-in duration-300">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      Admin Panel & Job Openings Governance
                    </h1>
                    <p className="text-xs text-slate-500">
                      Manage recruiter team access permissions, create new job descriptions, and inspect audit logs.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowNewJobModal(true)}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700"
                    id="admin-create-job-btn"
                  >
                    <PlusCircle className="h-4 w-4" />
                    <span>Create Job Description</span>
                  </button>
                </div>
              </div>

              {/* Active Jobs Grid */}
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
                  Active Enterprise Job Descriptions ({jobDescriptions.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {jobDescriptions.map((j) => (
                    <div
                      key={j.id}
                      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          {j.department}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600">Active</span>
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                        {j.title}
                      </h3>
                      <p className="text-xs text-slate-500 mb-3">{j.location} • {j.experienceRequired}</p>
                      <div className="flex flex-wrap gap-1">
                        {j.requiredSkills.slice(0, 4).map((s) => (
                          <span
                            key={s}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* User Management List */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                  Recruiter Team Accounts & Roles
                </h2>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {users.map((u) => (
                    <div key={u.id} className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatar}
                          alt={u.name}
                          className="h-9 w-9 rounded-xl object-cover ring-1 ring-slate-200"
                        />
                        <div>
                          <div className="font-bold text-xs text-slate-900 dark:text-white">{u.name}</div>
                          <div className="text-[11px] text-slate-500">{u.email} • {u.title}</div>
                        </div>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                          u.role === 'admin'
                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                        }`}
                      >
                        {u.role.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modals & Slide-Over Drawers */}
      {selectedCandidate && (
        <CandidateDetailModal
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          onUpdateStatus={handleUpdateCandidateStatus}
          jobDescriptions={jobDescriptions}
        />
      )}

      {profileModalOpen && currentUser && (
        <ProfileModal
          isOpen={profileModalOpen}
          onClose={() => setProfileModalOpen(false)}
          currentUser={currentUser}
          onUpdateUser={(updated) => setCurrentUser(updated)}
        />
      )}

      {authModalOpen && (
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onLogin={(u) => setCurrentUser(u)}
        />
      )}

      {/* Admin New Job Modal */}
      {showNewJobModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
              Add New Enterprise Job Description
            </h3>

            <form onSubmit={handleCreateNewJob} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Job Position Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lead Full Stack Architect"
                  value={newJobTitle}
                  onChange={(e) => setNewJobTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Department
                </label>
                <select
                  value={newJobDept}
                  onChange={(e) => setNewJobDept(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Product & Design">Product & Design</option>
                  <option value="Operations">Operations</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Required Skills (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="React, TypeScript, Node.js, PostgreSQL"
                  value={newJobSkills}
                  onChange={(e) => setNewJobSkills(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Job Description & Responsibilities
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Overview of expectations, team setup..."
                  value={newJobDesc}
                  onChange={(e) => setNewJobDesc(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewJobModal(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700"
                >
                  Save Job Position
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Slide-Over Notification & System Activity Panel */}
      {showNotifications && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white p-6 shadow-2xl dark:bg-slate-900 flex flex-col justify-between animate-in slide-in-from-right duration-200">
            <div>
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  System Activity & Alerts
                </h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3">
                {activityLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      {log.description}
                    </p>
                    <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                      <span>By {log.user}</span>
                      <span>{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowNotifications(false)}
              className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Close Activity Panel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
