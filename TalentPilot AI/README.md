# HireSense AI — Intelligent Enterprise Recruitment & ATS Platform

![HireSense AI Banner](https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80)

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8.svg)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-lightgrey.svg)](https://expressjs.com/)
[![Google Gemini API](https://img.shields.io/badge/Google_Gemini-2.5_Flash-4285F4.svg)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📌 Executive Overview

**HireSense AI** is a commercial-grade, full-stack recruitment intelligence and Applicant Tracking System (ATS) platform. Built with React 19, TypeScript, Express, and Google Gemini AI API, HireSense AI automates high-volume hiring workflows—from automated multi-format resume parsing and deep ATS audit scoring to candidate-job description matching, AI interview question generation, and real-time hiring analytics.

---

## ✨ Key Enterprise Capabilities

### 📄 1. Automated Resume Parsing & Multi-Format Ingestion
- **Multi-Format Uploads**: Ingest PDF, DOCX, and TXT files, or paste raw candidate text directly.
- **Deep Extraction Engine**: Extracts contact information (email, phone, location, LinkedIn, GitHub), professional summaries, work experience timelines, project impact bullets, and education.
- **Formattable Resume Previewer**: Built-in document viewer with zoom controls, search highlighting, copy text, and print options.

### 📊 2. AI ATS Deep Audit & Match Engine
- **Multi-Dimensional ATS Scoring**: Evaluates candidate resumes across overall score, formatting compliance, readability metrics, and keyword density.
- **AI Confidence Gauge**: Generates confidence scores for extracted data and recommendations.
- **Strength Breakdown Matrix**: Evaluates candidates across Technical Core, System Architecture, AI/LLM Depth, and Impact Metrics.
- **Skill Gap & Missing Keywords Analysis**: Categorizes missing skills into Technical, Soft, and Domain gaps with actionable rewrite recommendations.

### 🎯 3. Smart Job Description (JD) Matcher
- **Job Position Benchmark Engine**: Matches candidates against specific job descriptions with detailed match breakdown (Skills Match, Experience Alignment, Industry Depth).
- **Shortlisting Automation**: Quick status updates directly from match insights.

### 🎙️ 4. AI Interview Question Studio & Scorecard Generator
- **Role-Specific Question Generation**: Generates customized Technical Deep-Dive, HR Cultural Fit, and System Design interview questions tailored to candidate resumes and target job positions.
- **Interviewer Scorecards**: Generates printable scorecards with evaluation rubrics and answer expectations.

### 📈 5. Operations Center & Real-Time Analytics Dashboard
- **Interactive Recruitment Funnel**: Tracks candidate progression across Sourced, Screened, Shortlisted, Interviewing, Offered, Hired, and Rejected pipeline stages.
- **Upcoming Interview Manager**: Displays scheduled interviews, interviewer assignments, meeting links, and candidate scorecards.
- **Technical Skill Dominance Matrix**: Visualizes talent pool skill distributions.
- **Enterprise Analytics View**: Comprehensive monthly candidate volume trends, score distributions, and time-to-hire metrics.

---

## 🛠️ Architecture & Tech Stack

### Frontend Architecture
- **Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 with custom dark/light theme support
- **UI Components**: Lucide React icons, custom accessible modals, slide-overs, and toast alert notifications
- **Build Tool**: Vite 6

### Backend Architecture
- **Server**: Express.js on Node.js
- **AI Engine**: Google Gemini API (`@google/genai` SDK with `gemini-2.5-flash`)
- **Compilation**: `esbuild` bundled CommonJS for seamless container cold-starts

---

## 📁 Repository Directory Structure

```text
/
├── index.html                  # Main Application HTML Entrypoint
├── metadata.json               # Applet Configuration Metadata
├── package.json                # System Dependencies & Build Scripts
├── server.ts                   # Express.js Server & Gemini API Routes
├── tsconfig.json               # TypeScript Compiler Configuration
├── vite.config.ts              # Vite Frontend Configuration
├── README.md                   # System Documentation
└── src/
    ├── App.tsx                 # Core Application Root & Global State Manager
    ├── main.tsx                # React DOM Client Mount
    ├── index.css               # Global Tailwind Imports & Base Styles
    ├── types.ts                # Shared TypeScript Data Interfaces
    ├── data/
    │   └── mockData.ts         # Enterprise Candidate & Job Position Datasets
    ├── utils/
    │   └── exportUtils.ts      # CSV Export & Scorecard Printing Helpers
    └── components/
        ├── Navbar.tsx          # Main Header, Role Switcher & Theme Selector
        ├── Sidebar.tsx         # Enterprise Navigation & System Health Widget
        ├── DashboardView.tsx   # Recruitment Operations Center & KPI Cards
        ├── ResumeManagementView.tsx # Resume Repository, Parser & Filter Engine
        ├── ResumePreviewModal.tsx   # PDF Document Viewer & Text Parser
        ├── CandidateDetailModal.tsx # Candidate Profile Inspection & ATS Audit
        ├── JDMatcherView.tsx   # Job Description Matcher Engine
        ├── AIInterviewStudio.tsx # AI Interview Kit & Scorecard Generator
        ├── AnalyticsView.tsx   # Monthly Hiring Metrics & Score Charts
        ├── SettingsView.tsx    # System Configuration & API Key Panel
        └── ToastContainer.tsx  # Floating Accessible Alert Toast System
```

---

## 🚀 Quickstart & Local Setup

### Prerequisites
- **Node.js**: v18 or higher
- **npm**: v9 or higher
- **Google Gemini API Key** (optional for live AI parsing; mock fallback included)

### Installation Steps

1. **Clone Repository**:
   ```bash
   git clone https://github.com/your-username/hiresense-ai.git
   cd hiresense-ai
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file at the root directory:
   ```env
   GEMINI_API_KEY="your-google-gemini-api-key"
   PORT=3000
   ```

4. **Launch Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your web browser.

5. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

---

## 🔮 Future Enhancements Roadmap

- 🔐 **OAuth 2.0 & Role-Based Access Control (RBAC)**: Support for Recruiter, Hiring Manager, and Interviewer permission scopes.
- 📅 **Calendar Integration**: Google Calendar & Microsoft Outlook two-way sync for interview scheduling.
- 🤖 **Live Voice AI Mock Interviews**: Real-time audio interaction with candidates using Gemini Live API.
- 🗄️ **Cloud Storage Integration**: Persistent Firestore / Cloud SQL database storage and Google Cloud Storage PDF document buckets.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
