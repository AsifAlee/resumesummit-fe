import { Link, useNavigate } from "react-router";

import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

/*
 * The header and footer of the public pages. Links between public pages are
 * plain <a> tags on purpose: each page is its own document, and only some of
 * those documents carry the ad script (see src/lib/seo.js).
 */

/** Where the main button goes: a visitor's saved resumes, or sign-up. */
export function useStartLink() {
  const { user, ready } = useAuth();
  return ready && user
    ? { to: "/resumes", label: "Go to my resumes", signedIn: true }
    : { to: "/sign-up", label: "Create your resume", signedIn: false };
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
export function GuestLink({ className }) {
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

const HOME_SECTIONS = [
  { id: "how-it-works", label: "How it works" },
  { id: "templates", label: "Templates", page: "/templates" },
  { id: "features", label: "Features" },
];

export function SiteHeader({ home = false }) {
  const { to, signedIn } = useStartLink();
  const link = "rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50";
  return (
    <header className="sticky top-0 z-30 bg-sky">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo href="/" reloadDocument={!home} />
        <div className="flex items-center gap-7 text-base font-medium">
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {HOME_SECTIONS.map((s) =>
              home ? (
                <SectionLink key={s.id} to={s.id} className={link}>{s.label}</SectionLink>
              ) : (
                <a key={s.id} href={s.page ?? `/#${s.id}`} className={link}>{s.label}</a>
              )
            )}
            <a href="/guides" className={link}>Guides</a>
          </nav>
          <GuestLink className="max-sm:hidden" />
          <Link to={signedIn ? to : "/sign-in"} className={buttonVariants({ size: "md", className: "text-base" })}>
            {signedIn ? "My resumes" : "Sign in"}
          </Link>
        </div>
      </div>
    </header>
  );
}

const FOOTER_LINKS = [
  { href: "/templates", label: "Resume templates" },
  { href: "/guides", label: "Resume guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  const link = "rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-white/60";
  return (
    <footer className="bg-pine text-on-pine">
      <div className="mx-auto max-w-[1280px] px-5 py-8 text-[15px] sm:px-8">
        <div className="flex flex-col items-start justify-between gap-x-10 gap-y-5 md:flex-row md:items-center">
          <Logo href="/" reloadDocument className="[&_img]:brightness-0 [&_img]:invert" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={link}>{l.label}</a>
            ))}
          </nav>
        </div>
        <div className="mt-6 flex flex-col items-start justify-between gap-x-10 gap-y-3 border-t border-white/25 pt-5 text-white/85 md:flex-row">
          {/* The HTML is made at build time, so the year can differ after New Year. */}
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> ResumeSummit
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1.5">
            <span>Suggestions or questions?</span>
            <a href={`mailto:${CONTACT.email}`} className={cn(link, "underline")}>
              {CONTACT.email}
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(link, "underline")}
            >
              WhatsApp {CONTACT.whatsapp}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
