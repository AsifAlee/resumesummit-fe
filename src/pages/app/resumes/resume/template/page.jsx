import { usePageTitle } from "@/lib/use-page-title";

import { TemplateView } from "./template-view";

export default function TemplatePage() {
  usePageTitle("Choose a template");
  return <TemplateView />;
}
