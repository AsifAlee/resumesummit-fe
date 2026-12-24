import { usePageTitle } from "@/lib/use-page-title";

import { DownloadView } from "./download-view";

export default function DownloadPage() {
  usePageTitle("Download");
  return <DownloadView />;
}
