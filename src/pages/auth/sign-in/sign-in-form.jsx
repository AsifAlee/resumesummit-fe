import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router";
import * as React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { AuthFrame } from "@/components/auth/auth-intro";
import { ForgotPasswordDialog } from "@/components/auth/forgot-password-dialog";
// import { GoogleButton } from "@/components/auth/google-button";
import { postAuthPath } from "@/components/auth/guards";
import { GuestButton } from "@/components/auth/guest-button";
import { PasswordField } from "@/components/auth/password-input";
import { TextField } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { ApiError, errorMessage } from "@/lib/api";
import { signInSchema } from "@/lib/schemas";

export function SignInForm() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [forgotOpen, setForgotOpen] = React.useState(false);

  const form = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const user = await signIn(values);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
      navigate(postAuthPath(), { replace: true });
    } catch (err) {
      toast.error(
        err instanceof ApiError && err.status === 401
          ? "That email and password don’t match. Try again."
          : errorMessage(err)
      );
    }
  });

  return (
    <AuthFrame
      title="Welcome back"
      subtitle="Sign in to pick up your resume where you left it."
      footer={{ text: "New to ResumeSummit?", linkText: "Create an account", href: "/sign-up" }}
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 sm:gap-8">
        <div className="flex flex-col gap-5 sm:gap-[18px]">
          <TextField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...form.register("email")}
          />
          <PasswordField
            id="password"
            label="Password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...form.register("password")}
          />
          <button
            type="button"
            onClick={() => setForgotOpen(true)}
            className="w-fit rounded-sm text-sm font-medium text-pine outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Forgot your password?
          </button>
        </div>
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" />}
            Sign in
          </Button>
          {/* <GoogleButton disabled={isSubmitting} /> */}
          <GuestButton disabled={isSubmitting} />
        </div>
      </form>
      <ForgotPasswordDialog
        open={forgotOpen}
        onOpenChange={setForgotOpen}
        defaultEmail={form.getValues("email")}
      />
    </AuthFrame>
  );
}
