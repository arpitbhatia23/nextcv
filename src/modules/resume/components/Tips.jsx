"use client";

const tips = {
  education: [
    "Include marks or CGPA if they strengthen your profile.",
    "If you are a fresher, add your 10th, 12th, and graduation details.",
  ],
  experience: [
    "No work experience? Include internships, freelance work, or college projects.",
    "Start bullet points with action words like Built, Developed, or Managed.",
    "Highlight measurable results wherever possible.",
  ],
  skills: [
    "Include 5–6 relevant skills.",
    "Prioritize skills that match your target job.",
    "Avoid unrelated or overly basic skills.",
  ],
  projects: [
    "Projects are highly recommended if you lack work experience.",
    "For tech roles, showcase 2–3 strong projects.",
    "For non-tech roles, consider case studies, research, or relevant work.",
  ],
  certificate: [
    "Include certifications that strengthen your profile.",
    "Mention the course name, platform, and completion date.",
    "Prioritize certifications relevant to your target role.",
  ],
  review: [
    "Imported a resume? Verify your name, email, and phone number.",
    "Check spelling, grammar, dates, and contact details.",
    "Ensure your resume matches the job role and the PDF preview looks correct.",
  ],
};

const sectionTitles = {
  education: "Education tips",
  experience: "Experience tips",
  skills: "Skills tips",
  projects: "Project tips",
  certificate: "Certification tips",
  review: "Final review checklist",
};

export function Tips({ section }) {
  const sectionTips = tips[section] ?? [];
  const isReview = section === "review";

  return (
    <aside className="mt-8 text-[#24231F]">
      {isReview && (
        <div className="mb-7 border-l-2 border-[#24231F] pl-4 py-1">
          <p className="font-display text-xl leading-snug">One final check before downloading</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-[#777970]">
            Take a moment to review your personal details and resume content. Make sure everything
            is accurate and ready to share.
          </p>
        </div>
      )}

      <div>
        <div className="flex items-baseline justify-between gap-4 border-b border-[#DCD9D0] pb-3">
          <h3 className="font-display text-xl tracking-tight">
            {sectionTitles[section] ?? "Resume tips"}
          </h3>

          <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-[#8A8981]">
            {String(sectionTips.length).padStart(2, "0")} NOTES
          </span>
        </div>

        <div>
          {sectionTips.map((tip, index) => (
            <div
              key={`${section}-${index}`}
              className="grid grid-cols-[2rem_1fr] gap-3 border-b border-[#EAE8E0] py-4"
            >
              <span className="pt-0.5 font-mono text-[10px] tabular-nums text-[#96948B]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="text-[13px] leading-[1.75] text-[#5F6059]">{tip}</p>
            </div>
          ))}
        </div>

        {isReview && (
          <p className="mt-4 font-mono text-[10px] leading-5 tracking-[0.08em] text-[#8A8981]">
            REVIEW CAREFULLY · THEN DOWNLOAD YOUR RESUME
          </p>
        )}
      </div>
    </aside>
  );
}
