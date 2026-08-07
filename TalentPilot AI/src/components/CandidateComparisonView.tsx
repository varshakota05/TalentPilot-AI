import React, { useState } from 'react';
import { Candidate } from '../types';
import {
  Users,
  CheckCircle2,
  XCircle,
  Brain,
  Sparkles,
  Award,
  BarChart2,
  Briefcase,
  FileCheck2,
  ArrowUpDown,
  Plus,
  X,
  FileText,
} from 'lucide-react';

interface CandidateComparisonViewProps {
  candidates: Candidate[];
  onSelectCandidate: (candidate: Candidate) => void;
  onGenerateInterview: (candidate: Candidate) => void;
}

export const CandidateComparisonView: React.FC<CandidateComparisonViewProps> = ({
  candidates,
  onSelectCandidate,
  onGenerateInterview,
}) => {
  // Default select first 3 candidates
  const [selectedIds, setSelectedIds] = useState<string[]>(
    candidates.slice(0, 3).map((c) => c.id)
  );

  const selectedCandidates = candidates.filter((c) => selectedIds.includes(c.id));

  const toggleCandidate = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 2) return; // keep at least 2 for comparison
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      if (selectedIds.length >= 4) return; // max 4
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Users className="h-4 w-4" />
            <span>Talent Benchmarking</span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Side-by-Side Candidate Comparison
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Compare candidate ATS readiness, core competencies, experience depth, and AI recommendations.
          </p>
        </div>

        {/* Selected Counter */}
        <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-2 border border-slate-200 dark:border-slate-800 dark:bg-slate-800/60">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Comparing <strong className="text-blue-600 dark:text-blue-400">{selectedCandidates.length}</strong> of 4 Candidates
          </span>
        </div>
      </div>

      {/* Candidate Selector Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Select Candidates to Compare (2 - 4):
        </label>
        <div className="flex flex-wrap gap-2">
          {candidates.map((cand) => {
            const isSelected = selectedIds.includes(cand.id);
            return (
              <button
                key={cand.id}
                onClick={() => toggleCandidate(cand.id)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all border ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-300 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400'
                }`}
              >
                <div
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${
                    isSelected
                      ? 'bg-blue-600 text-white dark:bg-blue-500'
                      : 'border border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {isSelected && '✓'}
                </div>
                <span>{cand.name}</span>
                <span className="rounded bg-slate-200/60 px-1.5 py-0.5 text-[10px] text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                  {cand.atsScore}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Grid Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {selectedCandidates.map((cand) => {
          const ats = cand.atsAnalysis;
          return (
            <div
              key={cand.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5 relative"
            >
              {/* Top Header Card */}
              <div className="space-y-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {cand.appliedRole}
                  </span>
                  <button
                    onClick={() => toggleCandidate(cand.id)}
                    className="text-slate-400 hover:text-red-500"
                    title="Remove from comparison"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {cand.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {cand.email} • {cand.location}
                  </p>
                </div>

                {/* Score Banner */}
                <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-3 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-100 dark:border-blue-900/40">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-blue-900 dark:text-blue-300">
                      Overall ATS Match
                    </div>
                    <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
                      {cand.atsScore}%
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {ats?.resumeStrength || 'Strong'}
                    </span>
                    <div className="text-[10px] text-slate-500 mt-1">
                      {cand.experienceYears} Years Exp
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Skills */}
              <div className="space-y-1.5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Top Technical Skills
                </h4>
                <div className="flex flex-wrap gap-1">
                  {cand.technicalSkills.map((sk, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sub Scores Breakdown */}
              <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800 text-xs">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  ATS Quality Metrics
                </h4>
                <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                  <span>Formatting Compliant:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {ats?.formattingScore || 90}%
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                  <span>Keyword Density:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {ats?.keywordMatchScore || 85}%
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                  <span>Readability Grade:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {ats?.readabilityScore || 88}%
                  </span>
                </div>
              </div>

              {/* Key AI Strengths */}
              <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-purple-500" />
                  Key Strengths
                </h4>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {cand.aiSummary ? (
                    <li className="flex items-start gap-1.5 line-clamp-3 text-[11px]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{cand.aiSummary}</span>
                    </li>
                  ) : (
                    <li className="flex items-center gap-1 text-[11px]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Strong project impact metrics and architecture depth</span>
                    </li>
                  )}
                </ul>
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => onSelectCandidate(cand)}
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  Audit Profile
                </button>
                <button
                  onClick={() => onGenerateInterview(cand)}
                  className="rounded-xl bg-purple-600 p-2 text-white hover:bg-purple-700 transition-colors"
                  title="Generate Interview Questions"
                >
                  <Brain className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
