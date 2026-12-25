import { Globe, Mail, MapPin, Phone, UserRound } from "lucide-react";
import * as React from "react";

import { isCertificatesSection } from "@/lib/certificates";
import { LANGUAGE_LEVELS } from "@/lib/constants";
import { educationTitle, formatGrade, formatJobDates, formatYears } from "@/lib/format";
import { cn } from "@/lib/utils";

import { has, languageLine } from "./sheet-model";
import { Faded, Mark, RichHtml } from "./sheet-parts";

/* ------------------------------------------------------------------ */
/* Shared bits                                                          */
/* ------------------------------------------------------------------ */

function ContactItems({ m, className }) {
  const items = [
    { key: "personal.email", v: m.personal.email },
    { key: "personal.phone", v: m.personal.phone },
    { key: "location", v: m.location, keys: ["personal.city", "personal.country"] },
    { key: "personal.website", v: m.personal.website },
  ].filter((i) => i.v.value);
  return (
    <>
      {items.map((i) => (
        <Faded as="p" key={i.key} sample={i.v.sample} className={className}>
          <Mark keys={i.keys ?? [i.key]}>{i.v.value}</Mark>
        </Faded>
      ))}
    </>
  );
}

/**
 * The skills form splits on commas, so "Frontend: React, Vue" arrives as
 * ["Frontend: React", "Vue"]. A labelled skill starts a new group, and the
 * skills after it stay in that group until the next label.
 */
function groupSkills(skills) {
  const groups = [];
  for (const skill of skills) {
    const labelled = /^([^:]+:)\s*(.*)$/.exec(skill);
    if (labelled) groups.push({ label: labelled[1], items: [labelled[2]].filter(Boolean) });
    else if (groups.length) groups[groups.length - 1].items.push(skill);
    else groups.push({ label: "", items: [skill] });
  }
  return groups;
}

function JobTitleLine({ job, sep = ", " }) {
  return (
    <>
      <Mark keys={[`experience.${job.id}.title`]}>{job.title}</Mark>
      {job.company ? (
        <>
          {sep}
          <Mark keys={[`experience.${job.id}.company`]}>{job.company}</Mark>
        </>
      ) : null}
    </>
  );
}

function JobDates({ job }) {
  return (
    <Mark keys={[`experience.${job.id}.startDate`, `experience.${job.id}.endDate`, `experience.${job.id}.current`]}>
      {formatJobDates(job)}
    </Mark>
  );
}

/* ------------------------------------------------------------------ */
/* Margin — section names in the left margin (Figma: Resume/Margin)     */
/* ------------------------------------------------------------------ */

function MarginRow({ label, children }) {
  return (
    <section className="flex w-full items-start gap-[22px] border-t border-line pt-3">
      <h2 className="w-[92px] shrink-0 text-[9.6px] leading-[1.48] font-semibold text-(--accent-c)">{label}</h2>
      <div className="min-w-0 flex-1">{children}</div>
    </section>
  );
}

