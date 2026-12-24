import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router";
import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { errorMessage } from "@/lib/api";

import { postAuthPath } from "./guards";

export function GoogleButton({ disabled }) {
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [pending, setPending] = React.useState(false);

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full"
      disabled={disabled || pending}
      onClick={async () => {
        setPending(true);
        try {
          const user = await signInWithGoogle();
          toast.success(`Welcome, ${user.name.split(" ")[0]}`);
          navigate(postAuthPath(), { replace: true });
        } catch (err) {
          toast.error(errorMessage(err, "Google sign-in didn’t work. Try again."));
          setPending(false);
        }
      }}
    >
      {pending && <Loader2 className="animate-spin" />}
      Continue with Google
    </Button>
  );
}
