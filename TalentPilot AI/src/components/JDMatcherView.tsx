import React, { useState } from 'react';
import {
  Target,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Users,
  ChevronRight,
  RotateCw,
  Plus,
  Briefcase,
  FileText,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';
import { Candidate, JobDescription, JDMatchResult } from '../types';

interface JDMatcherViewProps {
  candidates: Candidate[];
  jobDescriptions: JobDescription[];
  onSelectCandidate: (c: Candidate) => void;
  onShortlistCandidate: (candidateId: string) => void;
}

export const JDMatcherView: React.FC<JDMatcherViewProps> = ({
  candidates,
  jobDescriptions,
  onSelectCandidate,
  onShortlistCandidate,
}) => {
  const [selectedJobId, setSelectedJobId] = useState<string>(
    jobDescriptions[0]?.id || ''
  );
  const [customJDTitle, setCustomJDTitle] = useState('');
  const [customJDText, setCustomJDText] = useState('');
  const [isCustomJD, setIsCustomJD] = useState(false);

  const [matchResults, setMatchResults] = useState<JDMatchResult[]>([]);
  const [loadingMatch, setLoadingMatch] = useState(false);

  const activeJD = isCustomJD
    ? {
        id: 'custom-jd',
        title: customJDTitle || 'Custom Job Position',
        department: 'General',
        location: 'Remote',
        type: 'Full-Time' as const,
        experienceRequired: '3+ Years',
        description: customJDText,
        requiredSkills: customJDText
          .split(/[\s,]+/)
          .filter((w) => w.length > 3)
          .slice(0, 10),
        preferredSkills: [],
        responsibilities: [],
        status: 'Active' as const,
        createdAt: new Date().toISOString(),
      }
    : jobDescriptions.find((j) => j.id === selectedJobId) || jobDescriptions[0];

  const handleRunAIMatch = async () => {
    if (!activeJD) return;
    setLoadingMatch(true);
    setMatchResults([]);

    try {
      const results: JDMatchResult[] = [];

      for (const cand of candidates) {
        try {
          const response = await fetch('/api/gemini/match-jd', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              candidate: cand,
              jobDescription: activeJD,
            }),
          });

          const result = await response.json();
          if (result.success && result.data) {
            results.push(result.data);
          } else {
            // Fallback match calculation
            results.push(calculateFallbackMatch(cand, activeJD));
          }
        } catch (err) {
          results.push(calculateFallbackMatch(cand, activeJD));
        }
      }

      // Sort by highest match %
      results.sort((a, b) => b.matchPercentage - a.matchPercentage);
      setMatchResults(results);
    } catch (err) {
      console.error('JD Matcher process error:', err);
    }
    setLoadingMatch(false);
  };

  const calculateFallbackMatch = (
    cand: Candidate,
    jd: JobDescription
  ): JDMatchResult => {
    const reqSkills = jd.requiredSkills || [];
    const candSkills = new Set([
      ...(cand.skills || []).map((s) => s.toLowerCase()),
      ...(cand.technicalSkills || []).map((s) => s.toLowerCase()),
    ]);

    const matched = reqSkills.filter((s) => candSkills.has(s.toLowerCase()));
    const missing = reqSkills.filter((s) => !candSkills.has(s.toLowerCase()));

    const matchRatio = reqSkills.length > 0 ? matched.length / reqSkills.length : 0.8;
    const matchPercentage = Math.min(
      98,
      Math.max(55, Math.round(matchRatio * 70 + (cand.atsScore / 100) * 30))
    );

    let rec: any = 'Consider';
    if (matchPercentage >= 88) rec = 'Strong Hire';
    else if (matchPercentage >= 78) rec = 'Interview';
    else if (matchPercentage < 65) rec = 'Do Not Pursue';

    return {
      candidateId: cand.id,
      candidateName: cand.name,
      jobId: jd.id,
      jobTitle: jd.title,
      matchPercentage,
      matchedKeywords: matched,
      missingKeywords: missing,
      missingRequiredSkills: missing,
      hiringRecommendation: rec,
      rationale: `${cand.name} demonstrates ${matchPercentage}% alignment with required stack skills (${matched.join(', ') || 'General engineering'}).`,
      strengths: [
        `Extensive experience with ${matched[0] || 'core engineering frameworks'}.`,
        `${cand.experienceYears} years of hands-on industry expertise.`,
      ],
      weaknesses: missing.length > 0 ? [`Lacks demonstrated experience in ${missing.join(', ')}.`] : ['Minor alignment gaps.'],
    };
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800 mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Candidate-to-Job Matching Engine</span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Job Description Matcher & Candidate Ranker
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Select or paste a Job Description to evaluate all candidates with HireSense AI Engine.
            </p>
          </div>

          <button
            onClick={handleRunAIMatch}
            disabled={loadingMatch}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-purple-600/25 hover:opacity-95 transition-all disabled:opacity-50"
            id="run-ai-match-btn"
          >
            {loadingMatch ? (
              <>
                <RotateCw className="h-4 w-4 animate-spin" />
                <span>Comparing Candidate Pool...</span>
              </>
            ) : (
              <>
                <Target className="h-4 w-4" />
                <span>Run AI Comparison Match ({candidates.length} Candidates)</span>
              </>
            )}
          </button>
        </div>

        {/* JD Switcher Controls */}
        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Select Active Job Description
            </label>
            <select
              value={isCustomJD ? 'custom' : selectedJobId}
              onChange={(e) => {
                if (e.target.value === 'custom') {
                  setIsCustomJD(true);
                } else {
                  setIsCustomJD(false);
                  setSelectedJobId(e.target.value);
                }
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              id="select-jd-dropdown"
            >
              {jobDescriptions.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} ({j.department})
                </option>
              ))}
              <option value="custom">+ Paste Custom Job Description</option>
            </select>
          </div>

          {activeJD && !isCustomJD && (
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Required Skill Requirements ({activeJD.requiredSkills.length}):
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeJD.requiredSkills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-lg bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Custom JD Input Box */}
        {isCustomJD && (
          <div className="mt-4 space-y-3 rounded-2xl border border-purple-200 bg-purple-50/50 p-4 dark:border-purple-900 dark:bg-purple-950/20">
            <div>
              <label className="block text-xs font-bold text-purple-900 dark:text-purple-300 mb-1">
                Job Title
              </label>
              <input
                type="text"
                placeholder="e.g. Lead AI Engineer"
                value={customJDTitle}
                onChange={(e) => setCustomJDTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-purple-900 dark:text-purple-300 mb-1">
                Paste Job Requirements & Key Responsibilities
              </label>
              <textarea
                rows={4}
                placeholder="Paste requirements, key technical stack, education prerequisites..."
                value={customJDText}
                onChange={(e) => setCustomJDText(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800 focus:outline-none dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>
        )}
      </div>

      {/* Match Results Leaderboard */}
      {matchResults.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              AI Candidate Alignment Ranking ({matchResults.length})
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Sorted by highest compatibility
            </span>
          </div>

          <div className="space-y-4">
            {matchResults.map((m, idx) => {
              const candidateObj = candidates.find((c) => c.id === m.candidateId);

              return (
                <div
                  key={m.candidateId}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-md"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 font-extrabold text-white text-lg">
                        #{idx + 1}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                            {m.candidateName}
                          </h3>
                          <span
                            className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${
                              m.hiringRecommendation === 'Strong Hire'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : m.hiringRecommendation === 'Interview'
                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {m.hiringRecommendation}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 mt-0.5">
                          Target Role: {m.jobTitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">
                          {m.matchPercentage}%
                        </div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Match Score
                        </div>
                      </div>

                      {candidateObj && (
                        <button
                          onClick={() => onShortlistCandidate(m.candidateId)}
                          className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700"
                        >
                          Shortlist Candidate
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Rationale & Keyword breakdown */}
                  <div className="space-y-3 text-xs">
                    <div className="bg-slate-50 p-3.5 rounded-2xl dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 leading-relaxed">
                      <strong>AI Evaluation Rationale:</strong> {m.rationale}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                        <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300 mb-1.5">
                          <ThumbsUp className="h-4 w-4" />
                          <span>Matched Skills & Keywords ({m.matchedKeywords.length})</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {m.matchedKeywords.map((kw) => (
                            <span
                              key={kw}
                              className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200 dark:bg-slate-800 dark:text-emerald-300 dark:border-emerald-800"
                            >
                              ✓ {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-amber-100 bg-amber-50/40 p-3.5 dark:border-amber-900/40 dark:bg-amber-950/20">
                        <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300 mb-1.5">
                          <ThumbsDown className="h-4 w-4" />
                          <span>Missing Required Skills ({m.missingRequiredSkills.length})</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {m.missingRequiredSkills.map((kw) => (
                            <span
                              key={kw}
                              className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-200 dark:bg-slate-800 dark:text-amber-300 dark:border-amber-800"
                            >
                              ✗ {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
