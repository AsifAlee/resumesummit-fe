import { AuthScreen } from "@/pages/auth/layout";
import { usePageTitle } from "@/lib/use-page-title";

import { ResetPasswordForm } from "./reset-password-form";

export default function ResetPasswordPage() {
  usePageTitle("Choose a new password");
  return (
    <AuthScreen>
      <ResetPasswordForm />
    </AuthScreen>
  );
}
