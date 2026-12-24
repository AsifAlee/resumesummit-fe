import { usePageTitle } from "@/lib/use-page-title";

import { ResumesView } from "./resumes-view";

export default function ResumesPage() {
  usePageTitle("My resumes");
  return <ResumesView />;
}
