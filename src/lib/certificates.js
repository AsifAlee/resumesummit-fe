import { escapeHtml, newId } from "./format";

/**
 * A certificates section is a custom section that also has `certificates`, a
 * list of { id, name, issuer, year }. Its `content` is written from that list,
 * so templates and the Word file can show it like any other custom section.
 */

/** Sections saved before certificates had their own form are known by name. */
export function isCertificatesSection(section) {
  return Array.isArray(section.certificates) || /^certific/i.test(section.title.trim());
}

export function newCertificate(name = "") {
  return { id: newId("cert"), name, issuer: "", year: "" };
}

/** The saved list, or one certificate per line of a section written as free text. */
export function certificatesOf(section) {
  if (section.certificates) return section.certificates;
  const doc = new DOMParser().parseFromString(section.content, "text/html");
  doc.querySelectorAll("br").forEach((br) => br.replaceWith(" "));
  return Array.from(doc.querySelectorAll("p"), (p) => p.textContent.trim())
    .filter(Boolean)
    .map(newCertificate);
}

/** Leaves out rows with nothing typed in them. */
export function filledCertificates(certificates) {
  return certificates.filter((c) => c.name.trim() || c.issuer.trim() || c.year.trim());
}

export function certificatesHtml(certificates) {
  if (!certificates.length) return "";
  const items = certificates.map((c) => {
    const name = c.name.trim() && `<strong>${escapeHtml(c.name.trim())}</strong>`;
    const rest = [c.issuer, c.year].map((v) => escapeHtml(v.trim()));
    return `<li><p>${[name, ...rest].filter(Boolean).join(", ")}</p></li>`;
  });
  return `<ul>${items.join("")}</ul>`;
}
