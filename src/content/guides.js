/**
 * The guides, in the order they're listed. The text of each one is in
 * src/content/guides/<slug>.jsx. Change `updated` when a guide's text changes.
 */
const UPDATED = "2026-12-29";

export const GUIDES = [
  {
    slug: "how-to-write-a-resume",
    title: "How to write a resume, section by section",
    description: "What goes in each part of the page, what to leave out, and the order that makes a first resume easiest to write.",
    updated: UPDATED,
    related: ["resume-bullet-points", "resume-summary-examples", "resume-length-and-format", "tailor-resume-to-job-ad"],
  },
  {
    slug: "resume-bullet-points",
    title: "Resume bullet points: from duties to results",
    description: "How to turn “responsible for” into a line worth reading, including for jobs that never gave you a number to quote.",
    updated: UPDATED,
    related: ["tailor-resume-to-job-ad", "resume-summary-examples", "resume-skills-section", "how-to-write-a-resume"],
  },
  {
    slug: "resume-summary-examples",
    title: "How to write a resume summary, with eight examples",
    description: "A three-part pattern for the lines under your name, examples for different jobs and stages, and when to skip the summary.",
    updated: UPDATED,
    related: ["resume-bullet-points", "resume-skills-section", "career-gaps-on-a-resume", "resume-with-no-experience"],
  },
  {
    slug: "ats-friendly-resume",
    title: "What an ATS-friendly resume really needs",
    description: "What applicant tracking systems do with your file, which layouts cause trouble, and a two-minute test you can run yourself.",
    updated: UPDATED,
    related: ["resume-length-and-format", "tailor-resume-to-job-ad", "resume-skills-section", "how-to-write-a-resume"],
  },
  {
    slug: "resume-with-no-experience",
    title: "Writing a resume when you have no work experience",
    description: "What students and new graduates can put on the page: projects, coursework, volunteering and part-time work, written as evidence.",
    updated: UPDATED,
    related: ["resume-bullet-points", "resume-skills-section", "resume-length-and-format", "resume-summary-examples"],
  },
  {
    slug: "tailor-resume-to-job-ad",
    title: "How to tailor your resume to a job ad",
    description: "A worked example: reading one advertisement closely, then changing five things on the page to match it honestly.",
    updated: UPDATED,
    related: ["ats-friendly-resume", "resume-bullet-points", "resume-skills-section", "resume-summary-examples"],
  },
  {
    slug: "resume-skills-section",
    title: "Which skills to put on a resume",
    description: "How to choose and group skills, how to show a level honestly, and why “hard-working” does nothing for you.",
    updated: UPDATED,
    related: ["tailor-resume-to-job-ad", "ats-friendly-resume", "resume-bullet-points", "resume-with-no-experience"],
  },
  {
    slug: "resume-length-and-format",
    title: "Resume length, file type and paper size",
    description: "One page or two, PDF or Word, A4 or US Letter, and how to trim a resume that runs a few lines over.",
    updated: UPDATED,
    related: ["ats-friendly-resume", "resume-photo-and-personal-details", "how-to-write-a-resume", "resume-bullet-points"],
  },
  {
    slug: "career-gaps-on-a-resume",
    title: "How to handle career gaps and short jobs",
    description: "Ways to show time away from work, layoffs, short contracts and a change of career without hiding anything.",
    updated: UPDATED,
    related: ["resume-summary-examples", "resume-bullet-points", "tailor-resume-to-job-ad", "how-to-write-a-resume"],
  },
  {
    slug: "resume-photo-and-personal-details",
    title: "Photo, age, address: which personal details belong on a resume",
    description: "How expectations differ between countries, what to leave out almost everywhere, and how to choose a photo if you need one.",
    updated: UPDATED,
    related: ["resume-length-and-format", "how-to-write-a-resume", "ats-friendly-resume", "resume-with-no-experience"],
  },
];
