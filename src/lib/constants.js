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

/** The one level that says nothing on its own, so it needs a degree name. */
export const OTHER_LEVEL = "Other";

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

/**
 * Education levels, grouped for the dropdown. `label` is what gets saved, and
 * what the resume shows when no degree name is typed. `also` lists the names
 * the same level goes by in different countries. `example` is a degree name.
 */
export const EDUCATION_LEVELS = [
  {
    group: "School",
    levels: [
      { label: "Primary school", also: "Elementary school" },
      { label: "Middle school", also: "Junior high, lower secondary" },
      { label: "Secondary school", also: "Matric, SSC, Class 10", example: "Matric, Science" },
      { label: "O Level", also: "GCSE, IGCSE" },
      { label: "Higher secondary", also: "Intermediate, HSC, FSc, Class 12", example: "FSc Pre-Engineering" },
      { label: "A Level", also: "AS and A2" },
      { label: "High school diploma", also: "Grade 12, US and Canada" },
      { label: "GED", also: "High school equivalency" },
      { label: "International Baccalaureate", also: "IB Diploma" },
    ],
  },
  {
    group: "College and vocational",
    levels: [
      { label: "Vocational certificate", also: "Trade school, ITI, TVET", example: "Certificate in Electrical Work" },
      { label: "Diploma", also: "Polytechnic, DAE, college diploma", example: "Diploma in Civil Engineering" },
      { label: "Higher diploma", also: "HND, advanced diploma", example: "HND Business" },
      { label: "Associate degree", also: "AA, AS, ADP, foundation degree", example: "AS Computer Science" },
    ],
  },
  {
    group: "University",
    levels: [
      { label: "Bachelor’s degree", also: "BA, BS, BSc, BCom, BBA", example: "BSc Computer Science" },
      { label: "Bachelor’s degree (Honours)", also: "BA (Hons), BSc (Hons)", example: "BSc (Hons) Computer Science" },
      { label: "Bachelor’s in engineering", also: "BE, BEng, BTech", example: "BTech Mechanical Engineering" },
      { label: "Postgraduate certificate", also: "Graduate certificate, PGCert", example: "PGCert Data Science" },
      { label: "Postgraduate diploma", also: "PGD, PGDip, PGDM", example: "PGD Marketing" },
      { label: "Master’s degree", also: "MA, MS, MSc, MCom, MTech", example: "MSc Computer Science" },
      { label: "MBA", also: "Executive MBA", example: "MBA Finance" },
      { label: "MPhil", also: "Master of Philosophy", example: "MPhil Economics" },
      { label: "Doctorate", also: "PhD, DPhil, EdD, DBA", example: "PhD Physics" },
    ],
  },
  {
    group: "Professional",
    levels: [
      { label: "Medical degree", also: "MBBS, MD, DO", example: "MBBS" },
      { label: "Dental degree", also: "BDS, DDS, DMD", example: "BDS" },
      { label: "Pharmacy degree", also: "PharmD, BPharm", example: "PharmD" },
      { label: "Nursing degree", also: "BSN, BScN, MSN", example: "BSN" },
      { label: "Law degree", also: "LLB, JD, LLM", example: "LLB" },
      { label: "Teaching degree", also: "BEd, MEd", example: "BEd" },
      { label: "Accounting qualification", also: "CA, ACCA, CPA, CMA", example: "ACCA" },
      { label: "Professional certificate", also: "Online course, bootcamp", example: "Certificate in Interaction Design" },
    ],
  },
  {
    group: "Something else",
    levels: [{ label: OTHER_LEVEL, also: "Type its name below" }],
  },
];

/**
 * How an education entry was graded. The score is saved in `gpa` and what it's
 * out of in `totalGpa`, whatever the type. Types without `total` have no second
 * field, and types with `text` take words rather than a number.
 */
export const GRADE_TYPES = [
  { id: "gpa", name: "GPA", label: "GPA", placeholder: "3.6", total: { label: "Out of (optional)", placeholder: "4.0" } },
  { id: "cgpa", name: "CGPA", label: "CGPA", placeholder: "3.6", total: { label: "Out of (optional)", placeholder: "4.0" } },
  { id: "marks", name: "Marks", label: "Marks obtained", placeholder: "985", total: { label: "Total marks", placeholder: "1100", required: true } },
  { id: "percentage", name: "Percentage", label: "Percentage", placeholder: "85" },
  { id: "grade", name: "Letter grade", label: "Letter grade", placeholder: "A+", text: true },
  { id: "division", name: "Division or class", label: "Division or class", placeholder: "First division", text: true },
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

/** Where visitors can send suggestions and questions. */
export const CONTACT = {
  email: "asifaly310@gmail.com",
  whatsapp: "+923336746215",
};
