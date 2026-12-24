import { usePageTitle } from "@/lib/use-page-title";

import { SignUpForm } from "./sign-up-form";

export default function SignUpPage() {
  usePageTitle("Create an account");
  return <SignUpForm />;
}
