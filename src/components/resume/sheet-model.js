import { htmlToText } from "@/lib/format";
import { SAMPLE_DATA } from "@/lib/sample";

/**
 * Turns the user's data into what the sheet shows. With `withSample`, any
 * empty field or section falls back to the sample resume so the layout reads
 * as a finished page while the user fills it in.
 *
 * Every value comes as { value, sample }: sample content is shown faded and
 * never downloaded. An empty photo with `sample` set means "show a placeholder".
 */
export function buildSheetModel(data, withSample) {
  const pick =(value, empty, sample) =>
    empty && withSample ? { value: sample, sample: true } : { value, sample: false };

  const p = data.personal;
  const sp = SAMPLE_DATA.personal;
  const personal = Object.fromEntries(
    Object.keys(sp).map((k) => [k, pick(p[k], !p[k], sp[k])])
  );

  // Location is one line: show the user's own parts, or the whole sample.
  const ownLocation = [p.city, p.country].filter(Boolean).join(", ");
  const location =
    ownLocation || !withSample
      ? { value: ownLocation, sample: false }
      : { value: `${sp.city}, ${sp.country}`, sample: true };

  return {
    personal,
    location,
    photo: { value: data.photo ?? "", sample: !data.photo && withSample },
    summary: pick(data.summary, htmlToText(data.summary) === "", SAMPLE_DATA.summary),
    experience: pick(data.experience, data.experience.length === 0, SAMPLE_DATA.experience),
    education: pick(data.education, data.education.length === 0, SAMPLE_DATA.education),
    skills: pick(data.skills, data.skills.length === 0, SAMPLE_DATA.skills),
    languages: pick(data.languages, data.languages.length === 0, SAMPLE_DATA.languages),
    custom: data.custom.filter((c) => c.title.trim() || htmlToText(c.content)),
  };
}

export function languageLine(langs) {
  return langs
    .map((l) => (l.level ? `${l.name}, ${l.level.toLowerCase()}` : l.name))
    .join("; ");
}

/** Whether a section has anything to show (sample content counts). */
export function has(v) {
  if (v.sample) return true;
  if (Array.isArray(v.value)) return v.value.length > 0;
  return htmlToText(String(v.value ?? "")).length > 0;
}
