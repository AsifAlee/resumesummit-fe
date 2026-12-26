import { Navigate } from "react-router";

import { FullPageSpinner } from "@/components/auth/guards";
import LandingPage from "@/pages/landing/landing-page";

/** Load a page's code when it's first opened, so the home page stays light. */
const page = (load) => async () => ({ Component: (await load()).default });

export const routes = [
  // The public home page.
  { path: "/", element: <LandingPage /> },
  {
    // Sign-in and sign-up: a signed-in user goes straight to their resumes.
    lazy: page(() => import("@/pages/auth/layout")),
    HydrateFallback: FullPageSpinner,
    children: [
      { path: "sign-in", lazy: page(() => import("@/pages/auth/sign-in/page")) },
      { path: "sign-up", lazy: page(() => import("@/pages/auth/sign-up/page")) },
    ],
  },
  {
    // Everything else needs a signed-in user or a guest.
    lazy: page(() => import("@/pages/app/layout")),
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
  { path: "*", element: <Navigate to="/" replace /> },
];
