import { Loader2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useResumes } from "@/context/resumes-context";
import { errorMessage } from "@/lib/api";

export function FullPageSpinner() {
  return (
    <div className="flex min-h-dvh items-center justify-center" role="status">
      <Loader2 className="size-6 animate-spin text-pine" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

function LoadFailed({ error, onRetry }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="page-title text-ink">We can’t load your resumes</h1>
      <p className="text-muted-ink">{errorMessage(error)}</p>
      <Button className="mt-4" onClick={onRetry}>
        Try again
      </Button>
    </main>
  );
}

/** Where to go after signing in: the `?next=` page if it's one of ours. */
export function postAuthPath() {
  if (typeof window === "undefined") return "/resumes";
  const next = new URLSearchParams(window.location.search).get("next");
  if (!next?.startsWith("/")) return "/resumes";
  try {
    // Read it the way the browser does: "/\other.com" also means another site.
    const { origin, pathname, search, hash } = new URL(next, window.location.origin);
    if (origin === window.location.origin && !pathname.startsWith("//")) return pathname + search + hash;
  } catch {
    // Not an address at all.
  }
  return "/resumes";
}

/** Screens that need a signed-in user or a guest. Sends everyone else to /sign-in. */
export function RequireAuth({ children }) {
  const { user, ready } = useAuth();
  const { ready: resumesReady, loadError, retryLoad } = useResumes();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  React.useEffect(() => {
    if (ready && !user) {
      navigate(`/sign-in?next=${encodeURIComponent(pathname)}`, { replace: true });
    }
  }, [ready, user, navigate, pathname]);

  if (ready && user && loadError) return <LoadFailed error={loadError} onRetry={retryLoad} />;
  if (!ready || !user || !resumesReady) return <FullPageSpinner />;
  return <>{children}</>;
}

/**
 * Sign-in and sign-up: a signed-in user goes straight to their resumes. Someone
 * using the app as a guest can still come here to get an account.
 */
export function GuestOnly({ children }) {
  const { user, ready } = useAuth();
  const signedIn = !!user && !user.isGuest;
  const navigate = useNavigate();

  React.useEffect(() => {
    if (ready && signedIn) navigate(postAuthPath(), { replace: true });
  }, [ready, signedIn, navigate]);

  if (!ready || signedIn) return <FullPageSpinner />;
  return <>{children}</>;
}
