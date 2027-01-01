import { TEMPLATES } from "@/lib/constants";

/**
 * What the /templates page says about each resume template. Names and the short
 * descriptions come from TEMPLATES in src/lib/constants.js. The pictures are
 * public/templates/<id>.jpg, made by scripts/template-images.mjs.
 */
const DETAILS = {
  plain: {
    heading: "Plain: a simple ATS resume template",
    layout: "One column",
    text: "Nothing sits beside the text, and every heading is a word that screening software looks for. Your name and contact details are at the top, then summary, experience, education, skills and languages. Choose it when you’re uploading a file to an application form and don’t know what will read it.",
    suits: "Online applications, large employers, job boards",
  },
  standard: {
    heading: "Standard: the classic US resume format",
    layout: "One column",
    text: "A traditional page in black serif type: centred name, ruled headings in capitals, dates lined up on the right. It has no icons or colour, so it prints well and reads in the right order when software pulls out the text.",
    suits: "Finance, law, government, US applications",
  },
  docket: {
    heading: "Docket: a clean, modern template",
    layout: "One column",
    text: "Left-aligned sans-serif type with the employer’s name first and your title under it. If you group your skills, such as “Languages: Python, SQL”, each label is set in bold, which helps when you have a long technical list.",
    suits: "Software, engineering, data and IT roles",
  },
  folio: {
    heading: "Folio: a compact professional template",
    layout: "One column, with short lists side by side",
    text: "A small centred header and full-width rules leave most of the page for your work. Languages and certificates are set in pairs, so they take up fewer lines. It suits people with several jobs to fit on one page.",
    suits: "Experienced professionals, long work histories",
  },
  quarto: {
    heading: "Quarto: an elegant serif template",
    layout: "One column",
    text: "Centred headings and bookish serif type give this one a quieter, more formal look. Your summary sits directly under your name without a heading, so it reads like an introduction.",
    suits: "Teaching, publishing, research, the arts",
  },
  margin: {
    heading: "Margin: a minimalist template",
    layout: "Section names on the left, text on the right",
    text: "Section names stand in the left margin and the text runs beside them, with plenty of white space. A reader can find Education or Skills at a glance. It takes more room than the others, so it works best with a shorter resume.",
    suits: "Early careers, design, short resumes",
  },
  ledger: {
    heading: "Ledger: a two-column template with a sidebar",
    layout: "Two columns",
    text: "Your name, contact details, skills and languages sit in a pale tinted sidebar, and your experience has the wide column to itself. Good when your skills matter as much as your job titles.",
    suits: "Marketing, administration, customer service",
  },
  broadside: {
    heading: "Broadside: a bold template with a colour header",
    layout: "Two columns under a colour band",
    text: "Your name is set large on a solid band of colour, with contact details and skills in a narrow column on the right. It’s easy to spot in a pile, and it works well when you’re emailing a person directly.",
    suits: "Creative work, sales, small companies",
  },
  column: {
    heading: "Column: a two-column template that fits a lot",
    layout: "Two columns",
    text: "Contact details, skills and languages go in a narrow left column with no tint behind them, which frees the wide one for experience. It fits the most on a page of any template here.",
    suits: "Detailed resumes that need to stay on one page",
  },
  portrait: {
    heading: "Portrait: a resume template with a photo",
    layout: "Two columns, photo in the sidebar",
    text: "A dark sidebar holds your photo, contact details, skills and language levels. The main column keeps your experience on a plain background, so it stays easy to read.",
    suits: "Hospitality, aviation, Gulf countries",
  },
  cameo: {
    heading: "Cameo: a photo template with a timeline",
    layout: "One column, round photo at the top",
    text: "A round photo sits above your name, and a fine line with a dot for each job turns your experience into a timeline. It shows steady progress from one role to the next.",
    suits: "Client-facing work, people with a steady career path",
  },
  spotlight: {
    heading: "Spotlight: a modern CV template with a large photo",
    layout: "Two columns, photo beside your name",
    text: "A tinted header gives your photo, name and contact details equal weight. Skills appear as small labels in a side column, with your language levels below them.",
    suits: "Media, events, retail, countries where photos are usual",
  },
};

const pick = (ids) => ids.map((id) => ({ ...TEMPLATES.find((t) => t.id === id), ...DETAILS[id] }));

export const TEMPLATE_GROUPS = [
  {
    id: "ats-friendly",
    title: "ATS-friendly resume templates",
    intro:
      "Applicant tracking systems read a page from top to bottom. These two have one column, standard headings and no graphics, so there’s little to get wrong. Start here for online applications.",
    templates: pick(["plain", "standard"]),
  },
  {
    id: "professional",
    title: "Professional and simple templates",
    intro: "Still mostly one column, with more character in the type. They suit most jobs and most readers.",
    templates: pick(["docket", "folio", "quarto", "margin"]),
  },
  {
    id: "two-column",
    title: "Two-column and modern templates",
    intro:
      "A second column makes room for skills beside your work history. Some screening software reads straight across the page, so these are better for a resume that goes to a person.",
    templates: pick(["ledger", "broadside", "column"]),
  },
  {
    id: "with-photo",
    title: "Resume and CV templates with a photo",
    intro:
      "A photo is common in the Gulf and parts of Europe, and best left out in the US, Canada, the UK and Australia. If you don’t add one, these templates close the gap.",
    templates: pick(["portrait", "cameo", "spotlight"]),
  },
];
