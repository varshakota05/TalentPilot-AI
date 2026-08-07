import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini Client with proper header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "20mb" }));

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      platform: "HireSense AI Enterprise Engine",
      geminiConfigured: !!process.env.GEMINI_API_KEY,
      timestamp: new Date().toISOString(),
    });
  });

  // API Route: AI Parse Resume using Gemini 3.6 Flash
  app.post("/api/gemini/parse-resume", async (req, res) => {
    try {
      const { resumeText, fileData, fileName, mimeType } = req.body;

      if (!resumeText && !fileData) {
        return res.status(400).json({ error: "Missing resume content or file payload." });
      }

      const prompt = `You are HireSense AI, an expert enterprise ATS (Applicant Tracking System) parser and senior recruiter auditor.
Parse the provided resume document and produce a highly detailed, accurate structured JSON JSON representation.

Key tasks:
1. Extract standard contact details, social URLs, summary statement, experience years.
2. Group skills into technical skills, soft skills, and general skills.
3. Extract education, experience history with achievements, projects, and certifications.
4. Calculate a strict, fair ATS score (0-100) based on readability, clear section headers, quantifiable achievements, impact action verbs, contact information, and tech skill representation.
5. Provide specific formatting scores, grammar suggestions, action verb audit, missing sections, missing high-value tech keywords, and actionable recommendations.

Resume Content/Text:
${resumeText || "Please inspect attached base64 document."}`;

      let contents: any = prompt;

      if (fileData && mimeType) {
        const cleanBase64 = fileData.replace(/^data:[^;]+;base64,/, "");
        contents = {
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: cleanBase64,
                mimeType: mimeType || "application/pdf",
              },
            },
          ],
        };
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction:
            "You are an enterprise Applicant Tracking System parsing engine. Extract accurate JSON candidate data and perform rigorous ATS quality evaluation.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Candidate Full Name" },
              email: { type: Type.STRING, description: "Email address" },
              phone: { type: Type.STRING, description: "Phone number" },
              location: { type: Type.STRING, description: "City and State or Country" },
              linkedIn: { type: Type.STRING, description: "LinkedIn Profile URL" },
              gitHub: { type: Type.STRING, description: "GitHub Profile URL" },
              summary: { type: Type.STRING, description: "Professional Summary" },
              appliedRole: { type: Type.STRING, description: "Target or recent Job Title" },
              experienceYears: { type: Type.NUMBER, description: "Total years of relevant experience" },
              skills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of all skills",
              },
              technicalSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of technical frameworks, languages, tools",
              },
              softSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Soft skills and leadership traits",
              },
              education: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    degree: { type: Type.STRING },
                    institution: { type: Type.STRING },
                    year: { type: Type.STRING },
                    gpa: { type: Type.STRING },
                  },
                },
              },
              experience: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    company: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    bullets: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                },
              },
              projects: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    tech: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    description: { type: Type.STRING },
                    link: { type: Type.STRING },
                  },
                },
              },
              certifications: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              atsAnalysis: {
                type: Type.OBJECT,
                properties: {
                  overallScore: { type: Type.NUMBER, description: "Overall score 0-100" },
                  resumeStrength: {
                    type: Type.STRING,
                    description: "Needs Improvement | Average | Strong | Exceptional",
                  },
                  formattingScore: { type: Type.NUMBER },
                  readabilityScore: { type: Type.NUMBER },
                  keywordMatchScore: { type: Type.NUMBER },
                  grammarSuggestions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  actionVerbsUsed: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  missingKeywords: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  missingSections: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  recommendations: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: [
                  "overallScore",
                  "resumeStrength",
                  "formattingScore",
                  "readabilityScore",
                  "grammarSuggestions",
                  "actionVerbsUsed",
                  "missingKeywords",
                  "recommendations",
                ],
              },
            },
            required: [
              "name",
              "email",
              "summary",
              "skills",
              "technicalSkills",
              "education",
              "experience",
              "atsAnalysis",
            ],
          },
        },
      });

      const parsedData = JSON.parse(response.text || "{}");
      return res.json({ success: true, data: parsedData });
    } catch (err: any) {
      console.error("Gemini Resume Parsing Error:", err);
      return res.status(500).json({
        success: false,
        error: err.message || "Failed to parse resume with AI.",
      });
    }
  });

  // API Route: AI Match Resume with Job Description
  app.post("/api/gemini/match-jd", async (req, res) => {
    try {
      const { candidate, jobDescription } = req.body;

      if (!candidate || !jobDescription) {
        return res.status(400).json({ error: "Candidate profile and Job Description required." });
      }

      const prompt = `Compare this candidate profile against the Job Description and determine fitness, skill overlaps, missing qualifications, and a hiring recommendation.

Candidate Profile:
- Name: ${candidate.name}
- Title: ${candidate.appliedRole || "Software Specialist"}
- Experience: ${candidate.experienceYears || 0} years
- Skills: ${JSON.stringify(candidate.skills || [])}
- Technical Skills: ${JSON.stringify(candidate.technicalSkills || [])}
- Summary: ${candidate.summary}
- Work Experience Highlights: ${JSON.stringify(candidate.experience || [])}

Job Description:
- Title: ${jobDescription.title}
- Department: ${jobDescription.department}
- Experience Required: ${jobDescription.experienceRequired}
- Required Skills: ${JSON.stringify(jobDescription.requiredSkills || [])}
- Preferred Skills: ${JSON.stringify(jobDescription.preferredSkills || [])}
- Key Responsibilities & Overview: ${jobDescription.description} ${JSON.stringify(
        jobDescription.responsibilities || []
      )}

Calculate:
1. matchPercentage (0 to 100): Weighted calculation based on required skills present, experience years alignment, and relevant project/work achievements.
2. matchedKeywords: Array of matching skills/terms.
3. missingKeywords: Key terms from JD missing in resume.
4. missingRequiredSkills: Crucial required skills the candidate lacks.
5. hiringRecommendation: One of "Strong Hire", "Interview", "Consider", "Do Not Pursue".
6. rationale: Detailed executive summary explanation of why this recommendation was made.
7. strengths: Top 3 candidate bullet strengths for this specific role.
8. weaknesses: Top 3 potential gaps or risk areas.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "You are an enterprise talent acquisition expert evaluating candidate-job alignment.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchPercentage: { type: Type.NUMBER },
              matchedKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              missingKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              missingRequiredSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              hiringRecommendation: {
                type: Type.STRING,
                description: "Strong Hire | Interview | Consider | Do Not Pursue",
              },
              rationale: { type: Type.STRING },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              weaknesses: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              "matchPercentage",
              "matchedKeywords",
              "missingKeywords",
              "missingRequiredSkills",
              "hiringRecommendation",
              "rationale",
              "strengths",
              "weaknesses",
            ],
          },
        },
      });

      const matchData = JSON.parse(response.text || "{}");
      return res.json({
        success: true,
        data: {
          candidateId: candidate.id,
          candidateName: candidate.name,
          jobId: jobDescription.id,
          jobTitle: jobDescription.title,
          ...matchData,
        },
      });
    } catch (err: any) {
      console.error("Gemini JD Match Error:", err);
      return res.status(500).json({
        success: false,
        error: err.message || "Failed to generate JD match with AI.",
      });
    }
  });

  // API Route: AI Generate Interview Questions
  app.post("/api/gemini/generate-questions", async (req, res) => {
    try {
      const { candidate, jobDescription } = req.body;

      if (!candidate) {
        return res.status(400).json({ error: "Candidate details required." });
      }

      const prompt = `Generate tailored interview questions for candidate ${candidate.name} (${candidate.appliedRole || "Engineering Specialist"}).

Candidate Experience Highlights:
- Skills: ${JSON.stringify(candidate.skills || [])}
- Technical Stack: ${JSON.stringify(candidate.technicalSkills || [])}
- Past Work: ${JSON.stringify(candidate.experience || [])}
${jobDescription ? `- Target Job Description: ${jobDescription.title} (${jobDescription.description})` : ""}

Generate:
1. 4 Technical Questions with topic, difficulty level ('Easy', 'Medium', 'Hard'), and concise ideal answer key for interviewers.
2. 3 HR / Cultural fit questions with focus area and key evaluation criteria.
3. 3 Behavioral questions structured around the STAR (Situation, Task, Action, Result) model.
4. A brief executive summary recommendation for the interviewer panel.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "You are a technical hiring manager preparing interview questions for senior talent acquisition.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              technicalQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    idealAnswerKey: { type: Type.STRING },
                    difficulty: { type: Type.STRING, description: "Easy | Medium | Hard" },
                    topic: { type: Type.STRING },
                  },
                  required: ["question", "idealAnswerKey", "difficulty", "topic"],
                },
              },
              hrQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    focusArea: { type: Type.STRING },
                    evaluationCriteria: { type: Type.STRING },
                  },
                  required: ["question", "focusArea", "evaluationCriteria"],
                },
              },
              behavioralQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    starGuidance: { type: Type.STRING },
                  },
                  required: ["question", "starGuidance"],
                },
              },
              summaryRecommendation: { type: Type.STRING },
            },
            required: [
              "technicalQuestions",
              "hrQuestions",
              "behavioralQuestions",
              "summaryRecommendation",
            ],
          },
        },
      });

      const questionsData = JSON.parse(response.text || "{}");
      return res.json({
        success: true,
        data: {
          candidateId: candidate.id,
          candidateName: candidate.name,
          jobTitle: jobDescription?.title || candidate.appliedRole,
          ...questionsData,
        },
      });
    } catch (err: any) {
      console.error("Gemini Interview Question Error:", err);
      return res.status(500).json({
        success: false,
        error: err.message || "Failed to generate interview questions.",
      });
    }
  });

  // API Route: AI Resume Optimization & Enhancer
  app.post("/api/gemini/improve-resume", async (req, res) => {
    try {
      const { candidate, targetRole } = req.body;

      if (!candidate) {
        return res.status(400).json({ error: "Candidate object is required." });
      }

      const prompt = `Act as an elite executive resume writer.
Analyze this candidate profile for the role of ${targetRole || candidate.appliedRole}:
${JSON.stringify(candidate)}

Provide:
1. 3 High-impact revised summary statements.
2. 5 Bullet point rewrites converting passive duties into metric-driven achievements using power action verbs (e.g. "Pioneered", "Spearheaded", "Optimized").
3. 5 High-value industry keywords to insert into the skill list.
4. Format & layout refinement tips to boost ATS scanning accuracy.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "You are a top-tier C-level executive resume strategist.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              improvedSummaries: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              bulletRewrites: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING },
                    enhanced: { type: Type.STRING },
                    reasoning: { type: Type.STRING },
                  },
                },
              },
              suggestedKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              layoutTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              "improvedSummaries",
              "bulletRewrites",
              "suggestedKeywords",
              "layoutTips",
            ],
          },
        },
      });

      const improvements = JSON.parse(response.text || "{}");
      return res.json({ success: true, data: improvements });
    } catch (err: any) {
      console.error("Gemini Resume Enhancer Error:", err);
      return res.status(500).json({
        success: false,
        error: err.message || "Failed to generate resume improvements.",
      });
    }
  });

  // Vite Middleware integration for dev/prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HireSense AI Enterprise Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
