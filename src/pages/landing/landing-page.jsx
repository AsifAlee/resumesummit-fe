import * as React from "react";
import { Link } from "react-router";

import { Ridge } from "@/components/brand/summit";
import { GuideList } from "@/components/content/guide-list";
import { TextField } from "@/components/form/field";
import { GuestLink, SiteFooter, SiteHeader, useStartLink } from "@/components/layout/site-chrome";
import { ScaledSheet } from "@/components/resume/resume-sheet";
import { buttonVariants } from "@/components/ui/button";
import { EditorProvider, useEditor } from "@/context/editor-context";
import { GUIDES } from "@/content/guides";
import { ACCENTS, TEMPLATES } from "@/lib/constants";
import { saveDraftName } from "@/lib/draft-name";
import { SAMPLE_DATA } from "@/lib/sample";
import { usePageTitle } from "@/lib/use-page-title";
import { cn } from "@/lib/utils";

const HERO_DESIGN = { template: "broadside", accent: "pine", textSize: "medium" };
const FIRST_JOB = SAMPLE_DATA.experience[0];
const ACHIEVEMENT_KEY = `experience.${FIRST_JOB.id}.description.0`;

const STEPS = [
  {
    title: "Choose a template",
    text: "Pick the look you like. You can switch at any time, and your details carry over.",
  },
  {
    title: "Add your details",
    text: "Fill in one short section at a time. The page beside the form updates as you type.",
  },
  {
    title: "Download the page",
    text: "Save a PDF or a Word file, in A4 or US Letter.",
  },
];

const FEATURES = [
  {
    title: "Shows you where your words go",
    text: "A yellow marker sits on the line of the page you’re editing.",
  },
  {
    title: "Reads cleanly in screening software",
    text: "The Plain and Standard templates use one column and standard headings, which applicant tracking systems expect.",
  },
  {
    title: "Saves as you type",
    text: "Close the tab and come back later in the same browser. Your resume will be as you left it.",
  },
  {
    title: "Checks the page before you send it",
    text: "It points out a missing phone number, jobs without dates, or a resume that runs past two pages.",
  },
  {
    title: "Changes size when you need the room",
    text: "Three text sizes work with every template, so a crowded page can still fit.",
  },
  {
    title: "Includes a photo only if you want one",
    text: `${TEMPLATES.filter((t) => t.photo).length} templates have room for a photo. The rest leave it out.`,
  },
];

const HOME_GUIDES = ["how-to-write-a-resume", "resume-bullet-points", "ats-friendly-resume", "resume-with-no-experience"];

const QUESTIONS = [
  {
    q: "Is it really free?",
    a: "Yes. Every template and both file types are free, and there is no paid plan. Ads on this page and on the guides pay for the site. There are none in the editor, and nothing is added to your resume.",
  },
  {
    q: "Do I need an account?",
    a: "No. Continue as a guest and your resumes are kept in the browser you’re using. An account saves them online, so you can open them on another device. If you make one later, the resumes you made as a guest move into it.",
  },
  {
    q: "Should I download a PDF or a Word file?",
    a: "Send the PDF unless the employer asks for Word. The PDF keeps the template exactly as you see it. The Word file is a simpler, single-column version of the same details, meant for editing or for recruiters who ask for one.",
  },
  {
    q: "Which template should I choose?",
    a: "For online applications, start with Plain or Standard: one column, standard headings and no sidebar. Column fits the most on a page. Portrait, Cameo and Spotlight have room for a photo, which some countries expect and others advise against.",
  },
  {
    q: "Can I use it to make a CV?",
    a: (
      <>
        Yes. In the UK, Pakistan, India, the Gulf and much of Europe, a CV is the same one or two page document that
        Americans call a resume, and every template works for both. The guide to{" "}
        <a href="/guides/cv-vs-resume" className="font-medium text-pine underline underline-offset-3 hover:no-underline">
          CVs and resumes
        </a>{" "}
        explains when they differ.
      </>
    ),
  },
  {
    q: "Will it write my resume for me?",
    a: "No. The words are yours. The form asks for one section at a time and shows where each line lands on the page, and the guides explain what to put in each section, with examples.",
  },
  {
    q: "Can I keep more than one version?",
    a: "Yes. You can keep several resumes side by side, for example one for each kind of job you apply for, and give each its own template.",
  },
];

