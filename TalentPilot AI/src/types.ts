export type UserRole = 'recruiter' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  company: string;
  title: string;
  createdAt: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  gpa?: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  bullets: string[];
}

export interface ProjectItem {
  name: string;
  tech: string[];
  description: string;
  link?: string;
}

export interface ATSAnalysis {
  overallScore: number; // 0 - 100
  confidenceScore?: number; // 0 - 100 e.g. 94% confidence in parsing & match
  resumeStrength: 'Needs Improvement' | 'Average' | 'Strong' | 'Exceptional';
  formattingScore: number;
  readabilityScore: number;
  keywordMatchScore: number;
  grammarSuggestions: string[];
  actionVerbsUsed: string[];
  missingKeywords: string[];
  missingSections: string[];
  recommendations: string[];
  strengthBreakdown?: {
    category: string;
    score: number;
    status: 'Good' | 'Warning' | 'Critical';
    details: string;
  }[];
  missingSkillsAnalysis?: {
    technical: string[];
    soft: string[];
    domain: string[];
  };
}

export type CandidateStatus =
  | 'Sourced'
  | 'Screened'
  | 'Shortlisted'
  | 'Interviewing'
  | 'Offered'
  | 'Hired'
  | 'Rejected';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedIn?: string;
  gitHub?: string;
  summary: string;
  atsScore: number;
  status: CandidateStatus;
  appliedRole: string;
  experienceYears: number;
  skills: string[];
  technicalSkills: string[];
  softSkills: string[];
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certifications: string[];
  atsAnalysis: ATSAnalysis;
  uploadedAt: string;
  resumeFileName: string;
  rawText: string;
}

export interface JobDescription {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-Time' | 'Part-Time' | 'Contract' | 'Remote';
  experienceRequired: string;
  description: string;
  requiredSkills: string[];
  preferredSkills: string[];
  responsibilities: string[];
  status: 'Active' | 'Draft' | 'Closed';
  createdAt: string;
}

export type HiringRecommendation = 'Strong Hire' | 'Interview' | 'Consider' | 'Do Not Pursue';

export interface JDMatchResult {
  candidateId: string;
  candidateName: string;
  jobId: string;
  jobTitle: string;
  matchPercentage: number;
  confidenceScore?: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  missingRequiredSkills: string[];
  hiringRecommendation: HiringRecommendation;
  rationale: string;
  strengths: string[];
  weaknesses: string[];
}

export interface QuestionTechnical {
  question: string;
  idealAnswerKey: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
}

export interface QuestionHR {
  question: string;
  focusArea: string;
  evaluationCriteria: string;
}

export interface QuestionBehavioral {
  question: string;
  starGuidance: string;
}

export interface AIInterviewQuestions {
  candidateId: string;
  candidateName: string;
  jobTitle?: string;
  technicalQuestions: QuestionTechnical[];
  hrQuestions: QuestionHR[];
  behavioralQuestions: QuestionBehavioral[];
  summaryRecommendation: string;
}

export interface ActivityLog {
  id: string;
  type: 'upload' | 'match' | 'interview_gen' | 'status_change' | 'user_add';
  description: string;
  timestamp: string;
  user: string;
}

export interface UpcomingInterview {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateAvatar?: string;
  jobTitle: string;
  dateTime: string;
  interviewer: string;
  type: 'Technical Deep-Dive' | 'System Architecture' | 'Culture & HR' | 'Executive Round';
  status: 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled';
  meetingUrl?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

export interface SystemAnalytics {
  totalResumes: number;
  avgATSScore: number;
  shortlistedCount: number;
  interviewsScheduled: number;
  skillDistribution: { name: string; count: number }[];
  scoreTrends: { month: string; avgScore: number; uploads: number }[];
  experienceLevels: { level: string; count: number }[];
  pipelineFunnel: { stage: CandidateStatus; count: number }[];
  topMissingSkills: { skill: string; occurrences: number }[];
}
