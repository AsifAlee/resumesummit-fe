import { usePageTitle } from "@/lib/use-page-title";

import { SignInForm } from "./sign-in-form";

export default function SignInPage() {
  usePageTitle("Sign in");
  return <SignInForm />;
}
