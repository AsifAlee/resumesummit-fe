import { createBrowserRouter, Navigate } from "react-router";

import AppLayout from "@/pages/app/layout";
import ResumesPage from "@/pages/app/resumes/page";
import DetailsPage from "@/pages/app/resumes/resume/details/section/page";
import DownloadPage from "@/pages/app/resumes/resume/download/page";
import DownloadedPage from "@/pages/app/resumes/resume/downloaded/page";
import ResumeLayout from "@/pages/app/resumes/resume/layout";
import TemplatePage from "@/pages/app/resumes/resume/template/page";
import AuthLayout from "@/pages/auth/layout";
import LandingPage from "@/pages/landing/landing-page";
import SignInPage from "@/pages/auth/sign-in/page";
import SignUpPage from "@/pages/auth/sign-up/page";

export const router = createBrowserRouter([
  // The public home page.
  { path: "/", element: <LandingPage /> },
  {
    // Sign-in and sign-up: a signed-in user goes straight to their resumes.
    element: <AuthLayout />,
    children: [
      { path: "sign-in", element: <SignInPage /> },
      { path: "sign-up", element: <SignUpPage /> },
    ],
  },
  {
    // Everything else needs a signed-in user or a guest.
    element: <AppLayout />,
    children: [
      { path: "resumes", element: <ResumesPage /> },
      {
        path: "resumes/:id",
        element: <ResumeLayout />,
        children: [
          { index: true, element: <Navigate to="details/personal" replace /> },
          { path: "details/:section", element: <DetailsPage /> },
          { path: "template", element: <TemplatePage /> },
          { path: "download", element: <DownloadPage /> },
          { path: "downloaded", element: <DownloadedPage /> },
        ],
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);
