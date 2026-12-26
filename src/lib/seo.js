/**
 * What search engines and link previews show for each public page. Used when
 * the site is built (scripts/prerender.mjs) and for the tab title in the app.
 * Pages that aren't listed here are private and kept out of search results.
 */
export const SITE_NAME = "ResumeSummit";

export const PUBLIC_PAGES = {
  "/": {
    title: "Free Resume Builder with PDF and Word Download | ResumeSummit",
    description:
      "Build your resume online for free. Fill in a simple form, watch the page take shape, choose from 12 templates and download it as a PDF or Word file.",
  },
  "/sign-in": {
    title: "Sign in · ResumeSummit",
    description: "Sign in to ResumeSummit to edit and download your saved resumes.",
  },
  "/sign-up": {
    title: "Create an account · ResumeSummit",
    description: "Create a free ResumeSummit account to build your resume and open it on any device.",
  },
};
