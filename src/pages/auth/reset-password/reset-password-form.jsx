import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import * as React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { AuthFrame } from "@/components/auth/auth-intro";
import { ForgotPasswordDialog } from "@/components/auth/forgot-password-dialog";
import { PasswordField } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { ApiError, errorMessage } from "@/lib/api";
import { resetPasswordSchema } from "@/lib/schemas";

const FOOTER = { text: "Remembered it?", linkText: "Sign in", href: "/sign-in" };

/** Opened from the reset email, as /reset-password#token=… */
export function ResetPasswordForm() {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const token = new URLSearchParams(hash.slice(1)).get("token");
  // The token the server turned down, so opening a newer link shows the form again.
  const [refused, setRefused] = React.useState(null);

  const form = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async ({ password }) => {
    try {
      await resetPassword({ token, password });
      toast.success("Your password is changed", { description: "You’re signed in with the new one." });
      navigate("/resumes", { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.status === 400) setRefused(token);
      else toast.error(errorMessage(err));
    }
  });

  if (!token || token === refused) return <DeadLink />;

  return (
    <AuthFrame
      title="Choose a new password"
      subtitle="You’ll be signed out on any other device that used the old one."
      footer={FOOTER}
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 sm:gap-8">
        <div className="flex flex-col gap-5 sm:gap-[18px]">
          <PasswordField
            id="password"
            label="New password"
            autoComplete="new-password"
            hint="At least 8 characters."
            error={errors.password?.message}
            {...form.register("password")}
          />
          <PasswordField
            id="confirmPassword"
            label="Confirm new password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...form.register("confirmPassword")}
          />
        </div>
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          Save new password
        </Button>
      </form>
    </AuthFrame>
  );
}

function DeadLink() {
  const [open, setOpen] = React.useState(false);
  return (
    <AuthFrame
      title="This link doesn’t work any more"
      subtitle="Reset links work once, for 30 minutes, and only the newest one counts."
      footer={FOOTER}
    >
      <Button className="w-full" onClick={() => setOpen(true)}>
        Send a new link
      </Button>
      <ForgotPasswordDialog open={open} onOpenChange={setOpen} />
    </AuthFrame>
  );
}
