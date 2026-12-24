import { useParams } from "react-router";

import { usePageTitle } from "@/lib/use-page-title";

import { DetailsView } from "./details-view";

export default function DetailsPage() {
  const { section } = useParams();
  usePageTitle("Details");
  return <DetailsView section={section} />;
}
