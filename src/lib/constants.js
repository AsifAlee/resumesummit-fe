/**
 * `photo` marks the templates that show the photo from Personal details.
 */
export const TEMPLATES = [
  { id: "margin", name: "Margin", description: "Section names on the left" },
  { id: "quarto", name: "Quarto", description: "Classic centred serif" },
  { id: "ledger", name: "Ledger", description: "Skills in a tinted sidebar" },
  { id: "broadside", name: "Broadside", description: "Big name on a bold band" },
  { id: "column", name: "Column", description: "Two columns, fits a lot" },
  { id: "plain", name: "Plain", description: "Safest for automated screening" },
  { id: "standard", name: "Standard", description: "Classic US layout, ATS-friendly" },
  { id: "folio", name: "Folio", description: "Centred header, ruled sections" },
  { id: "docket", name: "Docket", description: "Clean sans with bold skill labels" },
  { id: "portrait", name: "Portrait", description: "Photo in a bold sidebar", photo: true },
  { id: "cameo", name: "Cameo", description: "Centred photo and a timeline", photo: true },
  { id: "spotlight", name: "Spotlight", description: "Large photo beside your name", photo: true },
];

export const ACCENTS = [
  { id: "pine", label: "Pine", value: "var(--sheet-pine)" },
  { id: "blue", label: "Blue", value: "var(--accent-blue)" },
  { id: "plum", label: "Plum", value: "var(--accent-plum)" },
  { id: "rust", label: "Rust", value: "var(--accent-rust)" },
  { id: "ink", label: "Ink", value: "var(--sheet-ink)" },
];

export const TEXT_SIZES = [
  { id: "small", label: "Small", scale: 0.92 },
  { id: "medium", label: "Medium", scale: 1 },
  { id: "large", label: "Large", scale: 1.08 },
];

export const SECTIONS = [
  {
    id: "personal",
    label: "Personal details",
    description: "This goes at the top of your resume, so people know how to reach you.",
  },
  {
    id: "summary",
    label: "Summary",
    description: "Two or three sentences about who you are and what you’re good at.",
  },
  {
    id: "experience",
    label: "Experience",
    description: "Put your most recent job first.",
  },
  {
    id: "education",
    label: "Education",
    description: "Degrees, diplomas and certificates. Most recent first.",
  },
  {
    id: "skills",
    label: "Skills",
    description: "The tools and strengths you want a recruiter to notice.",
  },
  {
    id: "languages",
    label: "Languages",
    description: "Languages you speak, and how well.",
  },
];

/** A new resume starts by picking a template, then the details form, then the download. */
export const STEPS = [
  { id: "template", label: "Template" },
  { id: "details", label: "Details" },
  { id: "download", label: "Download" },
];

export const LANGUAGE_LEVELS = [
  "Native",
  "Fluent",
  "Professional",
  "Conversational",
  "Basic",
];

export const COUNTRIES = [
  "Pakistan",
  "India",
  "Bangladesh",
  "United Arab Emirates",
  "Saudi Arabia",
  "United Kingdom",
  "United States",
  "Canada",
  "Germany",
  "Australia",
  "Other",
];

export const CUSTOM_SECTION_SUGGESTIONS = [
  "Projects",
  "Certifications",
  "Volunteering",
  "Awards",
  "Interests",
];

/** A4 at 72dpi, the size the resume sheet is laid out at. */
export const SHEET_WIDTH = 595;
export const SHEET_HEIGHT = 842;