/** The public home page. Signed-in visitors get a link back to their resumes. */
export default function LandingPage() {
  usePageTitle(null);
  const cta = useStartLink();

  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <SiteHeader home />
      <main className="flex-1">
        <EditorProvider initialFocused={ACHIEVEMENT_KEY}>
          <Hero cta={cta} />
        </EditorProvider>
        <HowItWorks />
        <TemplateGallery cta={cta} />
        <Features />
        <GuidesTeaser />
        <Questions />
        <ClosingCta cta={cta} />
      </main>
      <SiteFooter />
    </div>
  );
}

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The sample resume with whatever the visitor has typed put in its place. */
function withDraft({ name, title, achievement }) {
  const description = achievement.trim()
    ? FIRST_JOB.description.replace(/<li>.*?<\/li>/s, () => `<li><p>${escapeHtml(achievement)}</p></li>`)
    : FIRST_JOB.description;
  return {
    ...SAMPLE_DATA,
    personal: {
      ...SAMPLE_DATA.personal,
      fullName: name.trim() || SAMPLE_DATA.personal.fullName,
      title: title.trim() || SAMPLE_DATA.personal.title,
    },
    experience: [{ ...FIRST_JOB, description }, ...SAMPLE_DATA.experience.slice(1)],
  };
}

/** A small working version of the product: type here, and the page over the ridge changes. */
function Hero({ cta }) {
  const { setFocused } = useEditor();
  const [draft, setDraft] = React.useState({ name: "", title: "", achievement: "" });
  const data = React.useMemo(() => withDraft(draft), [draft]);

  const field = (key, focusKey) => ({
    id: `try-${key}`,
    value: draft[key],
    autoComplete: "off",
    onFocus: () => setFocused(focusKey),
    onChange: (e) => setDraft((d) => ({ ...d, [key]: e.target.value })),
  });

  return (
    <section className="relative overflow-hidden bg-sky">
      <Ridge layer="back" />
      <div className="relative mx-auto grid max-w-[1280px] gap-x-14 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:pt-12">
        <div className="relative z-10 lg:pb-28">
          <h1>
            <span className="mb-4 block text-lg font-semibold text-pine">Free resume and CV builder</span>{" "}
            <span className="display-title block">Fill in the form. Watch the page take shape.</span>
          </h1>
          <p className="mt-6 max-w-[34em] text-lg leading-relaxed">
            ResumeSummit is a free resume builder. Try it here: what you type appears on the page, set in one
            of {TEMPLATES.length} templates and ready to download as a PDF or Word file.
          </p>

          {/* On phones the page sits right above the form, so it's in view while typing. */}
          <div aria-hidden className="mt-8 h-[190px] overflow-hidden sm:hidden">
            <ScaledSheet data={data} design={HERO_DESIGN} />
          </div>
          <div className="flex max-w-[560px] flex-col gap-4 rounded-control bg-paper p-5 shadow-sheet max-sm:relative max-sm:rounded-t-none sm:mt-8 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Your name"
                placeholder={SAMPLE_DATA.personal.fullName}
                maxLength={32}
                {...field("name", "personal.fullName")}
              />
              <TextField
                label="Job title"
                placeholder={SAMPLE_DATA.personal.title}
                maxLength={48}
                {...field("title", "personal.title")}
              />
            </div>
            <TextField
              label="Something you did well"
              placeholder="Cut the time to book from six minutes to two"
              maxLength={140}
              {...field("achievement", ACHIEVEMENT_KEY)}
            />
            <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                to={cta.to}
                onClick={() => saveDraftName(draft.name.trim())}
                className={buttonVariants({ variant: "sign", className: "w-fit pl-6" })}
              >
                {cta.label}
              </Link>
              {/* The header has no room for this on phones. */}
              <GuestLink className="py-2 text-pine sm:hidden" />
            </div>
          </div>
        </div>

        <div aria-hidden className="relative h-[190px] sm:mt-10 sm:h-[620px] lg:mt-0 lg:h-auto">
          <div className="absolute inset-x-0 top-0 mx-auto max-w-[480px] max-sm:hidden lg:top-6">
            <ScaledSheet data={data} design={HERO_DESIGN} className="sheet-rise" />
          </div>
        </div>
      </div>
      <Ridge layer="front" />
    </section>
  );
}

