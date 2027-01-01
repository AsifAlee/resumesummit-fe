import { GUIDES } from "@/content/guides";
import { TEMPLATES } from "@/lib/constants";

/**
 * What search engines and link previews show for each public page. Used when
 * the site is built (scripts/prerender.mjs) and for the tab title in the app.
 * Pages that aren't listed here are private and kept out of search results.
 *
 *   ads      the page carries the AdSense script. Only for pages whose main
 *            purpose is their own content: never forms, lists of links, contact
 *            or legal pages, the app, or errors. Google rejects those.
 *   form     the page needs the browser, so it isn't prerendered or in the sitemap
 *   article  a guide, with `heading`, `published` and `updated`
 *   name     what the page is called in the breadcrumb search engines show
 *   parent   the page above this one in that breadcrumb
 *   images   pictures to list in the sitemap
 */
export const SITE_NAME = "ResumeSummit";
export const ADSENSE_CLIENT = "ca-pub-8883728396821130";

export const PUBLIC_PAGES = {
  "/": {
    title: "Free Resume Builder & CV Maker, PDF or Word | ResumeSummit",
    description:
      "Build your resume or CV online for free, with no account needed. Fill in a simple form, choose from 12 templates and download it as a PDF or Word file.",
    ads: true,
  },
  "/templates": {
    title: "Free Resume Templates, PDF and Word | ResumeSummit",
    name: "Resume templates",
    description:
      "12 free resume and CV templates to fill in online: simple, ATS-friendly, professional, two-column and with a photo. Download as a PDF or Word file.",
    updated: "2027-01-02",
    images: TEMPLATES.map((t) => `/templates/${t.id}.jpg`),
  },
  "/guides": {
    title: "Resume writing guides and examples · ResumeSummit",
    name: "Resume guides",
    description:
      "Plain, practical guides to writing a resume: bullet points, summaries, skills, gaps, first jobs, screening software and more.",
  },
  ...Object.fromEntries(
    GUIDES.map((g) => [
      `/guides/${g.slug}`,
      {
        title: `${g.searchTitle} · ResumeSummit`,
        heading: g.title,
        description: g.description,
        published: g.published,
        updated: g.updated,
        parent: "/guides",
        article: true,
        ads: true,
      },
    ])
  ),
  "/about": {
    title: "About · ResumeSummit",
    description: "What ResumeSummit is, how it works, and how a free resume builder pays its way.",
  },
  "/contact": {
    title: "Contact · ResumeSummit",
    description: "Send ResumeSummit a question, a suggestion, a correction or a request about your data.",
  },
  "/privacy": {
    title: "Privacy policy · ResumeSummit",
    description: "What ResumeSummit stores, where your resume is kept, and how advertising cookies are used.",
  },
  "/terms": {
    title: "Terms of use · ResumeSummit",
    description: "The terms for using ResumeSummit’s resume builder and guides.",
  },
  "/sign-in": {
    title: "Sign in · ResumeSummit",
    description: "Sign in to ResumeSummit to edit and download your saved resumes.",
    form: true,
  },
  "/sign-up": {
    title: "Create an account · ResumeSummit",
    description: "Create a free ResumeSummit account to build your resume and open it on any device.",
    form: true,
  },
};
