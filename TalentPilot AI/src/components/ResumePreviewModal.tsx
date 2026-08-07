import React, { useState } from 'react';
import { Candidate } from '../types';
import {
  FileText,
  X,
  Printer,
  Download,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Award,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';

interface ResumePreviewModalProps {
  candidate: Candidate;
  onClose: () => void;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({ candidate, onClose }) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [viewMode, setViewMode] = useState<'formatted' | 'raw'>('formatted');
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyText = () => {
    navigator.clipboard.writeText(candidate.rawText || candidate.summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="flex h-full max-h-[92vh] w-full max-w-5xl flex-col rounded-3xl border border-slate-200 bg-slate-100 shadow-2xl dark:border-slate-800 dark:bg-slate-950 overflow-hidden">
        {/* Header toolbar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3.5 dark:border-slate-800 dark:bg-slate-900 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="resume-preview-title" className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {candidate.resumeFileName || `${candidate.name}_Resume.pdf`}
                </h3>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  ATS Verified
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {candidate.name} • {candidate.appliedRole}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setViewMode('formatted')}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                  viewMode === 'formatted'
                    ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Formatted PDF
              </button>
              <button
                onClick={() => setViewMode('raw')}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                  viewMode === 'raw'
                    ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Parsed Raw Text
              </button>
            </div>

            {/* Zoom controls */}
            {viewMode === 'formatted' && (
              <div className="hidden sm:flex items-center gap-1 rounded-xl bg-slate-100 px-2 py-1 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300">
                <button
                  onClick={() => setZoomLevel((z) => Math.max(75, z - 10))}
                  className="p-1 hover:text-blue-600"
                  aria-label="Zoom out document"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="w-12 text-center">{zoomLevel}%</span>
                <button
                  onClick={() => setZoomLevel((z) => Math.min(130, z + 10))}
                  className="p-1 hover:text-blue-600"
                  aria-label="Zoom in document"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              title="Copy text"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              <span className="hidden md:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              title="Print resume"
            >
              <Printer className="h-3.5 w-3.5 text-indigo-500" />
              <span className="hidden md:inline">Print</span>
            </button>

            <button
              onClick={onClose}
              className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* PDF / Document Canvas Viewer Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center bg-slate-200 dark:bg-slate-950">
          {viewMode === 'formatted' ? (
            <div
              style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
              className="w-full max-w-3xl bg-white p-8 sm:p-12 shadow-2xl rounded-xl border border-slate-300 dark:bg-slate-900 dark:border-slate-800 text-slate-900 dark:text-slate-100 transition-transform duration-150 font-sans"
            >
              {/* Document Header */}
              <div className="border-b-2 border-slate-900 dark:border-slate-100 pb-6 mb-6">
                <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                  {candidate.name}
                </h1>
                <p className="text-sm font-bold text-blue-600 dark:text-blue-400 mt-1">
                  {candidate.appliedRole} • {candidate.experienceYears} Years Experience
                </p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                    {candidate.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                    {candidate.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {candidate.location}
                  </span>
                  {candidate.linkedIn && (
                    <span className="flex items-center gap-1">
                      <Linkedin className="h-3.5 w-3.5 text-blue-500" />
                      LinkedIn Profile
                    </span>
                  )}
                  {candidate.gitHub && (
                    <span className="flex items-center gap-1">
                      <Github className="h-3.5 w-3.5 text-purple-500" />
                      GitHub Portfolio
                    </span>
                  )}
                </div>
              </div>

              {/* Summary */}
              <div className="mb-6">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                  Professional Summary
                </h2>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {candidate.summary}
                </p>
              </div>

              {/* Technical Skills */}
              <div className="mb-6">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                  Technical Core Competencies
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {candidate.technicalSkills.map((sk) => (
                    <span
                      key={sk}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="mb-6">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-slate-500" />
                  Work Experience
                </h2>

                <div className="space-y-4">
                  {candidate.experience.map((exp, idx) => (
                    <div key={idx} className="border-l-2 border-slate-200 pl-4 dark:border-slate-800">
                      <div className="flex items-baseline justify-between">
                        <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                          {exp.title}
                        </h3>
                        <span className="text-[11px] font-medium text-slate-400">{exp.duration}</span>
                      </div>
                      <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1.5">{exp.company}</p>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {exp.bullets.map((b, bi) => (
                          <li key={bi}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              {candidate.projects && candidate.projects.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
                    Featured Projects
                  </h2>
                  <div className="space-y-3">
                    {candidate.projects.map((p, pi) => (
                      <div key={pi} className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
                        <div className="font-bold text-xs text-slate-900 dark:text-white mb-0.5">{p.name}</div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mb-1.5">{p.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {p.tech.map((t) => (
                            <span key={t} className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education & Certifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-slate-500" />
                    Education
                  </h2>
                  {candidate.education.map((edu, ei) => (
                    <div key={ei} className="text-xs">
                      <div className="font-bold text-slate-900 dark:text-white">{edu.degree}</div>
                      <div className="text-slate-500">{edu.institution} ({edu.year})</div>
                      {edu.gpa && <div className="text-[10px] text-slate-400">GPA: {edu.gpa}</div>}
                    </div>
                  ))}
                </div>

                <div>
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-slate-500" />
                    Certifications
                  </h2>
                  <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {candidate.certifications.map((c, ci) => (
                      <li key={ci} className="flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-3xl rounded-xl border border-slate-800 bg-slate-900 p-6 font-mono text-xs text-slate-300 shadow-2xl overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {candidate.rawText || candidate.summary}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
