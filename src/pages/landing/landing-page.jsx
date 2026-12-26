import * as React from "react";
import { Link, useNavigate } from "react-router";

import { Logo } from "@/components/brand/logo";
import { Ridge } from "@/components/brand/summit";
import { TextField } from "@/components/form/field";
import { ScaledSheet } from "@/components/resume/resume-sheet";
import { buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { EditorProvider, useEditor } from "@/context/editor-context";
import { ACCENTS, CONTACT, TEMPLATES } from "@/lib/constants";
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

/** The public home page. Signed-in visitors get a link back to their resumes. */
export default function LandingPage() {
  usePageTitle(null);
  const { user, ready } = useAuth();
  const signedIn = ready && !!user;
  const cta = signedIn
    ? { to: "/resumes", label: "Go to my resumes" }
    : { to: "/sign-up", label: "Create your resume" };

  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <SiteHeader signedIn={signedIn} cta={cta} />
      <main className="flex-1">
        <EditorProvider initialFocused={ACHIEVEMENT_KEY}>
          <Hero cta={cta} />
        </EditorProvider>
        <HowItWorks />
        <TemplateGallery cta={cta} />
        <Features />
        <ClosingCta cta={cta} />
      </main>
      <SiteFooter />
    </div>
  );
}

/**
 * A link to a section of this page that glides there instead of jumping. The
 * section's scroll-margin keeps it clear of the sticky header. Visitors who ask
 * for less motion get the ordinary jump.
 */
function SectionLink({ to, className, children }) {
  const navigate = useNavigate();
  const onClick = (e) => {
    const target = document.getElementById(to);
    if (!target || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    // Keep the address shareable (…/#templates) without the router jumping there itself.
    navigate({ hash: to }, { replace: true, preventScrollReset: true });
    // Keyboard and screen-reader users continue from the section they chose.
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };
  return (
    <a href={`#${to}`} onClick={onClick} className={className}>
      {children}
    </a>
  );
}

/** Start without an account. Shown only to visitors who aren't signed in or a guest yet. */
function GuestLink({ className }) {
  const { user, continueAsGuest } = useAuth();
  const navigate = useNavigate();
  if (user) return null;
  return (
    <button
      type="button"
      onClick={() => {
        continueAsGuest();
        navigate("/resumes");
      }}
      className={cn(
        "rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      Continue as guest
    </button>
  );
}

function SiteHeader({ signedIn, cta }) {
  const link = "rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50";
  return (
    <header className="sticky top-0 z-30 bg-sky">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo href="/" />
        <div className="flex items-center gap-7 text-base font-medium">
          <nav aria-label="Page sections" className="hidden items-center gap-7 lg:flex">
            <SectionLink to="how-it-works" className={link}>How it works</SectionLink>
            <SectionLink to="templates" className={link}>Templates</SectionLink>
            <SectionLink to="features" className={link}>Features</SectionLink>
          </nav>
          <GuestLink className="max-sm:hidden" />
          <Link to={signedIn ? cta.to : "/sign-in"} className={buttonVariants({ size: "md", className: "text-base" })}>
            {signedIn ? "My resumes" : "Sign in"}
          </Link>
        </div>
      </div>
    </header>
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
          <h1 className="display-title">
            Fill in the form. Watch the page take shape.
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
                state={{ name: draft.name.trim() }}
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
        <h2 className="section-title md:-mb-10 md:max-w-[8em]">Three steps to a finished page</h2>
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
          <h2 className="section-title max-w-[10em]">{TEMPLATES.length} templates for one set of details</h2>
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

function SiteFooter() {
  const link = "rounded-sm font-medium underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-white/60";
  return (
    <footer className="bg-pine text-on-pine">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 py-8 text-[15px] sm:flex-row sm:items-center sm:px-8">
        <Logo href="/" className="[&_img]:brightness-0 [&_img]:invert" />
        <div className="flex flex-col gap-1.5 sm:items-center">
          <p className="text-white/85">Suggestions or questions? Get in touch.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1.5">
            <a href={`mailto:${CONTACT.email}`} className={link}>
              {CONTACT.email}
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              WhatsApp {CONTACT.whatsapp}
            </a>
          </p>
        </div>
        {/* The HTML is made at build time, so the year can differ after New Year. */}
        <p className="text-white/85">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> ResumeSummit
        </p>
      </div>
    </footer>
  );
}