/** Carries on from the ridge: three steps, each one higher than the last. */
function HowItWorks() {
  const rise = ["md:mt-32", "md:mt-16", ""];
  return (
    <section id="how-it-works" className="scroll-mt-[72px] bg-pine px-5 pt-12 text-on-pine sm:px-8 lg:pt-16">
      <div className="mx-auto max-w-[1280px]">
        <h2 className="section-title md:-mb-10 md:max-w-[8em]">Three steps to a finished resume</h2>
        <ol className="mt-10 grid md:mt-0 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={cn("border-t-2 border-white/45 pt-5 pb-10 md:border-l-2 md:px-6 md:pb-20", rise[i])}
            >
              <h3 className="font-heading text-[28px] leading-tight font-semibold">
                <span className="mr-2.5 text-sign">{i + 1}</span>
                {s.title}
              </h3>
              <p className="mt-2 max-w-[24em] text-[17px] leading-relaxed text-white/85">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TemplateGallery({ cta }) {
  const [accent, setAccent] = React.useState("pine");
  return (
    <section id="templates" className="scroll-mt-[72px] bg-mist px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="section-title max-w-[10em]">{TEMPLATES.length} free resume templates for one set of details</h2>
          <div className="flex items-center gap-3">
            <span id="gallery-colour" className="text-base font-medium">Try a colour</span>
            <div role="radiogroup" aria-labelledby="gallery-colour" className="flex gap-1">
              {ACCENTS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  role="radio"
                  aria-checked={a.id === accent}
                  aria-label={a.label}
                  title={a.label}
                  onClick={() => setAccent(a.id)}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    a.id === accent
                      ? "shadow-[inset_0_0_0_2px_var(--text-ink)]"
                      : "hover:shadow-[inset_0_0_0_1px_var(--border-field)]"
                  )}
                >
                  <span className="size-7 rounded-full" style={{ background: a.value }} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
          {TEMPLATES.map((t) => (
            <li key={t.id}>
              <Link
                to={cta.to}
                className="group flex flex-col gap-3.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-4"
              >
                <span className="block w-full transition-shadow group-hover:shadow-[0_0_0_3px_var(--brand-pine)]">
                  <ScaledSheet
                    data={SAMPLE_DATA}
                    design={{ template: t.id, accent, textSize: "medium" }}
                    sheetClassName="pointer-events-none"
                  />
                </span>
                <span>
                  <span className="block text-lg leading-6 font-semibold">{t.name}</span>
                  <span className="block text-[15px] text-muted-ink">{t.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <a href="/templates" className="mt-10 inline-block text-lg font-medium text-pine underline underline-offset-4 hover:no-underline">
          Compare the resume templates
        </a>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="scroll-mt-[72px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1280px] gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <h2 className="section-title max-w-[8em]">It looks after the details</h2>
        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title}>
              <dt className="text-xl leading-snug font-semibold text-balance">{f.title}</dt>
              <dd className="mt-1.5 text-[17px] leading-relaxed text-muted-ink">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function GuidesTeaser() {
  return (
    <section id="guides" className="scroll-mt-[72px] bg-mist px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1280px]">
        <h2 className="section-title max-w-[10em]">Not sure what to write?</h2>
        <p className="mt-5 max-w-[36em] text-lg leading-relaxed">
          The form gives you the boxes. These guides cover what goes in them, with lines you can compare
          against your own.
        </p>
        <GuideList guides={HOME_GUIDES.map((slug) => GUIDES.find((g) => g.slug === slug))} className="mt-10" />
        <a href="/guides" className="mt-10 inline-block text-lg font-medium text-pine underline underline-offset-4 hover:no-underline">
          See all {GUIDES.length} guides
        </a>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="questions" className="scroll-mt-[72px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1280px] gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <h2 className="section-title max-w-[8em]">Questions people ask first</h2>
        <dl className="flex flex-col gap-8">
          {QUESTIONS.map(({ q, a }) => (
            <div key={q}>
              <dt className="text-xl leading-snug font-semibold">{q}</dt>
              <dd className="mt-1.5 max-w-[40em] text-[17px] leading-relaxed text-muted-ink">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ClosingCta({ cta }) {
  return (
    <section className="relative overflow-hidden bg-sky px-5 pt-20 pb-52 sm:px-8 lg:pt-28 lg:pb-80">
      <Ridge layer="back" />
      <Ridge layer="front" />
      <div className="relative mx-auto max-w-[1280px]">
        <h2 className="section-title max-w-[9em]">Your next resume starts with your name</h2>
        <Link to={cta.to} className={buttonVariants({ variant: "sign", className: "mt-8 pl-6" })}>
          {cta.label}
        </Link>
      </div>
    </section>
  );
}
