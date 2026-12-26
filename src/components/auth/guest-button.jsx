import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";

import { postAuthPath } from "./guards";

/** Use the app without an account. Resumes stay in this browser. */
export function GuestButton({ disabled }) {
  const { continueAsGuest } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="w-full"
        disabled={disabled}
        onClick={() => {
          continueAsGuest();
          navigate(postAuthPath(), { replace: true });
        }}
      >
        Continue as guest
      </Button>
      <p className="text-center text-sm text-muted-ink">
        As a guest, your resumes are saved in this browser only.
      </p>
    </>
  );
}
