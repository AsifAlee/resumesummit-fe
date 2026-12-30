import { SiteFooter, SiteHeader, useStartLink } from "@/components/layout/site-chrome";
import { ScaledSheet } from "@/components/resume/resume-sheet";
import { buttonVariants } from "@/components/ui/button";
import { GUIDES } from "@/content/guides";
import { SAMPLE_DATA } from "@/lib/sample";
import { usePageTitle } from "@/lib/use-page-title";

import { GuideList } from "./guide-list";

export const formatDay = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** A public page of text: header, a title on the sky band, the body, footer. */
export function TextPage({ title, tabTitle = title, intro, updated, above, below, children }) {
  usePageTitle(tabTitle);
  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <SiteHeader />
      <main className="flex-1">
        <div className="bg-sky px-5 pt-10 pb-12 sm:px-8 lg:pt-14 lg:pb-16">
          <div className="mx-auto max-w-[720px]">
            {above}
            <h1 className="section-title">{title}</h1>
            {intro && <p className="mt-5 text-lg leading-relaxed">{intro}</p>}
            {updated && (
              <p className="mt-4 text-[15px] text-muted-ink">
                Last updated <time dateTime={updated}>{formatDay(updated)}</time>
              </p>
            )}
          </div>
        </div>
        {children && (
          <div className="px-5 py-12 sm:px-8 lg:py-16">
            <div className="article-body mx-auto max-w-[720px]">{children}</div>
          </div>
        )}
        {below}
      </main>
      <SiteFooter />
    </div>
  );
}

/** One guide. Its title, description and related guides come from src/content/guides.js. */
export function Guide({ slug, children }) {
  const guide = GUIDES.find((g) => g.slug === slug);
  const cta = useStartLink();
  return (
    <TextPage
      title={guide.title}
      intro={guide.description}
      updated={guide.updated}
      above={
        <p className="mb-4 text-base font-medium">
          <a href="/guides" className="underline underline-offset-4 hover:no-underline">
            Resume guides
          </a>
        </p>
      }
      below={
        <section className="bg-mist px-5 py-14 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="page-title">Read next</h2>
            <GuideList guides={guide.related.map((s) => GUIDES.find((g) => g.slug === s))} className="mt-6" />
            <a href={cta.to} className={buttonVariants({ variant: "sign", className: "mt-8 pl-6" })}>
              {cta.label}
            </a>
          </div>
        </section>
      }
    >
      {children}
    </TextPage>
  );
}

/** A line before and after rewriting, and what changed. */
export function Rewrite({ before, after, children }) {
  return (
    <div className="rewrite">
      <p>
        <b>Before</b> {before}
      </p>
      <p>
        <b>After</b> <mark>{after}</mark>
      </p>
      {children && <p className="why">{children}</p>}
    </div>
  );
}

/** The sample resume in one of the templates. */
export function SheetFigure({ template, accent = "pine", children }) {
  return (
    <figure>
      <div className="bg-mist px-6 py-8 sm:px-16">
        <ScaledSheet data={SAMPLE_DATA} design={{ template, accent, textSize: "medium" }} />
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
