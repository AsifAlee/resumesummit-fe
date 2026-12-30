import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { TextField } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/context/auth-context";
import { errorMessage } from "@/lib/api";
import { forgotPasswordSchema } from "@/lib/schemas";

export function ForgotPasswordDialog({
  open,
  onOpenChange,
  defaultEmail,
}) {
  const { requestPasswordReset } = useAuth();
  const form = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    values: { email: defaultEmail ?? "" },
  });

  const onSubmit = form.handleSubmit(async ({ email }) => {
    try {
      await requestPasswordReset(email);
      toast.success("Check your inbox", {
        description: `If ${email} has an account, we’ve sent a link to reset the password. It works for 30 minutes. Look in your spam folder if you can’t see it.`,
        duration: 10_000,
      });
      onOpenChange(false);
    } catch (err) {
      toast.error(errorMessage(err));
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-6 p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="dialog-title">Reset your password</DialogTitle>
          <DialogDescription className="text-base text-muted-ink">
            We’ll email you a link to choose a new one.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
          <TextField
            id="reset-email"
            label="Email"
            type="email"
            autoComplete="email"
            error={form.formState.errors.email?.message}
            {...form.register("email")}
          />
          <DialogFooter className="gap-3 sm:justify-start">
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && <Loader2 className="animate-spin" />}
              Send reset link
            </Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
