import { cn } from "@/lib/utils";

/** Guides as a ruled list: the title, and what the guide answers. */
export function GuideList({ guides, headingLevel: Heading = "h3", className }) {
  return (
    <ul className={cn("grid gap-x-16 md:grid-cols-2", className)}>
      {guides.map((g) => (
        <li key={g.slug} className="border-t-2 border-pine/25 py-6">
          <Heading className="font-heading text-[28px] leading-tight font-semibold text-balance">
            <a
              href={`/guides/${g.slug}`}
              className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {g.title}
            </a>
          </Heading>
          <p className="mt-2 max-w-[34em] text-[17px] leading-relaxed text-muted-ink">{g.description}</p>
        </li>
      ))}
    </ul>
  );
}
