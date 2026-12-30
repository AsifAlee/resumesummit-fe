import { GuideList } from "@/components/content/guide-list";
import { TextPage } from "@/components/content/text-page";
import { GUIDES } from "@/content/guides";

export default function GuidesPage() {
  return (
    <TextPage
      title="Resume guides"
      intro="Start with the first one if you’re facing a blank page. The rest each take on a single problem, with lines you can compare against your own."
      below={
        <div className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8 lg:py-16">
          <GuideList guides={GUIDES} headingLevel="h2" />
        </div>
      }
    />
  );
}
