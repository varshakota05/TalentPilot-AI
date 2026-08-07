import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Brain,
  FileText,
  Target,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Star,
  Users,
  Building,
  Zap,
  Lock,
  Globe,
  Clock,
  Briefcase,
} from 'lucide-react';

interface LandingPageProps {
  onOpenAuth: () => void;
  onExploreDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenAuth, onExploreDemo }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does HireSense AI extract structured data from resumes?',
      a: 'HireSense AI utilizes multimodal document parsing combined with specialized Gemini LLM reasoning models to extract candidate contact info, experience timelines, impact metrics, and skills across PDF, Word (DOCX), and TXT formats with over 98.4% field accuracy.',
    },
    {
      q: 'Can HireSense AI analyze candidates against custom Job Descriptions?',
      a: 'Yes. Our JD Matcher benchmarks candidate skill profiles against your specific Job Descriptions, generating multi-dimensional fit scores, skill gap highlights, and candidate shortlists in seconds.',
    },
    {
      q: 'How are the AI Interview Questions generated?',
      a: 'The HireSense AI Engine evaluates both candidate experience history and target job requirements to generate tailored Technical Deep-Dives, HR Cultural Fit questions, and Interviewer Evaluation Scorecards with benchmark answers.',
    },
    {
      q: 'Is candidate data secure and compliant?',
      a: 'Absolutely. HireSense AI enforces SOC2 Type II compliance standards, enterprise-grade encryption at rest and in transit, and strictly isolated multi-tenant data storage.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white font-sans">
      {/* Top Banner Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white">HireSense</span>
              <span className="ml-1 rounded bg-blue-600/30 px-1.5 py-0.5 text-[10px] font-extrabold text-blue-400 border border-blue-500/30">
                AI
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#features" className="hover:text-blue-400 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-blue-400 transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="hover:text-blue-400 transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-blue-400 transition-colors">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onExploreDemo}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 transition-all"
            >
              <span>Instant Live Preview</span>
            </button>
            <button
              onClick={onOpenAuth}
              className="rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-blue-600/25 hover:opacity-95 transition-all"
            >
              Sign In to Workspace
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute top-1/3 right-10 -z-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[100px]" />

        <div className="mx-auto max-w-5xl px-6 text-center space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/40 px-4 py-1.5 text-xs font-bold text-blue-400 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            <span>Next-Gen Enterprise Talent Intelligence Platform</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
            Automate Resume Screening & Candidate Audits with{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Precision AI
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm md:text-base text-slate-400 leading-relaxed font-normal">
            HireSense AI transforms high-volume recruitment. Parse resumes with 98.4% accuracy, perform instant multi-dimensional ATS audits, score candidates against job descriptions, and generate customized interview kits.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onExploreDemo}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-xs font-extrabold text-white shadow-xl shadow-blue-600/30 hover:bg-blue-500 transition-all hover:scale-105"
            >
              <span>Launch Recruiter Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onOpenAuth}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 px-6 py-3.5 text-xs font-extrabold text-slate-300 hover:bg-slate-800 transition-all"
            >
              <span>Request Enterprise Sandbox</span>
            </button>
          </div>

          {/* Social Proof Numbers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-slate-800/80">
            <div>
              <div className="text-2xl md:text-3xl font-black text-white">50,000+</div>
              <div className="text-xs font-semibold text-slate-400 mt-1">Resumes Screened</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-blue-400">98.4%</div>
              <div className="text-xs font-semibold text-slate-400 mt-1">ATS Extraction Accuracy</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-indigo-400">4.2x</div>
              <div className="text-xs font-semibold text-slate-400 mt-1">Faster Time-to-Hire</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-purple-400">100%</div>
              <div className="text-xs font-semibold text-slate-400 mt-1">SOC2 Compliant</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Modules Section */}
      <section id="features" className="py-20 border-t border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-blue-400">
              Enterprise Feature Suite
            </h2>
            <p className="text-3xl font-black text-white">
              End-to-End AI Workspace for Talent Acquisition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6 space-y-4 hover:border-slate-700 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Automated Resume Parser & PDF Viewer</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Seamless PDF/Word extraction, skill taxonomy tagging, timeline mapping, and formatted side-by-side document previews.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6 space-y-4 hover:border-slate-700 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Job Description Matcher</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Benchmark candidate skill profiles directly against specific job openings with missing keyword breakdowns and fit scores.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6 space-y-4 hover:border-slate-700 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">AI Interview Question Studio</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Generate technical deep-dives, behavioral questions, and printable interviewer evaluation scorecards with rubrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 border-t border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-blue-400">
              Flexible Pricing
            </h2>
            <p className="text-3xl font-black text-white">
              Transparent Plans for Growing Teams & Enterprises
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">Starter Team</h3>
                <div className="mt-2 text-3xl font-black text-white">
                  $99 <span className="text-xs text-slate-400 font-normal">/ month</span>
                </div>
              </div>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Up to 500 Resumes / mo</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Full ATS Score Audit</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Standard Job Description Matcher</span>
                </li>
              </ul>
              <button
                onClick={onExploreDemo}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 py-2.5 text-xs font-bold text-white hover:bg-slate-700"
              >
                Start 14-Day Free Trial
              </button>
            </div>

            {/* Scale */}
            <div className="rounded-3xl border-2 border-blue-600 bg-slate-900/80 p-8 space-y-6 relative shadow-2xl shadow-blue-600/10">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-0.5 text-[10px] font-extrabold uppercase text-white">
                Most Popular
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Enterprise Scale</h3>
                <div className="mt-2 text-3xl font-black text-white">
                  $299 <span className="text-xs text-slate-400 font-normal">/ month</span>
                </div>
              </div>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Unlimited Resume Ingestion</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>AI Interview Question Studio & Scorecards</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Candidate Benchmarking & Comparison</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Advanced Operations Analytics Dashboard</span>
                </li>
              </ul>
              <button
                onClick={onExploreDemo}
                className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
              >
                Launch Enterprise Dashboard
              </button>
            </div>

            {/* Custom */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">Custom Agency</h3>
                <div className="mt-2 text-3xl font-black text-white">Custom</div>
              </div>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Dedicated Private LLM Engine</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Custom Workday & Greenhouse Integrations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>24/7 Priority SLA Support</span>
                </li>
              </ul>
              <button
                onClick={onOpenAuth}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 py-2.5 text-xs font-bold text-white hover:bg-slate-700"
              >
                Contact Sales Team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 border-t border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-4xl px-6 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-blue-400">
              Got Questions?
            </h2>
            <p className="text-3xl font-black text-white">Frequently Asked Questions</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-white hover:text-blue-400"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Footer Banner */}
      <section className="py-16 border-t border-slate-900 bg-gradient-to-b from-slate-950 to-blue-950/40">
        <div className="mx-auto max-w-5xl px-6 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Ready to Supercharge Your Talent Acquisition Pipeline?
          </h2>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto">
            Experience the full power of HireSense AI with zero commitment. Launch the pre-loaded live dashboard now.
          </p>
          <button
            onClick={onExploreDemo}
            className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-8 py-4 text-xs font-extrabold text-white shadow-xl shadow-blue-600/30 hover:bg-blue-500 transition-all hover:scale-105"
          >
            <span>Open HireSense AI Workspace</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <p>© 2026 HireSense AI Enterprise Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};
