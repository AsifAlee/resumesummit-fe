import { OTHER_LEVEL } from "./constants";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function newId(prefix = "id") {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

/** "2023-03" → "Mar 2023" */
export function formatMonth(value) {
  if (!value) return "";
  const [y, m] = value.split("-");
  const idx = Number(m) - 1;
  if (!y || Number.isNaN(idx) || idx < 0 || idx > 11) return value;
  return `${MONTHS[idx]} ${y}`;
}

export function formatJobDates(job) {
  const start = formatMonth(job.startDate);
  const end = job.current ? "Present" : formatMonth(job.endDate);
  if (!start && !end) return "";
  return [start, end].filter(Boolean).join(" – ");
}

export function jobYears(job) {
  const s = job.startDate.slice(0, 4);
  const e = job.current ? "Now" : job.endDate.slice(0, 4);
  return [s, e].filter(Boolean).join(" – ");
}

export function formatYears(start, end) {
  return [start, end].filter(Boolean).join(" – ");
}

/** The name of an education entry: the degree as typed, or else its level. */
export function educationTitle({ degree, level }) {
  return degree?.trim() || (level && level !== OTHER_LEVEL ? level : "");
}

/** Entries saved before grading types existed have no `gradeType`, only a GPA. */
export function gradeTypeOf({ gradeType, gpa }) {
  return gradeType ?? (gpa ? "gpa" : "");
}

/** "GPA 3.6/4.0", "985/1100 marks", "85%", "Grade A+". Empty when there is no grade. */
export function formatGrade(entry) {
  const score = entry.gpa?.trim();
  if (!score) return "";
  const outOf = entry.totalGpa ? `${score}/${entry.totalGpa}` : score;
  switch (gradeTypeOf(entry)) {
    case "gpa":
      return `GPA ${outOf}`;
    case "cgpa":
      return `CGPA ${outOf}`;
    case "marks":
      return `${outOf} marks`;
    case "percentage":
      return `${score}%`;
    case "grade":
      return `Grade ${score}`;
    case "division":
      return score;
    default:
      return "";
  }
}

export function location(p) {
  return [p.city, p.country].filter(Boolean).join(", ");
}

export function initials(name) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "?"
  );
}

/** Make plain text safe to put inside HTML. */
export function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Strip tags so we can tell whether rich text has any words in it. */
export function htmlToText(html) {
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

export function relativeTime(iso, now = Date.now()) {
  const then = new Date(iso).getTime();
  const diff = Math.max(0, now - then);
  const min = Math.round(diff / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min} minute${min === 1 ? "" : "s"} ago`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.round(h / 24);
  if (d < 7) return `${d} day${d === 1 ? "" : "s"} ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
}

/** Which sections of a resume have something in them. */
export function sectionComplete(data, section) {
  switch (section) {
    case "personal":
      return Boolean(data.personal.fullName && data.personal.email);
    case "summary":
      return htmlToText(data.summary).length > 0;
    case "experience":
      return data.experience.length > 0;
    case "education":
      return data.education.length > 0;
    case "skills":
      return data.skills.length > 0;
    case "languages":
      return data.languages.length > 0;
  }
}

export function fileSlug(name) {
  return (
    name
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "Resume"
  );
}