function MarginTemplate({ m }) {
  return (
    <div className="flex h-full flex-col gap-[25px] px-11 pt-12 font-sheet text-ink">
      <header className="flex flex-col gap-[5px]">
        <Faded sample={m.personal.fullName.sample}>
          <h1 className="text-[30px] leading-[1.12] font-semibold tracking-[-0.75px]">
            <Mark keys={["personal.fullName"]}>{m.personal.fullName.value}</Mark>
          </h1>
        </Faded>
        <Faded as="p" sample={m.personal.title.sample} className="text-[13.9px] leading-[1.48] text-(--accent-c)">
          <Mark keys={["personal.title"]}>{m.personal.title.value}</Mark>
        </Faded>
        <div className="flex justify-between gap-2 pt-3 text-[9.1px] leading-[1.48] whitespace-nowrap text-muted-ink">
          <ContactItems m={m} />
        </div>
      </header>

      <Faded show={has(m.summary)} sample={m.summary.sample}>
        <MarginRow label="Summary">
          <RichHtml html={m.summary.value} focusKey="summary" className="text-[9.6px] leading-[1.58]" />
        </MarginRow>
      </Faded>

      <Faded show={has(m.experience)} sample={m.experience.sample}>
        <MarginRow label="Experience">
          <div className="flex flex-col gap-4">
            {m.experience.value.map((job) => (
              <div key={job.id} className="flex flex-col gap-[5px] leading-[1.48]">
                <div data-keep="next" className="flex items-start justify-between gap-3">
                  <p className="text-[10.2px] font-semibold"><JobTitleLine job={job} /></p>
                  <p className="shrink-0 text-[9.1px] text-muted-ink"><JobDates job={job} /></p>
                </div>
                <RichHtml html={job.description} focusKey={`experience.${job.id}.description`} className="text-[9.6px] leading-[1.48]" />
              </div>
            ))}
          </div>
        </MarginRow>
      </Faded>

      <Faded show={has(m.education)} sample={m.education.sample}>
        <MarginRow label="Education">
          <div className="flex flex-col gap-4 leading-[1.48]">
            {m.education.value.map((e) => (
              <Mark as="div" keep prefix={`education.${e.id}.`} key={e.id} className="flex flex-col gap-px">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[10.2px] font-semibold">{educationTitle(e)}</p>
                  <p className="shrink-0 text-[9.1px] text-muted-ink">{formatYears(e.startYear, e.endYear)}</p>
                </div>
                <p className="text-[9.6px] text-muted-ink">{[e.school, formatGrade(e)].filter(Boolean).join(", ")}</p>
              </Mark>
            ))}
          </div>
        </MarginRow>
      </Faded>

      <Faded show={has(m.skills)} sample={m.skills.sample}>
        <MarginRow label="Skills">
          <Mark as="p" keys={["skills"]} className="text-[9.6px] leading-[1.58]">{m.skills.value.join(", ")}</Mark>
        </MarginRow>
      </Faded>

      <Faded show={has(m.languages)} sample={m.languages.sample}>
        <MarginRow label="Languages">
          <Mark as="p" keys={["languages"]} className="text-[9.6px] leading-[1.48]">{languageLine(m.languages.value)}</Mark>
        </MarginRow>
      </Faded>

      {m.custom.map((c) => (
        <MarginRow key={c.id} label={c.title}>
          <RichHtml html={c.content} focusKey={`custom.${c.id}`} className="text-[9.6px] leading-[1.58]" />
        </MarginRow>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Quarto — classic centred serif                                       */
/* ------------------------------------------------------------------ */

function QuartoHeading({ children }) {
  return (
    <h2 className="mb-2 flex items-center gap-3 text-[10.5px] font-semibold tracking-wide text-(--accent-c)">
      <span className="h-px flex-1 bg-line" />
      {children}
      <span className="h-px flex-1 bg-line" />
    </h2>
  );
}

function QuartoTemplate({ m }) {
  const contact = [m.personal.email, m.personal.phone, m.location, m.personal.website].filter((v) => v.value);
  return (
    <div className="flex h-full flex-col gap-[18px] px-12 pt-12 font-sheet-serif text-ink">
      <header className="flex flex-col items-center gap-1 text-center">
        <Faded sample={m.personal.fullName.sample}>
          <h1 className="text-[28px] leading-[1.1] font-medium">
            <Mark keys={["personal.fullName"]}>{m.personal.fullName.value}</Mark>
          </h1>
        </Faded>
        <Faded as="p" sample={m.personal.title.sample} className="text-[12px] text-(--accent-c) italic">
          <Mark keys={["personal.title"]}>{m.personal.title.value}</Mark>
        </Faded>
        <p className="mt-1 flex flex-wrap justify-center gap-x-2 text-[9px] text-muted-ink">
          {contact.map((c, i) => (
            <Faded as="span" key={i} sample={c.sample}>
              {i > 0 && <span className="mr-2">·</span>}
              {c.value}
            </Faded>
          ))}
        </p>
      </header>

      <Faded show={has(m.summary)} sample={m.summary.sample}>
        <RichHtml html={m.summary.value} focusKey="summary" className="text-center text-[9.8px] leading-[1.6]" />
      </Faded>

      <Faded show={has(m.experience)} sample={m.experience.sample}>
        <QuartoHeading>Experience</QuartoHeading>
        <div className="flex flex-col gap-3">
          {m.experience.value.map((job) => (
            <div key={job.id} className="flex flex-col gap-1 leading-[1.48]">
              <div data-keep="next" className="flex items-baseline justify-between gap-3">
                <p className="text-[10.5px] font-semibold"><JobTitleLine job={job} sep=" — " /></p>
                <p className="shrink-0 text-[9px] text-muted-ink italic"><JobDates job={job} /></p>
              </div>
              <RichHtml html={job.description} focusKey={`experience.${job.id}.description`} className="text-[9.6px]" />
            </div>
          ))}
        </div>
      </Faded>

      <Faded show={has(m.education)} sample={m.education.sample}>
        <QuartoHeading>Education</QuartoHeading>
        <div className="flex flex-col gap-1.5">
          {m.education.value.map((e) => (
            <Mark as="div" keep prefix={`education.${e.id}.`} key={e.id} className="flex items-baseline justify-between gap-3 text-[9.6px]">
              <p><span className="font-semibold">{educationTitle(e)}</span>, {[e.school, formatGrade(e)].filter(Boolean).join(", ")}</p>
              <p className="shrink-0 text-[9px] text-muted-ink italic">{formatYears(e.startYear, e.endYear)}</p>
            </Mark>
          ))}
        </div>
      </Faded>

      <Faded show={has(m.skills)} sample={m.skills.sample}>
        <QuartoHeading>Skills</QuartoHeading>
        <Mark as="p" keys={["skills"]} className="block text-center text-[9.6px] leading-[1.58]">{m.skills.value.join(" · ")}</Mark>
      </Faded>

      <Faded show={has(m.languages)} sample={m.languages.sample}>
        <QuartoHeading>Languages</QuartoHeading>
        <Mark as="p" keys={["languages"]} className="block text-center text-[9.6px]">{languageLine(m.languages.value)}</Mark>
      </Faded>

      {m.custom.map((c) => (
        <div key={c.id}>
          <QuartoHeading>{c.title}</QuartoHeading>
          <RichHtml html={c.content} focusKey={`custom.${c.id}`} className="text-[9.6px] leading-[1.58]" />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Column / Ledger / Broadside share a two-column body                  */
/* ------------------------------------------------------------------ */

function SideHeading({ children, className }) {
  return <h2 className={cn("mb-1.5 text-[10.5px] font-semibold text-(--accent-c)", className)}>{children}</h2>;
}

function SideLists({ m, withContact = true }) {
  return (
    <div className="flex flex-col gap-4 text-[9px] leading-[1.6]">
      {withContact && (
        <div>
          <SideHeading>Contact</SideHeading>
          <div className="flex flex-col break-all">
            <ContactItems m={m} />
          </div>
        </div>
      )}
      <Faded show={has(m.skills)} sample={m.skills.sample}>
        <SideHeading>Skills</SideHeading>
        <Mark as="div" keys={["skills"]} className="flex flex-col">
          {m.skills.value.map((s, i) => <p key={i}>{s}</p>)}
        </Mark>
      </Faded>
      <Faded show={has(m.languages)} sample={m.languages.sample}>
        <SideHeading>Languages</SideHeading>
        <Mark as="div" keys={["languages"]} className="flex flex-col">
          {m.languages.value.map((l) => (
            <p key={l.id}>{l.name}{l.level ? `, ${l.level.toLowerCase()}` : ""}</p>
          ))}
        </Mark>
      </Faded>
    </div>
  );
}

function MainSections({ m, summary = true, headingClass }) {
  return (
    <div className="flex flex-col gap-4">
      {summary && (
        <Faded show={has(m.summary)} sample={m.summary.sample}>
          <SideHeading className={headingClass}>Profile</SideHeading>
          <RichHtml html={m.summary.value} focusKey="summary" className="text-[9.6px] leading-[1.58]" />
        </Faded>
      )}
      <Faded show={has(m.experience)} sample={m.experience.sample}>
        <SideHeading className={headingClass}>Experience</SideHeading>
        <div className="flex flex-col gap-3">
          {m.experience.value.map((job) => (
            <div key={job.id} className="flex flex-col gap-1 leading-[1.48]">
              <div data-keep="next">
                <p className="text-[10.2px] font-semibold">
                  <Mark keys={[`experience.${job.id}.title`]}>{job.title}</Mark>
                </p>
                <p className="text-[9px] text-muted-ink">
                  <Mark keys={[`experience.${job.id}.company`]}>{job.company}</Mark>
                  {job.company ? ", " : ""}
                  <JobDates job={job} />
                </p>
              </div>
              <RichHtml html={job.description} focusKey={`experience.${job.id}.description`} className="text-[9.4px]" />
            </div>
          ))}
        </div>
      </Faded>
      <Faded show={has(m.education)} sample={m.education.sample}>
        <SideHeading className={headingClass}>Education</SideHeading>
        <div className="flex flex-col gap-2 leading-[1.48]">
          {m.education.value.map((e) => (
            <Mark as="div" keep prefix={`education.${e.id}.`} key={e.id}>
              <p className="text-[10px] font-semibold">{educationTitle(e)}</p>
              <p className="text-[9px] text-muted-ink">
                {[e.school, formatYears(e.startYear, e.endYear), formatGrade(e)].filter(Boolean).join(", ")}
              </p>
            </Mark>
          ))}
        </div>
      </Faded>
      {m.custom.map((c) => (
        <div key={c.id}>
          <SideHeading className={headingClass}>{c.title}</SideHeading>
          <RichHtml html={c.content} focusKey={`custom.${c.id}`} className="text-[9.4px] leading-[1.58]" />
        </div>
      ))}
    </div>
  );
}

function NameBlock({ m, light = false, size = 26 }) {
  return (
    <div className="flex flex-col gap-1">
      <Faded sample={m.personal.fullName.sample}>
        <h1 className="leading-[1.1] font-semibold tracking-[-0.02em]" style={{ fontSize: size }}>
          <Mark keys={["personal.fullName"]}>{m.personal.fullName.value}</Mark>
        </h1>
      </Faded>
      <Faded as="p" sample={m.personal.title.sample} className={cn("text-[11.5px]", light ? "text-white/80" : "text-(--accent-c)")}>
        <Mark keys={["personal.title"]}>{m.personal.title.value}</Mark>
      </Faded>
    </div>
  );
}

function BroadsideTemplate({ m }) {
  return (
    <div className="flex h-full flex-col font-sheet text-ink">
      <header className="bg-(--accent-c) px-10 pt-9 pb-6 text-white [&_.bg-marker]:text-ink">
        <NameBlock m={m} light size={34} />
      </header>
      <div className="flex flex-1 gap-7 px-10 pt-6">
        <div className="min-w-0 flex-1">
          <MainSections m={m} />
        </div>
        <aside className="w-[130px] shrink-0">
          <SideLists m={m} />
        </aside>
      </div>
    </div>
  );
}

function LedgerTemplate({ m }) {
  return (
    <div className="flex h-full font-sheet text-ink">
      <aside className="flex w-[168px] shrink-0 flex-col gap-6 bg-[color-mix(in_srgb,var(--accent-c)_9%,white)] px-6 pt-12">
        <NameBlock m={m} size={20} />
        <SideLists m={m} />
      </aside>
      <div className="min-w-0 flex-1 px-8 pt-12">
        <MainSections m={m} />
      </div>
    </div>
  );
}

function ColumnTemplate({ m }) {
  return (
    <div className="flex h-full flex-col gap-6 px-10 pt-12 font-sheet text-ink">
      <header className="border-b border-line pb-4">
        <NameBlock m={m} size={24} />
      </header>
      <div className="flex gap-7">
        <aside className="w-[140px] shrink-0">
          <SideLists m={m} />
        </aside>
        <div className="min-w-0 flex-1">
          <MainSections m={m} headingClass="uppercase tracking-[0.08em] text-[9px]" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Plain — single column, safest for automated screening (ATS)          */
/* ------------------------------------------------------------------ */

function PlainHeading({ children }) {
  return (
    <h2 className="mb-1.5 border-b border-ink/70 pb-0.5 text-[10px] font-bold tracking-[0.06em] uppercase">
      {children}
    </h2>
  );
}

function PlainTemplate({ m }) {
  return (
    <div className="flex h-full flex-col gap-3.5 px-12 pt-11 font-sheet text-[9.6px] leading-[1.5] text-ink">
      <header>
        <Faded sample={m.personal.fullName.sample}>
          <h1 className="text-[22px] leading-tight font-bold">
            <Mark keys={["personal.fullName"]}>{m.personal.fullName.value}</Mark>
          </h1>
        </Faded>
        <Faded as="p" sample={m.personal.title.sample} className="text-[11px]">
          <Mark keys={["personal.title"]}>{m.personal.title.value}</Mark>
        </Faded>
        <p className="mt-1 text-[9px]">
          {[m.personal.email, m.personal.phone, m.location, m.personal.website]
            .filter((v) => v.value)
            .map((v, i) => (
              <Faded as="span" key={i} sample={v.sample}>
                {i > 0 ? " | " : ""}
                {v.value}
              </Faded>
            ))}
        </p>
      </header>
      <Faded show={has(m.summary)} sample={m.summary.sample}>
        <PlainHeading>Summary</PlainHeading>
        <RichHtml html={m.summary.value} focusKey="summary" />
      </Faded>
      <Faded show={has(m.experience)} sample={m.experience.sample}>
        <PlainHeading>Experience</PlainHeading>
        <div className="flex flex-col gap-2.5">
          {m.experience.value.map((job) => (
            <div key={job.id}>
              <div data-keep="next">
                <p className="font-bold"><JobTitleLine job={job} /></p>
                <p className="text-[9px]"><JobDates job={job} /></p>
              </div>
              <RichHtml html={job.description} focusKey={`experience.${job.id}.description`} className="mt-1" />
            </div>
          ))}
        </div>
      </Faded>
      <Faded show={has(m.education)} sample={m.education.sample}>
        <PlainHeading>Education</PlainHeading>
        {m.education.value.map((e) => (
          <Mark as="p" prefix={`education.${e.id}.`} key={e.id} className="block">
            <span className="font-bold">{educationTitle(e)}</span>, {e.school}
            {e.startYear || e.endYear ? `, ${formatYears(e.startYear, e.endYear)}` : ""}
            {formatGrade(e) ? `, ${formatGrade(e)}` : ""}
          </Mark>
        ))}
      </Faded>
      <Faded show={has(m.skills)} sample={m.skills.sample}>
        <PlainHeading>Skills</PlainHeading>
        <Mark as="p" keys={["skills"]} className="block">{m.skills.value.join(", ")}</Mark>
      </Faded>
      <Faded show={has(m.languages)} sample={m.languages.sample}>
        <PlainHeading>Languages</PlainHeading>
        <Mark as="p" keys={["languages"]} className="block">{languageLine(m.languages.value)}</Mark>
      </Faded>
      {m.custom.map((c) => (
        <div key={c.id}>
          <PlainHeading>{c.title}</PlainHeading>
          <RichHtml html={c.content} focusKey={`custom.${c.id}`} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Standard — the classic US reverse-chronological resume               */
/*                                                                      */
/* Built to read cleanly in applicant tracking systems: one column, no  */
/* icons or graphics, the usual section names, and text that comes out  */
/* of the PDF in reading order. Black only, so it ignores the accent.   */
/* ------------------------------------------------------------------ */

function StandardSection({ label, children }) {
  return (
    <section>
      {/* No letter-spacing: some PDF readers split spaced-out capitals into single letters. */}
      <h2 className="mb-[5px] border-b-[0.75px] border-black pb-[1.5px] text-[11px] leading-[1.25] font-bold uppercase">
        {label}
      </h2>
      {children}
    </section>
  );
}

/** Bold line with dates on the right, and an italic line under it. */
function StandardEntryHead({ lead, sub, dates }) {
  return (
    <>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-bold">{lead}</p>
        <p className="shrink-0">{dates}</p>
      </div>
      {sub ? <p className="italic">{sub}</p> : null}
    </>
  );
}

// The `!`s are needed to beat the unlayered .sheet-rt rules in globals.css. Ligatures are
// off so "fi" and "fl" stay two letters in the PDF's text.
function StandardTemplate({ m }) {
  const contact = [
    { v: m.location, keys: ["personal.city", "personal.country"] },
    { v: m.personal.phone, keys: ["personal.phone"] },
    { v: m.personal.email, keys: ["personal.email"] },
    { v: m.personal.website, keys: ["personal.website"] },
  ].filter((c) => c.v.value);

  return (
    <div className="flex h-full flex-col gap-[11px] px-[42px] pt-[38px] font-sheet-times text-[10.4px] leading-[1.32] text-black [font-variant-ligatures:none] [--bullet-indent:11px] [&_.sheet-rt_strong]:font-bold! [&_.sheet-rt_ul]:gap-[1.5px]! [&_.sheet-rt_ul]:pl-[8px]! [&_.sheet-rt_ul>li>p]:before:text-black!">
      <header className="flex flex-col items-center text-center">
        <Faded sample={m.personal.fullName.sample}>
          <h1 className="text-[21px] leading-[1.15] font-bold">
            <Mark keys={["personal.fullName"]}>{m.personal.fullName.value}</Mark>
          </h1>
        </Faded>
        <Faded as="p" sample={m.personal.title.sample} className="mt-[2px] text-[11px]">
          <Mark keys={["personal.title"]}>{m.personal.title.value}</Mark>
        </Faded>
        {/* Plain " | " text between items, and each item kept whole, so a wrapped line never starts with a bar. */}
        <p className="mt-[3px]">
          {contact.map((c, i) => (
            <React.Fragment key={c.keys[0]}>
              <Faded as="span" sample={c.v.sample} className="whitespace-nowrap">
                <Mark keys={c.keys}>{c.v.value}</Mark>
                {i < contact.length - 1 ? " |" : ""}
              </Faded>
              {i < contact.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
        </p>
      </header>

      <Faded show={has(m.summary)} sample={m.summary.sample}>
        <StandardSection label="Summary">
          <RichHtml html={m.summary.value} focusKey="summary" />
        </StandardSection>
      </Faded>

      <Faded show={has(m.experience)} sample={m.experience.sample}>
        <StandardSection label="Experience">
          <div className="flex flex-col gap-[8px]">
            {m.experience.value.map((job) => {
              const key = (field) => `experience.${job.id}.${field}`;
              return (
                <div key={job.id}>
                  <div data-keep="next" className="mb-[2px]">
                    <StandardEntryHead
                      lead={
                        job.title ? (
                          <Mark keys={[key("title")]}>{job.title}</Mark>
                        ) : (
                          <Mark keys={[key("company")]}>{job.company}</Mark>
                        )
                      }
                      sub={job.title && job.company ? <Mark keys={[key("company")]}>{job.company}</Mark> : null}
                      dates={<JobDates job={job} />}
                    />
                  </div>
                  <RichHtml html={job.description} focusKey={key("description")} />
                </div>
              );
            })}
          </div>
        </StandardSection>
      </Faded>

      <Faded show={has(m.education)} sample={m.education.sample}>
        <StandardSection label="Education">
          <div className="flex flex-col gap-[6px]">
            {m.education.value.map((e) => (
              <Mark as="div" keep prefix={`education.${e.id}.`} key={e.id}>
                <StandardEntryHead
                  lead={e.school || educationTitle(e)}
                  sub={[e.school && educationTitle(e), formatGrade(e)].filter(Boolean).join(", ")}
                  dates={formatYears(e.startYear, e.endYear)}
                />
              </Mark>
            ))}
          </div>
        </StandardSection>
      </Faded>

      <Faded show={has(m.skills)} sample={m.skills.sample}>
        <StandardSection label="Skills">
          <Mark as="div" keys={["skills"]} className="flex flex-col gap-[1.5px]">
            {groupSkills(m.skills.value).map((group, i) => (
              <p key={i}>
                {group.label && <span className="font-bold">{group.label} </span>}
                {group.items.join(", ")}
              </p>
            ))}
          </Mark>
        </StandardSection>
      </Faded>

      <Faded show={has(m.languages)} sample={m.languages.sample}>
        <StandardSection label="Languages">
          <Mark as="p" keys={["languages"]}>
            {m.languages.value.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(", ")}
          </Mark>
        </StandardSection>
      </Faded>

      {m.custom.map((c) => (
        <StandardSection key={c.id} label={c.title}>
          <RichHtml html={c.content} focusKey={`custom.${c.id}`} />
        </StandardSection>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Folio — centred header, accent headings with a full-width rule       */
/* ------------------------------------------------------------------ */

function FolioSection({ label, children }) {
  return (
    <section>
      <h2 className="mb-[5px] border-b-[1.25px] border-(--accent-c) pb-[2px] text-[9.6px] leading-[1.3] font-bold text-(--accent-c) uppercase">
        {label}
      </h2>
      {children}
    </section>
  );
}

function FolioSkills({ skills }) {
  return (
    <>
      {groupSkills(skills).map((line, i) => (
        <p key={i}>
          {line.label && <span className="font-bold text-(--accent-c)">{line.label} </span>}
          {line.items.join(", ")}
        </p>
      ))}
    </>
  );
}

/** Two columns, set like the education entries: name and year, then the issuer. */
function FolioCertificates({ section }) {
  return (
    <div data-keep className="grid grid-cols-2 gap-x-6 gap-y-[6px]">
      {section.certificates.map((c, i) => (
        <Mark as="div" keys={[`custom.${section.id}.${i}`]} key={c.id}>
          <div className="flex items-baseline justify-between gap-3 font-bold">
            <p className="min-w-0">{c.name}</p>
            <p className="shrink-0">{c.year}</p>
          </div>
          {c.issuer && <p className="italic">{c.issuer}</p>}
        </Mark>
      ))}
    </div>
  );
}

/** Two columns, each language joined to its level by a dotted leader. */
function FolioLanguages({ languages }) {
  return (
    <Mark as="div" keep keys={["languages"]} className="grid grid-cols-2 gap-x-6 gap-y-[2px]">
      {languages.map((l) => (
        <div key={l.id} className="flex items-baseline gap-[5px]">
          <p className="min-w-0 font-bold">{l.name}</p>
          {l.level && (
            <>
              <span aria-hidden className="min-w-3 flex-1 border-b border-dotted border-current opacity-40" />
              <p className="shrink-0 italic">{l.level}</p>
            </>
          )}
        </div>
      ))}
    </Mark>
  );
}

// The `!`s are needed to beat the unlayered .sheet-rt rules in globals.css.
function FolioTemplate({ m }) {
  const contact = [
    { v: m.personal.phone, keys: ["personal.phone"] },
    { v: m.personal.email, keys: ["personal.email"], link: true },
    { v: m.location, keys: ["personal.city", "personal.country"] },
    { v: m.personal.website, keys: ["personal.website"], link: true },
  ].filter((c) => c.v.value);
  // Certificates are short, so they sit in two columns, right after education.
  const certificates = m.custom.filter(isCertificatesSection);
  const others = m.custom.filter((c) => !isCertificatesSection(c));

  return (
    <div className="flex h-full flex-col gap-[13px] px-11 pt-9 font-sheet-calibri text-[9.6px] leading-[1.35] text-ink [&_.sheet-rt_strong]:font-bold! [&_.sheet-rt_ul]:gap-[2px]! [--bullet-indent:17px] [&_.sheet-rt_ul>li>p]:before:text-ink!">
      <header className="flex flex-col items-center gap-[3px] text-center">
        <Faded sample={m.personal.fullName.sample}>
          <h1 className="text-[15.5px] leading-[1.2] font-bold text-(--accent-c) uppercase">
            <Mark keys={["personal.fullName"]}>{m.personal.fullName.value}</Mark>
          </h1>
        </Faded>
        <Faded as="p" sample={m.personal.title.sample} className="uppercase">
          <Mark keys={["personal.title"]}>{m.personal.title.value}</Mark>
        </Faded>
        <p className="flex flex-wrap justify-center gap-x-1">
          {contact.map((c, i) => (
            <Faded as="span" key={c.keys[0]} sample={c.v.sample}>
              {i > 0 && <span className="mr-1">•</span>}
              <Mark keys={c.keys} className={cn(c.link && "text-(--accent-c) underline")}>{c.v.value}</Mark>
            </Faded>
          ))}
        </p>
      </header>

      <Faded show={has(m.summary)} sample={m.summary.sample}>
        <FolioSection label="Profile">
          <RichHtml html={m.summary.value} focusKey="summary" />
        </FolioSection>
      </Faded>

      <Faded show={has(m.experience)} sample={m.experience.sample}>
        <FolioSection label="Work experience">
          <div className="flex flex-col gap-[6px]">
            {m.experience.value.map((job) => (
              <div key={job.id}>
                <div data-keep="next" className="mb-[2px]">
                  <div className="flex items-baseline justify-between gap-3 font-bold">
                    <p><Mark keys={[`experience.${job.id}.company`]}>{job.company}</Mark></p>
                    <p className="shrink-0 uppercase"><JobDates job={job} /></p>
                  </div>
                  <p className="italic"><Mark keys={[`experience.${job.id}.title`]}>{job.title}</Mark></p>
                </div>
                <RichHtml html={job.description} focusKey={`experience.${job.id}.description`} />
              </div>
            ))}
          </div>
        </FolioSection>
      </Faded>

      <Faded show={has(m.education)} sample={m.education.sample}>
        <FolioSection label="Education">
          <div className="flex flex-col gap-[6px]">
            {m.education.value.map((e) => (
              <Mark as="div" keep prefix={`education.${e.id}.`} key={e.id}>
                <div className="flex items-baseline justify-between gap-3 font-bold">
                  <p>{educationTitle(e)}</p>
                  <p className="shrink-0">{formatYears(e.startYear, e.endYear)}</p>
                </div>
                <p className="italic">{[e.school, formatGrade(e)].filter(Boolean).join(", ")}</p>
              </Mark>
            ))}
          </div>
        </FolioSection>
      </Faded>

      {certificates.map((c) => (
        <FolioSection key={c.id} label={c.title}>
          {c.certificates ? (
            <FolioCertificates section={c} />
          ) : (
            <RichHtml html={c.content} focusKey={`custom.${c.id}`} className="columns-2 gap-6 [&_li]:break-inside-avoid [&_p]:break-inside-avoid" />
          )}
        </FolioSection>
      ))}

      <Faded show={has(m.skills)} sample={m.skills.sample}>
        <FolioSection label="Skills">
          <Mark as="div" keys={["skills"]}><FolioSkills skills={m.skills.value} /></Mark>
        </FolioSection>
      </Faded>

      <Faded show={has(m.languages)} sample={m.languages.sample}>
        <FolioSection label="Languages">
          <FolioLanguages languages={m.languages.value} />
        </FolioSection>
      </Faded>

      {others.map((c) => (
        <FolioSection key={c.id} label={c.title}>
          <RichHtml html={c.content} focusKey={`custom.${c.id}`} />
        </FolioSection>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Docket — left-aligned sans, hairline rules, labelled skill bullets   */
/* ------------------------------------------------------------------ */

function DocketSection({ label, faded, children }) {
  return (
    <section>
      <h2 className={cn("mb-[7px] border-b-[0.5px] border-ink/70 pb-[4px] text-[11px] leading-[1.3] font-bold tracking-[-0.01em] text-(--accent-c)", faded && "opacity-30")}>
        {label}
      </h2>
      {children}
    </section>
  );
}

/** "• Label : text", with wrapped lines hanging under the text. */
function DocketLine({ label, children }) {
  return (
    <div data-keep className="flex items-baseline pl-[5px]">
      <span className="w-[10px] shrink-0">•</span>
      {label && (
        <p className="mr-[3px] max-w-[45%] shrink-0">
          <span className="font-bold">{label}</span> :
        </p>
      )}
      <p className="min-w-0 flex-1">{children}</p>
    </div>
  );
}

// The `!`s are needed to beat the unlayered .sheet-rt rules in globals.css.
function DocketTemplate({ m }) {
  const contact = [
    { v: m.personal.title, keys: ["personal.title"] },
    { v: m.personal.email, keys: ["personal.email"] },
    { v: m.personal.phone, keys: ["personal.phone"] },
    { v: m.location, keys: ["personal.city", "personal.country"] },
    { v: m.personal.website, keys: ["personal.website"] },
  ].filter((c) => c.v.value);
  const showSkills = has(m.skills);
  const showLanguages = has(m.languages);

  return (
    <div className="flex h-full flex-col gap-[13px] px-[30px] pt-[34px] font-sheet-inter text-[9.2px] leading-[1.5] tracking-[0.025em] text-ink [--bullet-indent:8px] [&_.sheet-rt_strong]:font-bold! [&_.sheet-rt_ul]:gap-[2px]! [&_.sheet-rt_ul]:pl-[5px]! [&_.sheet-rt_ul]:font-sheet-manrope [&_.sheet-rt_ul]:tracking-normal [&_.sheet-rt_ul>li>p]:before:text-ink!">
      <header>
        <Faded sample={m.personal.fullName.sample}>
          <h1 className="text-[24px] leading-[1.2] font-semibold tracking-[-0.01em] text-(--accent-c)">
            <Mark keys={["personal.fullName"]}>{m.personal.fullName.value}</Mark>
          </h1>
        </Faded>
        <div className="mt-[7px] flex flex-wrap gap-y-[3px] leading-[1.3]">
          {contact.map((c, i) => (
            <Faded
              as="p"
              key={c.keys[0]}
              sample={c.v.sample}
              className={cn(i < contact.length - 1 && "mr-[7px] border-r-[0.5px] border-ink pr-[7px]")}
            >
              <Mark keys={c.keys}>{c.v.value}</Mark>
            </Faded>
          ))}
        </div>
        <Faded show={has(m.summary)} sample={m.summary.sample} className="mt-[6px] text-ink/85">
          <RichHtml html={m.summary.value} focusKey="summary" className="leading-[1.6]" />
        </Faded>
      </header>

      <Faded show={has(m.experience)} sample={m.experience.sample}>
        <DocketSection label="Work Experience">
          <div className="flex flex-col gap-[7px]">
            {m.experience.value.map((job) => (
              <div key={job.id}>
                <div data-keep="next" className="mb-[2px] flex flex-col gap-[2px]">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-bold"><Mark keys={[`experience.${job.id}.company`]}>{job.company}</Mark></p>
                    <p className="shrink-0"><JobDates job={job} /></p>
                  </div>
                  <p><Mark keys={[`experience.${job.id}.title`]}>{job.title}</Mark></p>
                </div>
                <RichHtml html={job.description} focusKey={`experience.${job.id}.description`} />
              </div>
            ))}
          </div>
        </DocketSection>
      </Faded>

      <Faded show={has(m.education)} sample={m.education.sample}>
        <DocketSection label="Education">
          <div className="flex flex-col gap-[7px]">
            {m.education.value.map((e) => (
              <Mark as="div" keep prefix={`education.${e.id}.`} key={e.id} className="flex flex-col gap-[2px]">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-bold">{e.school}</p>
                  <p className="shrink-0">{formatYears(e.startYear, e.endYear)}</p>
                </div>
                <p>{[educationTitle(e), formatGrade(e)].filter(Boolean).join(", ")}</p>
              </Mark>
            ))}
          </div>
        </DocketSection>
      </Faded>

      {(showSkills || showLanguages) && (
        <DocketSection
          label={!showLanguages ? "Skills" : !showSkills ? "Languages" : "Skills & Languages"}
          // Skills and languages fade separately, so the heading fades only when both are samples.
          faded={m.skills.sample && m.languages.sample}
        >
          <div className="flex flex-col gap-[5px]">
            <Faded show={showSkills} sample={m.skills.sample}>
              <Mark as="div" keys={["skills"]} className="flex flex-col gap-[5px]">
                {groupSkills(m.skills.value).map((group, i) => (
                  <DocketLine key={i} label={group.label.replace(/\s*:$/, "") || (showLanguages ? "Skills" : undefined)}>
                    {group.items.join(", ")}
                  </DocketLine>
                ))}
              </Mark>
            </Faded>
            <Faded show={showLanguages} sample={m.languages.sample}>
              <Mark as="div" keys={["languages"]}>
                <DocketLine label={showSkills ? "Languages" : undefined}>{languageLine(m.languages.value)}</DocketLine>
              </Mark>
            </Faded>
          </div>
        </DocketSection>
      )}

      {m.custom.map((c) => (
        <DocketSection key={c.id} label={c.title}>
          <RichHtml html={c.content} focusKey={`custom.${c.id}`} />
        </DocketSection>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Portrait / Cameo / Spotlight — templates with a photo                */
/*                                                                      */
/* Keep these free of positioned elements: browsers paint those last,   */
/* which scrambles the text order inside a PDF.                         */
/* ------------------------------------------------------------------ */

/** The user's photo, a placeholder while previewing, or nothing in a download. */
function Photo({ m, className }) {
  if (m.photo.value) {
    return <img src={m.photo.value} alt="" className={cn("block shrink-0 object-cover", className)} />;
  }
  if (!m.photo.sample) return null;
  return (
    <div className={cn("flex shrink-0 items-center justify-center bg-mist text-field", className)}>
      <UserRound className="size-2/5" strokeWidth={1.25} />
    </div>
  );
}

/** Skills as small rounded labels, under their group names if they have any. */
function SkillChips({ skills, chipClass, labelClass }) {
  return (
    <Mark as="div" keys={["skills"]} className="flex flex-col gap-2">
      {groupSkills(skills).map((group, i) => (
        <div key={i}>
          {group.label && (
            <p data-keep="next" className={cn("mb-1 font-semibold", labelClass)}>{group.label.replace(/:$/, "")}</p>
          )}
          <div className="flex flex-wrap items-start gap-1">
            {group.items.map((s, j) => (
              <p key={j} className={cn("rounded-full px-[7px] py-px text-[8.6px] leading-[1.5]", chipClass)}>{s}</p>
            ))}
          </div>
        </div>
      ))}
    </Mark>
  );
}

/** Each language with its level, and the level again as five dots. */
function LanguageDots({ m }) {
  return (
    <Mark as="div" keys={["languages"]} className="flex flex-col gap-1.5">
      {m.languages.value.map((l) => {
        const rank = LANGUAGE_LEVELS.indexOf(l.level);
        return (
          <div key={l.id} data-keep>
            <p>
              <span className="font-semibold">{l.name}</span>
              {l.level ? ` ${l.level}` : ""}
            </p>
            {rank >= 0 && (
              <div aria-hidden className="mt-[3px] flex gap-[3px]">
                {LANGUAGE_LEVELS.map((level, i) => (
                  <span
                    key={level}
                    className={cn("size-[5px] rounded-full bg-current", i >= LANGUAGE_LEVELS.length - rank && "opacity-30")}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </Mark>
  );
}

function PortraitHeading({ children }) {
  return (
    <h2 className="mb-2 border-b border-white/35 pb-1 text-[9.5px] font-semibold tracking-[0.1em] uppercase">{children}</h2>
  );
}

function PortraitTemplate({ m }) {
  // The main column comes first so a PDF's text starts with the name, and the grid
  // places the sidebar on its left. (Chrome prints a row-reverse flexbox backwards.)
  return (
    <div className="grid h-full grid-cols-[180px_minmax(0,1fr)] font-sheet text-ink">
      <div className="col-start-2 row-start-1 flex min-w-0 flex-col gap-5 px-8 pt-11">
        <NameBlock m={m} size={30} />
        <MainSections m={m} headingClass="border-b border-line pb-1 text-[9.5px] tracking-[0.1em] uppercase" />
      </div>
      <aside className="col-start-1 row-start-1 flex flex-col gap-5 bg-(--accent-c) px-6 pt-10 text-[9px] leading-[1.6] text-white [&_.bg-marker]:text-ink">
        <Photo m={m} className="mx-auto size-[116px] rounded-full border-[3px] border-white/90" />
        <div>
          <PortraitHeading>Contact</PortraitHeading>
          <div className="flex flex-col gap-1 wrap-anywhere">
            <ContactItems m={m} />
          </div>
        </div>
        <Faded show={has(m.skills)} sample={m.skills.sample}>
          <PortraitHeading>Skills</PortraitHeading>
          <SkillChips skills={m.skills.value} chipClass="bg-white/15" />
        </Faded>
        <Faded show={has(m.languages)} sample={m.languages.sample}>
          <PortraitHeading>Languages</PortraitHeading>
          <LanguageDots m={m} />
        </Faded>
      </aside>
    </div>
  );
}

function CameoSection({ label, children }) {
  return (
    <section>
      <h2 className="mb-2 text-center font-sheet-serif text-[13.5px] leading-[1.3] font-medium text-(--accent-c)">{label}</h2>
      {children}
    </section>
  );
}

function CameoTemplate({ m }) {
  const contact = [m.personal.email, m.personal.phone, m.location, m.personal.website].filter((v) => v.value);
  const showsPhoto = !!m.photo.value || m.photo.sample;
  return (
    <div className="flex h-full flex-col gap-[18px] font-sheet text-[9.6px] leading-[1.5] text-ink">
      <header className="flex flex-col items-center text-center">
        <div className={cn("w-full bg-(--accent-c)", showsPhoto ? "h-[84px]" : "h-[28px]")} />
        <Photo m={m} className="-mt-[58px] size-[116px] rounded-full border-[4px] border-paper" />
        <Faded sample={m.personal.fullName.sample} className="mt-3 px-12">
          <h1 className="font-sheet-serif text-[29px] leading-[1.1] font-medium">
            <Mark keys={["personal.fullName"]}>{m.personal.fullName.value}</Mark>
          </h1>
        </Faded>
        <Faded as="p" sample={m.personal.title.sample} className="mt-1.5 px-12 text-[9.5px] tracking-[0.06em] text-(--accent-c) uppercase">
          <Mark keys={["personal.title"]}>{m.personal.title.value}</Mark>
        </Faded>
        <p className="mt-2 flex flex-wrap justify-center gap-x-2 px-12 text-[9px] text-muted-ink">
          {contact.map((c, i) => (
            <Faded as="span" key={i} sample={c.sample}>
              {i > 0 && <span className="mr-2">·</span>}
              {c.value}
            </Faded>
          ))}
        </p>
      </header>

      <div className="flex flex-col gap-[18px] px-12">
        <Faded show={has(m.summary)} sample={m.summary.sample}>
          <RichHtml html={m.summary.value} focusKey="summary" className="text-center leading-[1.6]" />
        </Faded>

        <Faded show={has(m.experience)} sample={m.experience.sample}>
          <CameoSection label="Experience">
            <div className="flex flex-col gap-3">
              {m.experience.value.map((job) => (
                <div key={job.id} className="ml-[3px] border-l border-(--accent-c)/35 pl-[15px]">
                  <div data-keep="next" className="mb-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[10.4px] font-semibold">
                        {/* Sits on the timeline: pulled left by the padding plus half its own width. */}
                        <span aria-hidden className="mr-[12px] -ml-[19px] inline-block size-[7px] rounded-full bg-(--accent-c)" />
                        <Mark keys={[`experience.${job.id}.title`]}>{job.title}</Mark>
                      </p>
                      <p className="shrink-0 text-[9px] text-muted-ink"><JobDates job={job} /></p>
                    </div>
                    <p className="text-(--accent-c)">
                      <Mark keys={[`experience.${job.id}.company`]}>{job.company}</Mark>
                    </p>
                  </div>
                  <RichHtml html={job.description} focusKey={`experience.${job.id}.description`} />
                </div>
              ))}
            </div>
          </CameoSection>
        </Faded>

        <Faded show={has(m.education)} sample={m.education.sample}>
          <CameoSection label="Education">
            <div className="flex flex-col gap-1.5">
              {m.education.value.map((e) => (
                <Mark as="div" keep prefix={`education.${e.id}.`} key={e.id} className="flex items-baseline justify-between gap-3">
                  <p><span className="font-semibold">{educationTitle(e)}</span>, {[e.school, formatGrade(e)].filter(Boolean).join(", ")}</p>
                  <p className="shrink-0 text-[9px] text-muted-ink">{formatYears(e.startYear, e.endYear)}</p>
                </Mark>
              ))}
            </div>
          </CameoSection>
        </Faded>

        <Faded show={has(m.skills)} sample={m.skills.sample}>
          <CameoSection label="Skills">
            <SkillChips
              skills={m.skills.value}
              chipClass="bg-[color-mix(in_srgb,var(--accent-c)_10%,white)]"
              labelClass="text-(--accent-c)"
            />
          </CameoSection>
        </Faded>

        <Faded show={has(m.languages)} sample={m.languages.sample}>
          <CameoSection label="Languages">
            <Mark as="p" keys={["languages"]} className="block text-center">{languageLine(m.languages.value)}</Mark>
          </CameoSection>
        </Faded>

        {m.custom.map((c) => (
          <CameoSection key={c.id} label={c.title}>
            <RichHtml html={c.content} focusKey={`custom.${c.id}`} />
          </CameoSection>
        ))}
      </div>
    </div>
  );
}

function SpotlightTemplate({ m }) {
  const contact = [
    { Icon: Mail, v: m.personal.email, keys: ["personal.email"] },
    { Icon: Phone, v: m.personal.phone, keys: ["personal.phone"] },
    { Icon: MapPin, v: m.location, keys: ["personal.city", "personal.country"] },
    { Icon: Globe, v: m.personal.website, keys: ["personal.website"] },
  ].filter((c) => c.v.value);
  return (
    <div className="flex h-full flex-col gap-6 font-sheet text-ink">
      <header className="flex min-h-[184px] bg-[color-mix(in_srgb,var(--accent-c)_11%,white)]">
        <Photo m={m} className="h-[184px] w-[184px]" />
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-4 border-l-[6px] border-(--accent-c) py-6 pr-9 pl-7">
          <NameBlock m={m} size={34} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[9px] leading-[1.45]">
            {contact.map(({ Icon, v, keys }) => (
              <Faded key={keys[0]} sample={v.sample} className="flex min-w-0 items-start gap-1.5">
                <Icon aria-hidden className="mt-[1.5px] size-[10px] shrink-0 text-(--accent-c)" />
                <p className="min-w-0 wrap-anywhere"><Mark keys={keys}>{v.value}</Mark></p>
              </Faded>
            ))}
          </div>
        </div>
      </header>
      <div className="flex flex-1 gap-7 px-9">
        <div className="min-w-0 flex-1">
          <MainSections m={m} headingClass="border-l-[3px] border-(--accent-c) pl-2 text-[12px] leading-[1.15]" />
        </div>
        <aside className="flex w-[140px] shrink-0 flex-col gap-4 text-[9px] leading-[1.6]">
          <Faded show={has(m.skills)} sample={m.skills.sample}>
            <SideHeading className="border-l-[3px] border-(--accent-c) pl-2 text-[12px] leading-[1.15]">Skills</SideHeading>
            <SkillChips skills={m.skills.value} chipClass="bg-[color-mix(in_srgb,var(--accent-c)_11%,white)]" />
          </Faded>
          <Faded show={has(m.languages)} sample={m.languages.sample}>
            <SideHeading className="border-l-[3px] border-(--accent-c) pl-2 text-[12px] leading-[1.15]">Languages</SideHeading>
            <LanguageDots m={m} />
          </Faded>
        </aside>
      </div>
    </div>
  );
}

export const TEMPLATE_COMPONENTS = {
  margin: MarginTemplate,
  quarto: QuartoTemplate,
  ledger: LedgerTemplate,
  broadside: BroadsideTemplate,
  column: ColumnTemplate,
  plain: PlainTemplate,
  standard: StandardTemplate,
  folio: FolioTemplate,
  docket: DocketTemplate,
  portrait: PortraitTemplate,
  cameo: CameoTemplate,
  spotlight: SpotlightTemplate,
};
