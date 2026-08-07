import React, { useState } from 'react';
import {
  X,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Award,
  CheckCircle2,
  AlertTriangle,
  Brain,
  Sparkles,
  Printer,
  FileText,
  Briefcase,
  GraduationCap,
  Wrench,
  TrendingUp,
  RotateCw,
} from 'lucide-react';
import { Candidate, CandidateStatus, JobDescription } from '../types';
import { printInterviewScorecard } from '../utils/exportUtils';

interface CandidateDetailModalProps {
  candidate: Candidate | null;
  onClose: () => void;
  onUpdateStatus: (id: string, status: CandidateStatus) => void;
  jobDescriptions: JobDescription[];
}

export const CandidateDetailModal: React.FC<CandidateDetailModalProps> = ({
  candidate,
  onClose,
  onUpdateStatus,
  jobDescriptions,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ats' | 'enhancer' | 'questions'>('overview');
  const [aiEnhancements, setAiEnhancements] = useState<any>(null);
  const [loadingEnhance, setLoadingEnhance] = useState(false);
  const [aiQuestions, setAiQuestions] = useState<any>(null);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  if (!candidate) return null;

  const handleFetchResumeEnhancements = async () => {
    setLoadingEnhance(true);
    try {
      const response = await fetch('/api/gemini/improve-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidate,
          targetRole: candidate.appliedRole,
        }),
      });

      const result = await response.json();
      if (result.success && result.data) {
        setAiEnhancements(result.data);
      }
    } catch (err) {
      console.error('Enhance resume failed:', err);
    }
    setLoadingEnhance(false);
  };

  const handleGenerateQuestions = async () => {
    setLoadingQuestions(true);
    try {
      const job = jobDescriptions.find((j) => candidate.appliedRole.includes(j.title));
      const response = await fetch('/api/gemini/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidate,
          jobDescription: job || jobDescriptions[0],
        }),
      });

      const result = await response.json();
      if (result.success && result.data) {
        setAiQuestions(result.data);
      }
    } catch (err) {
      console.error('Generate questions failed:', err);
    }
    setLoadingQuestions(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-800/60">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-xl font-extrabold text-white shadow-md shadow-blue-500/20">
              {candidate.name.charAt(0)}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {candidate.name}
                </h2>
                <span
                  className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-extrabold ${
                    candidate.atsScore >= 90
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : candidate.atsScore >= 80
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}
                >
                  {candidate.atsScore}% ATS Score
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {candidate.appliedRole}
                </span>
                <span>•</span>
                <span>{candidate.experienceYears} Years Experience</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {candidate.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Pipeline Status
              </label>
              <select
                value={candidate.status}
                onChange={(e) =>
                  onUpdateStatus(candidate.id, e.target.value as CandidateStatus)
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="Sourced">Sourced</option>
                <option value="Screened">Screened</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offered">Offered</option>
                <option value="Hired">Hired</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <button
              onClick={onClose}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-700"
              id="candidate-detail-close-btn"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Contact Links Strip */}
        <div className="flex flex-wrap items-center gap-4 bg-slate-100/60 px-6 py-2.5 text-xs border-b border-slate-100 dark:bg-slate-800/40 dark:border-slate-800">
          <a
            href={`mailto:${candidate.email}`}
            className="flex items-center gap-1.5 font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300"
          >
            <Mail className="h-3.5 w-3.5 text-slate-400" />
            <span>{candidate.email}</span>
          </a>

          <a
            href={`tel:${candidate.phone}`}
            className="flex items-center gap-1.5 font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300"
          >
            <Phone className="h-3.5 w-3.5 text-slate-400" />
            <span>{candidate.phone}</span>
          </a>

          {candidate.linkedIn && (
            <a
              href={candidate.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-medium text-blue-600 hover:underline"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn Profile</span>
            </a>
          )}

          {candidate.gitHub && (
            <a
              href={candidate.gitHub}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-medium text-slate-800 hover:underline dark:text-slate-200"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub Code Repos</span>
            </a>
          )}
        </div>

        {/* Tabs Bar */}
        <div className="flex border-b border-slate-200 bg-white px-6 dark:border-slate-800 dark:bg-slate-900">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Profile & Resume</span>
          </button>

          <button
            onClick={() => setActiveTab('ats')}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'ats'
                ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Award className="h-4 w-4" />
            <span>ATS Quality Audit</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('enhancer');
              if (!aiEnhancements) handleFetchResumeEnhancements();
            }}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'enhancer'
                ? 'border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="h-4 w-4 text-purple-500" />
            <span>AI Resume Enhancer</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('questions');
              if (!aiQuestions) handleGenerateQuestions();
            }}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'questions'
                ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Brain className="h-4 w-4 text-indigo-500" />
            <span>AI Interview Questions</span>
          </button>
        </div>

        {/* Tab Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Summary */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Executive Summary
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 p-4 rounded-2xl dark:bg-slate-800/50">
                  {candidate.summary}
                </p>
              </div>

              {/* Technical & Soft Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-2">
                    <Wrench className="h-4 w-4 text-blue-500" />
                    <span>Technical Stack</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(candidate.technicalSkills || candidate.skills || []).map((sk) => (
                      <span
                        key={sk}
                        className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-2">
                    <Sparkles className="h-4 w-4 text-purple-500" />
                    <span>Leadership & Soft Skills</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(candidate.softSkills || ['Leadership', 'Problem Solving']).map((sk) => (
                      <span
                        key={sk}
                        className="rounded-lg bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-700 border border-purple-200/60 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Work Experience Timeline */}
              <div>
                <h3 className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  <Briefcase className="h-4 w-4" />
                  <span>Work Experience</span>
                </h3>

                <div className="space-y-3">
                  {(candidate.experience || []).map((exp, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {exp.title} <span className="text-blue-600">@ {exp.company}</span>
                        </h4>
                        <span className="text-[11px] font-semibold text-slate-400">{exp.duration}</span>
                      </div>
                      <ul className="mt-2 space-y-1 list-disc list-inside text-xs text-slate-600 dark:text-slate-300">
                        {(exp.bullets || []).map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Projects */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </h3>
                  <div className="space-y-2">
                    {(candidate.education || []).map((edu, idx) => (
                      <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
                        <div className="font-bold text-slate-900 dark:text-white">{edu.degree}</div>
                        <div className="text-slate-500">{edu.institution} ({edu.year})</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    <Award className="h-4 w-4" />
                    <span>Certifications</span>
                  </h3>
                  <div className="space-y-1.5">
                    {(candidate.certifications || []).map((cert, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ATS DEEP AUDIT */}
          {activeTab === 'ats' && (
            <div className="space-y-6">
              {/* Score breakdown metrics with Confidence Score */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="rounded-2xl bg-blue-50 p-4 text-center dark:bg-blue-950/50">
                  <div className="text-2xl font-extrabold text-blue-700 dark:text-blue-300">
                    {candidate.atsAnalysis?.overallScore || candidate.atsScore}%
                  </div>
                  <div className="text-[10px] font-bold text-blue-900/70 dark:text-blue-300/70 uppercase tracking-wider mt-0.5">
                    Overall Score
                  </div>
                </div>

                <div className="rounded-2xl bg-indigo-50 p-4 text-center dark:bg-indigo-950/50">
                  <div className="text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">
                    {candidate.atsAnalysis?.confidenceScore || 95}%
                  </div>
                  <div className="text-[10px] font-bold text-indigo-900/70 dark:text-indigo-300/70 uppercase tracking-wider mt-0.5">
                    AI Confidence
                  </div>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-4 text-center dark:bg-emerald-950/50">
                  <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
                    {candidate.atsAnalysis?.formattingScore || 92}%
                  </div>
                  <div className="text-[10px] font-bold text-emerald-900/70 dark:text-emerald-300/70 uppercase tracking-wider mt-0.5">
                    Formatting
                  </div>
                </div>

                <div className="rounded-2xl bg-purple-50 p-4 text-center dark:bg-purple-950/50">
                  <div className="text-2xl font-extrabold text-purple-700 dark:text-purple-300">
                    {candidate.atsAnalysis?.readabilityScore || 90}%
                  </div>
                  <div className="text-[10px] font-bold text-purple-900/70 dark:text-purple-300/70 uppercase tracking-wider mt-0.5">
                    Readability
                  </div>
                </div>

                <div className="rounded-2xl bg-amber-50 p-4 text-center dark:bg-amber-950/50">
                  <div className="text-2xl font-extrabold text-amber-700 dark:text-amber-300">
                    {candidate.atsAnalysis?.keywordMatchScore || 88}%
                  </div>
                  <div className="text-[10px] font-bold text-amber-900/70 dark:text-amber-300/70 uppercase tracking-wider mt-0.5">
                    Keyword Match
                  </div>
                </div>
              </div>

              {/* Resume Strength Breakdown Matrix */}
              {candidate.atsAnalysis?.strengthBreakdown && (
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                    Resume Pillar Assessment
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {candidate.atsAnalysis.strengthBreakdown.map((sb, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-xs text-slate-900 dark:text-white">
                            {sb.category}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              sb.status === 'Good'
                                ? 'bg-emerald-100 text-emerald-700'
                                : sb.status === 'Warning'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {sb.score}%
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{sb.details}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Verbs Audit */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                  Impact Action Verbs Detected
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {(candidate.atsAnalysis?.actionVerbsUsed || ['Developed', 'Led', 'Implemented']).map(
                    (verb) => (
                      <span
                        key={verb}
                        className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                      >
                        ✓ {verb}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Detailed Missing Skills Analysis */}
              {candidate.atsAnalysis?.missingSkillsAnalysis && (
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                    Missing Skills & Skill Gaps
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-red-200/60 bg-red-50/40 p-3 dark:border-red-900/50 dark:bg-red-950/20">
                      <span className="text-[10px] font-bold text-red-700 uppercase tracking-wider block mb-1">
                        Technical Skill Gaps
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {candidate.atsAnalysis.missingSkillsAnalysis.technical.map((sk) => (
                          <span key={sk} className="rounded bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-800">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-amber-200/60 bg-amber-50/40 p-3 dark:border-amber-900/50 dark:bg-amber-950/20">
                      <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block mb-1">
                        Soft Skill Gaps
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {candidate.atsAnalysis.missingSkillsAnalysis.soft.map((sk) => (
                          <span key={sk} className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-purple-200/60 bg-purple-50/40 p-3 dark:border-purple-900/50 dark:bg-purple-950/20">
                      <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block mb-1">
                        Domain Experience Gaps
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {candidate.atsAnalysis.missingSkillsAnalysis.domain.map((sk) => (
                          <span key={sk} className="rounded bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Missing Keywords & Recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300 mb-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Missing High-Value Keywords</span>
                  </h4>
                  <ul className="space-y-1 text-xs text-amber-900/90 dark:text-amber-200">
                    {(candidate.atsAnalysis?.missingKeywords || ['CI/CD Pipelines']).map(
                      (kw) => (
                        <li key={kw}>• {kw}</li>
                      )
                    )}
                  </ul>
                </div>

                <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-blue-900 dark:text-blue-300 mb-2">
                    <TrendingUp className="h-4 w-4" />
                    <span>ATS Optimization Recommendations</span>
                  </h4>
                  <ul className="space-y-1 text-xs text-blue-900/90 dark:text-blue-200">
                    {(candidate.atsAnalysis?.recommendations || ['Add quantifiable metric results.']).map(
                      (rec, idx) => (
                        <li key={idx}>• {rec}</li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AI RESUME ENHANCER */}
          {activeTab === 'enhancer' && (
            <div className="space-y-6">
              {loadingEnhance ? (
                <div className="py-12 text-center">
                  <RotateCw className="mx-auto h-8 w-8 animate-spin text-purple-600 mb-2" />
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    HireSense AI Engine is analyzing resume impact metrics & generating rewrites...
                  </p>
                </div>
              ) : aiEnhancements ? (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider mb-2">
                      Optimized Executive Summaries
                    </h3>
                    <div className="space-y-2">
                      {(aiEnhancements.improvedSummaries || []).map((sum: string, idx: number) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-purple-100 bg-purple-50/50 p-3.5 text-xs text-slate-800 dark:border-purple-900 dark:bg-purple-950/30 dark:text-slate-200"
                        >
                          <span className="font-bold text-purple-700 dark:text-purple-300 mr-2">
                            Option {idx + 1}:
                          </span>
                          {sum}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                      Metric-Driven Bullet Point Rewrites
                    </h3>
                    <div className="space-y-3">
                      {(aiEnhancements.bulletRewrites || []).map((item: any, idx: number) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="text-slate-400 line-through mb-1">
                            Original: {item.original}
                          </div>
                          <div className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                            Enhanced: {item.enhanced}
                          </div>
                          <div className="text-[11px] text-slate-500 italic">
                            Rationale: {item.reasoning}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <button
                    onClick={handleFetchResumeEnhancements}
                    className="rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-600/25 hover:bg-purple-700"
                  >
                    Generate AI Resume Optimization
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: AI INTERVIEW QUESTIONS */}
          {activeTab === 'questions' && (
            <div className="space-y-6">
              {loadingQuestions ? (
                <div className="py-12 text-center">
                  <RotateCw className="mx-auto h-8 w-8 animate-spin text-indigo-600 mb-2" />
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Generating technical, HR & behavioral interview questions...
                  </p>
                </div>
              ) : aiQuestions ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      AI Generated Interview Questions ({candidate.appliedRole})
                    </h3>
                    <button
                      onClick={() =>
                        printInterviewScorecard(
                          candidate.name,
                          candidate.appliedRole,
                          aiQuestions
                        )
                      }
                      className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      id="print-scorecard-btn"
                    >
                      <Printer className="h-4 w-4 text-indigo-500" />
                      <span>Print Scorecard</span>
                    </button>
                  </div>

                  {/* Technical Questions */}
                  <div>
                    <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-3">
                      Technical Deep-Dive Questions
                    </h4>
                    <div className="space-y-3">
                      {(aiQuestions.technicalQuestions || []).map((q: any, idx: number) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-bold text-xs text-slate-900 dark:text-white">
                              T{idx + 1}. {q.question}
                            </span>
                            <span
                              className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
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
                          <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                            <strong>Ideal Answer Guide:</strong> {q.idealAnswerKey}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* HR Questions */}
                  <div>
                    <h4 className="text-xs font-bold text-purple-600 uppercase tracking-wider mb-3">
                      HR & Culture Fit Questions
                    </h4>
                    <div className="space-y-3">
                      {(aiQuestions.hrQuestions || []).map((q: any, idx: number) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="font-bold text-xs text-slate-900 dark:text-white mb-1">
                            H{idx + 1}. {q.question}
                          </div>
                          <div className="text-xs text-slate-500">
                            <strong>Evaluation Criteria:</strong> {q.evaluationCriteria}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <button
                    onClick={handleGenerateQuestions}
                    className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700"
                  >
                    Generate AI Interview Kit
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
