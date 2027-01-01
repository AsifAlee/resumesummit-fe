import { Navigate } from "react-router";

import { FullPageSpinner } from "@/components/auth/guards";
import { GUIDES } from "@/content/guides";
import { leaveAdsBehind } from "@/lib/ads";
import LandingPage from "@/pages/landing/landing-page";
import NotFoundPage from "@/pages/not-found/page";

/** Load a page's code when it's first opened, so the home page stays light. */
const page = (load) => async () => ({ Component: (await load()).default });

/** A public page of text. The build puts its content in the HTML. */
const content = (path, load) => ({ path, lazy: page(load), HydrateFallback: FullPageSpinner });

const guideBodies = import.meta.glob("./content/guides/*.jsx");

export const routes = [
  // The public home page.
  { path: "/", element: <LandingPage /> },
  content("templates", () => import("@/pages/templates/page")),
  content("guides", () => import("@/pages/guides/page")),
  ...GUIDES.map(({ slug }) => content(`guides/${slug}`, guideBodies[`./content/guides/${slug}.jsx`])),
  content("about", () => import("@/pages/info/about")),
  content("contact", () => import("@/pages/info/contact")),
  content("privacy", () => import("@/pages/info/privacy")),
  content("terms", () => import("@/pages/info/terms")),
  {
    // Sign-in and sign-up: a signed-in user goes straight to their resumes.
    lazy: page(() => import("@/pages/auth/layout")),
    loader: leaveAdsBehind,
    HydrateFallback: FullPageSpinner,
    children: [
      { path: "sign-in", lazy: page(() => import("@/pages/auth/sign-in/page")) },
      { path: "sign-up", lazy: page(() => import("@/pages/auth/sign-up/page")) },
    ],
  },
  {
    // From the link in the reset email. Works for someone who's signed in, too.
    path: "reset-password",
    lazy: page(() => import("@/pages/auth/reset-password/page")),
    loader: leaveAdsBehind,
    HydrateFallback: FullPageSpinner,
  },
  {
    // Everything else needs a signed-in user or a guest.
    lazy: page(() => import("@/pages/app/layout")),
    loader: leaveAdsBehind,
    HydrateFallback: FullPageSpinner,
    children: [
      { path: "resumes", lazy: page(() => import("@/pages/app/resumes/page")) },
      {
        path: "resumes/:id",
        lazy: page(() => import("@/pages/app/resumes/resume/layout")),
        children: [
          { index: true, element: <Navigate to="details/personal" replace /> },
          { path: "details/:section", lazy: page(() => import("@/pages/app/resumes/resume/details/section/page")) },
          { path: "template", lazy: page(() => import("@/pages/app/resumes/resume/template/page")) },
          { path: "download", lazy: page(() => import("@/pages/app/resumes/resume/download/page")) },
          { path: "downloaded", lazy: page(() => import("@/pages/app/resumes/resume/downloaded/page")) },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
];
