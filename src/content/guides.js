/**
 * The guides, in the order they're listed. The text of each one is in
 * src/content/guides/<slug>.jsx. Change `updated` when a guide's text changes.
 * `searchTitle` is the title in search results and the browser tab: the words
 * people search for, in 45 characters or fewer so Google shows all of it.
 */
const UPDATED = "2026-12-29";

export const GUIDES = [
  {
    slug: "how-to-write-a-resume",
    title: "How to write a resume, section by section",
    searchTitle: "How to write a resume, section by section",
    description: "What goes in each part of the page, what to leave out, and the order that makes a first resume easiest to write.",
    published: UPDATED,
    updated: UPDATED,
    related: ["resume-bullet-points", "resume-summary-examples", "resume-length-and-format", "tailor-resume-to-job-ad"],
  },
  {
    slug: "resume-bullet-points",
    title: "Resume bullet points: from duties to results",
    searchTitle: "Resume bullet points, with rewritten examples",
    description: "How to turn “responsible for” into a line worth reading, including for jobs that never gave you a number to quote.",
    published: UPDATED,
    updated: UPDATED,
    related: ["tailor-resume-to-job-ad", "resume-summary-examples", "resume-skills-section", "how-to-write-a-resume"],
  },
  {
    slug: "resume-summary-examples",
    title: "How to write a resume summary, with eight examples",
    searchTitle: "Resume summary examples: 8 you can adapt",
    description: "A three-part pattern for the lines under your name, examples for different jobs and stages, and when to skip the summary.",
    published: UPDATED,
    updated: UPDATED,
    related: ["resume-bullet-points", "resume-skills-section", "career-gaps-on-a-resume", "resume-with-no-experience"],
  },
  {
    slug: "ats-friendly-resume",
    title: "What an ATS-friendly resume really needs",
    searchTitle: "ATS-friendly resume: format, test and tips",
    description: "What applicant tracking systems do with your file, which layouts cause trouble, and a two-minute test you can run yourself.",
    published: UPDATED,
    updated: UPDATED,
    related: ["resume-length-and-format", "tailor-resume-to-job-ad", "resume-skills-section", "how-to-write-a-resume"],
  },
  {
    slug: "resume-with-no-experience",
    title: "Writing a resume when you have no work experience",
    searchTitle: "How to write a resume with no experience",
    description: "What students and new graduates can put on the page: projects, coursework, volunteering and part-time work, written as evidence.",
    published: UPDATED,
    updated: UPDATED,
    related: ["resume-bullet-points", "resume-skills-section", "resume-length-and-format", "resume-summary-examples"],
  },
  {
    slug: "tailor-resume-to-job-ad",
    title: "How to tailor your resume to a job ad",
    searchTitle: "How to tailor your resume to a job ad",
    description: "A worked example: reading one advertisement closely, then changing five things on the page to match it honestly.",
    published: UPDATED,
    updated: UPDATED,
    related: ["ats-friendly-resume", "resume-bullet-points", "resume-skills-section", "resume-summary-examples"],
  },
  {
    slug: "resume-skills-section",
    title: "Which skills to put on a resume",
    searchTitle: "Which skills to put on a resume",
    description: "How to choose and group skills, how to show a level honestly, and why “hard-working” does nothing for you.",
    published: UPDATED,
    updated: UPDATED,
    related: ["tailor-resume-to-job-ad", "ats-friendly-resume", "resume-bullet-points", "resume-with-no-experience"],
  },
  {
    slug: "resume-length-and-format",
    title: "Resume length, file type and paper size",
    searchTitle: "Resume length and format: one page or two?",
    description: "One page or two, PDF or Word, A4 or US Letter, and how to trim a resume that runs a few lines over.",
    published: UPDATED,
    updated: "2027-01-02",
    related: ["cv-vs-resume", "ats-friendly-resume", "resume-photo-and-personal-details", "how-to-write-a-resume"],
  },
  {
    slug: "career-gaps-on-a-resume",
    title: "How to handle career gaps and short jobs",
    searchTitle: "How to explain career gaps on a resume",
    description: "Ways to show time away from work, layoffs, short contracts and a change of career without hiding anything.",
    published: UPDATED,
    updated: UPDATED,
    related: ["resume-summary-examples", "resume-bullet-points", "tailor-resume-to-job-ad", "how-to-write-a-resume"],
  },
  {
    slug: "resume-photo-and-personal-details",
    title: "Photo, age, address: which personal details belong on a resume",
    searchTitle: "Photo on a resume? What to include by country",
    description: "How expectations differ between countries, what to leave out almost everywhere, and how to choose a photo if you need one.",
    published: UPDATED,
    updated: UPDATED,
    related: ["cv-vs-resume", "resume-length-and-format", "how-to-write-a-resume", "ats-friendly-resume"],
  },
  {
    slug: "cv-vs-resume",
    title: "CV or resume: what’s the difference?",
    searchTitle: "CV vs resume: what’s the difference?",
    description: "When the two words mean the same thing, when they don’t, and which one to send in the US, UK, Pakistan, India and the Gulf.",
    published: "2027-01-02",
    updated: "2027-01-02",
    related: ["resume-length-and-format", "resume-photo-and-personal-details", "how-to-write-a-resume", "tailor-resume-to-job-ad"],
  },
];
