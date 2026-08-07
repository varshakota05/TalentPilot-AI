import React from 'react';
import {
  FileText,
  Award,
  Users,
  Calendar,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Search,
  Filter,
  Eye,
  Target,
  Brain,
  CheckCircle2,
  Clock,
  ChevronRight,
  Upload,
} from 'lucide-react';
import { Candidate, JobDescription, User } from '../types';

interface DashboardViewProps {
  currentUser: User | null;
  candidates: Candidate[];
  jobDescriptions: JobDescription[];
  onSelectCandidate: (candidate: Candidate) => void;
  onNavigateToTab: (tab: any) => void;
  onOpenUpload: () => void;
  selectedJobId: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  candidates,
  jobDescriptions,
  onSelectCandidate,
  onNavigateToTab,
  onOpenUpload,
  selectedJobId,
}) => {
  // Filter candidates if target job selected
  const filteredCandidates =
    selectedJobId && selectedJobId !== 'all'
      ? candidates.filter((c) => {
          const job = jobDescriptions.find((j) => j.id === selectedJobId);
          return job && (c.appliedRole.includes(job.title) || c.atsScore > 80);
        })
      : candidates;

  const totalResumes = filteredCandidates.length;
  const avgATS =
    totalResumes > 0
      ? Math.round(
          filteredCandidates.reduce((acc, c) => acc + c.atsScore, 0) / totalResumes
        )
      : 0;

  const shortlistedCount = filteredCandidates.filter((c) =>
    ['Shortlisted', 'Interviewing', 'Offered', 'Hired'].includes(c.status)
  ).length;

  const interviewingCount = filteredCandidates.filter(
    (c) => c.status === 'Interviewing'
  ).length;

  const recentCandidates = [...filteredCandidates]
    .sort(
      (a, b) =>
        new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    )
    .slice(0, 5);

  const topSkillsMap: Record<string, number> = {};
  filteredCandidates.forEach((c) => {
    (c.technicalSkills || []).forEach((s) => {
      topSkillsMap[s] = (topSkillsMap[s] || 0) + 1;
    });
  });

  const sortedTopSkills = Object.entries(topSkillsMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Executive Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute right-1/3 -bottom-12 h-48 w-48 rounded-full bg-purple-500/10 blur-2xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300 border border-blue-400/30 mb-3 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              <span>AI Recruitment Operations Center</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Welcome back, {currentUser ? currentUser.name : 'Recruiter'}
            </h1>
            <p className="mt-1.5 text-xs md:text-sm text-slate-300 max-w-2xl leading-relaxed">
              HireSense AI has processed <strong>{candidates.length} candidate profiles</strong>. Your average ATS candidate compatibility score is standing at <span className="text-emerald-400 font-bold">{avgATS}%</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenUpload}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/30 hover:opacity-95 transition-all hover:scale-[1.02]"
              id="dashboard-upload-btn"
            >
              <Upload className="h-4 w-4" />
              <span>Parse New Resumes</span>
            </button>

            <button
              onClick={() => onNavigateToTab('jd_matcher')}
              className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-bold text-white backdrop-blur-md hover:bg-white/20 transition-all"
              id="dashboard-jd-match-btn"
            >
              <Target className="h-4 w-4" />
              <span>Match Job Description</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Resumes
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <FileText className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {totalResumes}
            </span>
            <span className="flex items-center text-xs font-bold text-emerald-600">
              <TrendingUp className="h-3.5 w-3.5 mr-0.5" />
              +12% this week
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            Automated PDF & text parses completed
          </p>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Average ATS Score
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Award className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {avgATS}%
            </span>
            <span className="text-xs font-bold text-emerald-600">
              High Quality
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${avgATS}%` }}
            />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Shortlisted
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {shortlistedCount}
            </span>
            <span className="text-xs font-bold text-purple-600">
              {totalResumes > 0 ? Math.round((shortlistedCount / totalResumes) * 100) : 0}% Conversion
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            Candidates meeting benchmark qualifications
          </p>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Active Interviews
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Calendar className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {interviewingCount}
            </span>
            <span className="text-xs font-bold text-indigo-600">
              AI Question Sets Ready
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            Technical & HR evaluation rounds
          </p>
        </div>
      </div>

      {/* Interactive Hiring Pipeline Funnel Stages */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Recruitment Funnel & Pipeline Velocity
            </h2>
            <p className="text-xs text-slate-500">
              Distribution of candidates across all active evaluation stages
            </p>
          </div>
          <button
            onClick={() => onNavigateToTab('resumes')}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            Manage Candidates →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { label: 'Sourced', count: candidates.filter((c) => c.status === 'Sourced').length, color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
            { label: 'Screened', count: candidates.filter((c) => c.status === 'Screened').length, color: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300' },
            { label: 'Shortlisted', count: candidates.filter((c) => c.status === 'Shortlisted').length, color: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300' },
            { label: 'Interviewing', count: candidates.filter((c) => c.status === 'Interviewing').length, color: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300' },
            { label: 'Offered', count: candidates.filter((c) => c.status === 'Offered').length, color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' },
            { label: 'Hired', count: candidates.filter((c) => c.status === 'Hired').length, color: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300' },
            { label: 'Rejected', count: candidates.filter((c) => c.status === 'Rejected').length, color: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' },
          ].map((stage) => (
            <div
              key={stage.label}
              className={`flex flex-col justify-between rounded-2xl p-3.5 border border-slate-200/60 dark:border-slate-800 ${stage.color} transition-all hover:scale-[1.02] cursor-pointer`}
              onClick={() => onNavigateToTab('resumes')}
            >
              <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                {stage.label}
              </span>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-xl font-extrabold">{stage.count}</span>
                <span className="text-[10px] font-semibold opacity-75">
                  {candidates.length > 0 ? Math.round((stage.count / candidates.length) * 100) : 0}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Interviews & Recent Operations Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Upcoming Scheduled Interviews */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                <Calendar className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Upcoming Interview Schedule
                </h2>
                <p className="text-xs text-slate-500">
                  Confirmed AI & human interviewer scorecard sessions
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigateToTab('interview_ai')}
              className="flex items-center gap-1 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
            >
              <Brain className="h-3.5 w-3.5" />
              <span>Launch Interview Studio</span>
            </button>
          </div>

          <div className="space-y-3">
            {[
              {
                candidateName: 'Alex Mercer',
                role: 'Senior Full Stack Engineer',
                time: 'Today, 2:30 PM EST',
                type: 'Technical Round 2',
                interviewer: 'David Vance (Principal Architect)',
                status: 'Confirmed',
              },
              {
                candidateName: 'Dr. Priya Sharma',
                role: 'Lead AI & Machine Learning Engineer',
                time: 'Tomorrow, 10:00 AM EST',
                type: 'AI Architecture & LLM Fine-Tuning',
                interviewer: 'Sarah Lin (VP of AI)',
                status: 'Confirmed',
              },
              {
                candidateName: 'Marcus Vance',
                role: 'Cloud DevOps & Infrastructure Lead',
                time: 'Fri Oct 24, 11:15 AM EST',
                type: 'Systems & Infrastructure',
                interviewer: 'Robert Chen (DevOps Director)',
                status: 'Scheduled',
              },
            ].map((interview, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40 hover:border-slate-300 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-extrabold text-white shadow-sm">
                    {interview.candidateName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {interview.candidateName}
                    </h3>
                    <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                      {interview.role}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-slate-400" />
                        {interview.time}
                      </span>
                      <span>•</span>
                      <span>{interview.interviewer}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    {interview.type}
                  </span>
                  <button
                    onClick={() => onNavigateToTab('interview_ai')}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Open Scorecard
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Top Skills Dominance Matrix */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Technical Skill Matrix
              </h2>
              <p className="text-xs text-slate-500">
                Most frequent verified candidate competencies
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {sortedTopSkills.slice(0, 6).map(([skill, count]) => {
              const maxCount = sortedTopSkills[0]?.[1] || 1;
              const percentage = Math.round((count / maxCount) * 100);

              return (
                <div key={skill} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-800 dark:text-slate-200">{skill}</span>
                    <span className="text-slate-500">{count} Candidates</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Resume Uploads Table */}
      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Recent Candidate Uploads & ATS Scores
            </h2>
            <p className="text-xs text-slate-500">
              Latest resumes processed through automated ATS parser
            </p>
          </div>

          <button
            onClick={() => onNavigateToTab('resumes')}
            className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400"
            id="view-all-resumes-btn"
          >
            <span>View All Resumes ({candidates.length})</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="px-6 py-3.5">Candidate</th>
                <th className="px-6 py-3.5">Target Role</th>
                <th className="px-6 py-3.5">ATS Score</th>
                <th className="px-6 py-3.5">Experience</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentCandidates.map((c) => (
                <tr
                  key={c.id}
                  className="group hover:bg-slate-50/80 transition-colors dark:hover:bg-slate-800/40"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {c.name}
                        </div>
                        <div className="text-[11px] text-slate-400">{c.email}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {c.appliedRole}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center justify-center rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                          c.atsScore >= 90
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                            : c.atsScore >= 80
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                        }`}
                      >
                        {c.atsScore}%
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-400">
                    {c.experienceYears} Years
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        c.status === 'Offered' || c.status === 'Hired'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : c.status === 'Shortlisted' || c.status === 'Interviewing'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => onSelectCandidate(c)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-blue-400"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Inspect</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
