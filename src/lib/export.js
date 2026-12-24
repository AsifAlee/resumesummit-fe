import { formatJobDates, formatYears, htmlToText, location } from "./format";

const lastKey = (id) => `resumesummit.lastDownload.${id}`;

export function saveLastDownload(resumeId, record) {
  sessionStorage.setItem(lastKey(resumeId), JSON.stringify(record));
}

export function readLastDownload(resumeId) {
  try {
    const raw = sessionStorage.getItem(lastKey(resumeId));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Page sizes in CSS px (96 per inch). The sheet is laid out at 595 × 842. */
const PAPER = {
  a4: { css: "A4", w: 793.7, h: 1122.5 },
  letter: { css: "letter", w: 816, h: 1056 },
};

/**
 * Prints the pages inside "print-root" (full-size, sample-free sheets), one
 * per sheet of paper. In the browser's print dialog the user picks
 * "Save as PDF". When the backend exists, swap this for a server-rendered PDF.
 */
export function printSheet(paper, fileName) {
  const size = PAPER[paper];
  const scale = Math.min(size.w / 595, size.h / 842);
  const style = document.createElement("style");
  style.textContent = `
    @page { size: ${size.css}; margin: 0; }
    @media print {
      /* A hair under the paper height, so rounding can't add a blank page. */
      .print-page { width: ${size.w}px; height: ${size.h - 1}px; }
      .print-page > * {
        position: absolute !important;
        left: ${(size.w - 595 * scale) / 2}px;
        transform: scale(${scale});
        transform-origin: top left;
      }
    }`;
  document.head.appendChild(style);
  // Browsers use the document title as the suggested PDF file name.
  const prevTitle = document.title;
  document.title = fileName.replace(/\.pdf$/i, "");
  window.print();
  document.title = prevTitle;
  style.remove();
}

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Builds a Word-compatible (.doc, HTML-based) file from the resume data and
 * downloads it. Opens in Word, Pages and Google Docs as an editable document.
 */
export function downloadWord(resume, fileName) {
  const d = resume.data;
  const p = d.personal;
  const h2 = (t) =>
    `<h2 style="font-size:11pt;color:#14463a;border-bottom:1px solid #d2dbd6;margin:16pt 0 6pt;padding-bottom:2pt">${esc(t)}</h2>`;

  const parts = [
    `<h1 style="font-size:22pt;margin:0">${esc(p.fullName)}</h1>`,
    p.title ? `<p style="font-size:12pt;color:#14463a;margin:2pt 0 6pt">${esc(p.title)}</p>` : "",
    `<p style="font-size:9pt;color:#52625b">${[p.email, p.phone, location(p), p.website].filter(Boolean).map(esc).join(" &nbsp;|&nbsp; ")}</p>`,
  ];
  if (htmlToText(d.summary)) parts.push(h2("Summary"), d.summary);
  if (d.experience.length) {
    parts.push(h2("Experience"));
    for (const j of d.experience) {
      parts.push(
        `<p style="margin:8pt 0 0"><b>${esc(j.title)}${j.company ? `, ${esc(j.company)}` : ""}</b><br/><span style="color:#52625b;font-size:9pt">${esc(formatJobDates(j))}</span></p>`,
        j.description
      );
    }
  }
  if (d.education.length) {
    parts.push(h2("Education"));
    for (const e of d.education) {
      parts.push(
        `<p style="margin:6pt 0 0"><b>${esc(e.degree)}</b>, ${esc(e.school)} <span style="color:#52625b">${esc(formatYears(e.startYear, e.endYear))}</span></p>`
      );
    }
  }
  if (d.skills.length) parts.push(h2("Skills"), `<p>${d.skills.map(esc).join(", ")}</p>`);
  if (d.languages.length)
    parts.push(
      h2("Languages"),
      `<p>${d.languages.map((l) => esc(l.level ? `${l.name}, ${l.level.toLowerCase()}` : l.name)).join("; ")}</p>`
    );
  for (const c of d.custom) parts.push(h2(c.title), c.content);

  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(p.fullName)}</title></head><body style="font-family:Calibri,Arial,sans-serif;font-size:10.5pt;color:#14211c">${parts.join("")}</body></html>`;

  const blob = new Blob(["﻿", html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
