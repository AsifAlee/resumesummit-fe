import { SECTIONS } from "./constants";
import { htmlToText, sectionComplete } from "./format";

/**
 * The ordered list of detail pages for a resume, built-in sections first.
 * Each `key` is its URL segment: a section id, or "custom-<id>" for a section the user added.
 */
export function detailSteps(resume) {
  return [
    ...SECTIONS.map((s) => ({
      key: s.id,
      label: s.label,
      complete: sectionComplete(resume.data, s.id),
    })),
    ...resume.data.custom.map((c) => ({
      key: `custom-${c.id}`,
      label: c.title || "Untitled section",
      complete: htmlToText(c.content).length > 0,
    })),
  ];
}

export function neighbours(resume, key) {
  const steps = detailSteps(resume);
  const i = steps.findIndex((s) => s.key === key);
  return {
    steps,
    index: i,
    prev: i > 0 ? steps[i - 1] : null,
    next: i >= 0 && i < steps.length - 1 ? steps[i + 1] : null,
  };
}
