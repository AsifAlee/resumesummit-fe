import { GUIDES } from "@/content/guides";

/**
 * What search engines and link previews show for each public page. Used when
 * the site is built (scripts/prerender.mjs) and for the tab title in the app.
 * Pages that aren't listed here are private and kept out of search results.
 *
 *   ads      the page carries the AdSense script. Only for pages whose main
 *            purpose is their own content: never forms, lists of links, contact
 *            or legal pages, the app, or errors. Google rejects those.
 *   form     the page needs the browser, so it isn't prerendered or in the sitemap
 *   article  a guide, with `heading` and `updated`
 */
export const SITE_NAME = "ResumeSummit";
export const ADSENSE_CLIENT = "ca-pub-8883728396821130";

export const PUBLIC_PAGES = {
  "/": {
    title: "Free Resume Builder with PDF and Word Download | ResumeSummit",
    description:
      "Build your resume online for free. Fill in a simple form, watch the page take shape, choose from 12 templates and download it as a PDF or Word file.",
    ads: true,
  },
  "/guides": {
    title: "Resume guides · ResumeSummit",
    description:
      "Plain, practical guides to writing a resume: bullet points, summaries, skills, gaps, first jobs, screening software and more.",
  },
  ...Object.fromEntries(
    GUIDES.map((g) => [
      `/guides/${g.slug}`,
      {
        title: `${g.title} · ResumeSummit`,
        heading: g.title,
        description: g.description,
        updated: g.updated,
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
