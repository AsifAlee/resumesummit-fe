import { usePageTitle } from "@/lib/use-page-title";

import { DownloadedView } from "./downloaded-view";

export default function DownloadedPage() {
  usePageTitle("Resume downloaded");
  return <DownloadedView />;
}
