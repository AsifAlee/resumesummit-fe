import { Loader2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import * as React from "react";

import { useAuth } from "@/context/auth-context";
import { useResumes } from "@/context/resumes-context";

function FullPageSpinner() {
  return (
    <div className="flex min-h-dvh items-center justify-center" role="status">
      <Loader2 className="size-6 animate-spin text-pine" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

/** Where to go after signing in: the `?next=` page if it's one of ours. */
export function postAuthPath() {
  if (typeof window === "undefined") return "/resumes";
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/resumes";
}

/** Screens that need a signed-in user. Sends everyone else to /sign-in. */
export function RequireAuth({ children }) {
  const { user, ready } = useAuth();
  const { ready: resumesReady } = useResumes();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  React.useEffect(() => {
    if (ready && !user) {
      navigate(`/sign-in?next=${encodeURIComponent(pathname)}`, { replace: true });
    }
  }, [ready, user, navigate, pathname]);

  if (!ready || !user || !resumesReady) return <FullPageSpinner />;
  return <>{children}</>;
}

/** Sign-in and sign-up: a signed-in user goes straight to their resumes. */
export function GuestOnly({ children }) {
  const { user, ready } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (ready && user) navigate(postAuthPath(), { replace: true });
  }, [ready, user, navigate]);

  if (!ready || user) return <FullPageSpinner />;
  return <>{children}</>;
}
