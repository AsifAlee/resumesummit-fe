import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { AuthFrame } from "@/components/auth/auth-intro";
// import { GoogleButton } from "@/components/auth/google-button";
import { GuestButton } from "@/components/auth/guest-button";
import { PasswordField } from "@/components/auth/password-input";
import { TextField } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { errorMessage } from "@/lib/api";
import { readDraftName, saveDraftName } from "@/lib/draft-name";
import { signUpSchema } from "@/lib/schemas";

/** Starts with the name typed into the home page's demo, if there is one. */
export function SignUpForm() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: readDraftName(), email: "", password: "", confirmPassword: "" },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async ({ name, email, password }) => {
    try {
      const user = await signUp({ name, email, password });
      saveDraftName("");
      toast.success(`Welcome to ResumeSummit, ${user.name.split(" ")[0]}`);
      navigate("/resumes", { replace: true });
    } catch (err) {
      toast.error(errorMessage(err, "We couldn’t create your account. Try again."));
    }
  });

  return (
    <AuthFrame
      title="Create your account"
      subtitle="It’s free, and your resume is saved as you type."
      footer={{ text: "Already have an account?", linkText: "Sign in", href: "/sign-in" }}
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 sm:gap-8">
        <div className="flex flex-col gap-5 sm:gap-[18px]">
          <TextField
            id="name"
            label="Full name"
            autoComplete="name"
            error={errors.name?.message}
            {...form.register("name")}
          />
          <TextField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...form.register("email")}
          />
          <PasswordField
            id="password"
            label="Password"
            autoComplete="new-password"
            hint="At least 8 characters."
            error={errors.password?.message}
            {...form.register("password")}
          />
          <PasswordField
            id="confirmPassword"
            label="Confirm password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...form.register("confirmPassword")}
          />
        </div>
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" />}
            Create account
          </Button>
          {/* <GoogleButton disabled={isSubmitting} /> */}
          <GuestButton disabled={isSubmitting} />
          <p className="text-center text-sm text-muted-ink">
            Read the{" "}
            <a href="/terms" className="font-medium text-pine hover:underline">terms</a> and how we handle your
            data in the{" "}
            <a href="/privacy" className="font-medium text-pine hover:underline">privacy policy</a>.
          </p>
        </div>
      </form>
    </AuthFrame>
  );
}
