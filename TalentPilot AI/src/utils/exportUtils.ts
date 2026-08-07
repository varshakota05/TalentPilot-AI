import { Candidate, JDMatchResult } from '../types';

export function exportCandidatesToCSV(candidates: Candidate[]) {
  const headers = [
    'ID',
    'Name',
    'Email',
    'Phone',
    'Applied Role',
    'ATS Score',
    'Status',
    'Experience (Years)',
    'Technical Skills',
    'Uploaded Date',
  ];

  const rows = candidates.map((c) => [
    c.id,
    `"${c.name.replace(/"/g, '""')}"`,
    `"${c.email}"`,
    `"${c.phone}"`,
    `"${c.appliedRole.replace(/"/g, '""')}"`,
    c.atsScore,
    c.status,
    c.experienceYears,
    `"${(c.technicalSkills || []).join(', ').replace(/"/g, '""')}"`,
    new Date(c.uploadedAt).toLocaleDateString(),
  ]);

  const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `HireSense_Candidates_Export_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function printInterviewScorecard(candidateName: string, jobTitle: string, questions: any) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const content = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Interview Scorecard - ${candidateName}</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; padding: 24px; color: #0f172a; line-height: 1.5; }
          .header { border-bottom: 2px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px; }
          h1 { margin: 0 0 6px 0; font-size: 24px; color: #1e293b; }
          .subtitle { color: #64748b; font-size: 14px; }
          .section-title { font-size: 18px; font-weight: 600; margin-top: 24px; color: #1e40af; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
          .q-card { background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px 16px; margin-bottom: 12px; border-radius: 6px; }
          .q-text { font-weight: 600; color: #0f172a; margin-bottom: 6px; }
          .answer-key { font-size: 13px; color: #475569; background: #ffffff; padding: 8px; border-radius: 4px; border-left: 3px solid #3b82f6; margin-top: 6px; }
          .rating-box { display: flex; gap: 12px; margin-top: 10px; font-size: 12px; color: #64748b; font-weight: 500; }
          .box { border: 1px dashed #cbd5e1; padding: 4px 10px; border-radius: 4px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>HireSense AI - Interview Assessment Scorecard</h1>
          <div class="subtitle">Candidate: <strong>${candidateName}</strong> | Position: <strong>${jobTitle}</strong> | Date: ${new Date().toLocaleDateString()}</div>
        </div>

        <div class="section-title">Technical Evaluation</div>
        ${
          questions?.technicalQuestions
            ?.map(
              (q: any, i: number) => `
          <div class="q-card">
            <div class="q-text">T${i + 1}. [${q.topic} - ${q.difficulty}] ${q.question}</div>
            <div class="answer-key"><strong>Ideal Answer Pointers:</strong> ${q.idealAnswerKey}</div>
            <div class="rating-box">
              <div class="box">[ ] 1 - Below Expectation</div>
              <div class="box">[ ] 2 - Meets Expectation</div>
              <div class="box">[ ] 3 - Exceeds Expectation</div>
            </div>
          </div>
        `
            )
            .join('') || ''
        }

        <div class="section-title">HR & Cultural Fit Evaluation</div>
        ${
          questions?.hrQuestions
            ?.map(
              (q: any, i: number) => `
          <div class="q-card">
            <div class="q-text">H${i + 1}. [Focus: ${q.focusArea}] ${q.question}</div>
            <div class="answer-key"><strong>Evaluation Criteria:</strong> ${q.evaluationCriteria}</div>
            <div class="rating-box">
              <div class="box">[ ] 1 - Poor</div>
              <div class="box">[ ] 2 - Acceptable</div>
              <div class="box">[ ] 3 - Excellent Fit</div>
            </div>
          </div>
        `
            )
            .join('') || ''
        }

        <div class="section-title">Hiring Decision & Feedback Notes</div>
        <div style="border: 1px solid #cbd5e1; height: 120px; border-radius: 6px; margin-top: 10px; padding: 10px; font-size: 12px; color: #94a3b8;">
          Interviewer Comments & Final Recommendation (Strong Hire / Hire / Reject)...
        </div>
      </body>
    </html>
  `;

  printWindow.document.write(content);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => printWindow.print(), 500);
}
