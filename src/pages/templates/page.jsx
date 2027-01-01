import { TextPage } from "@/components/content/text-page";
import { useStartLink } from "@/components/layout/site-chrome";
import { buttonVariants } from "@/components/ui/button";
import { TEMPLATE_GROUPS } from "@/content/templates";
import { TEMPLATES } from "@/lib/constants";

/** Every resume template, grouped by what it's good for. The words are in src/content/templates.js. */
export default function TemplatesPage() {
  const cta = useStartLink();
  return (
    <TextPage
      title="Free resume templates"
      intro={`${TEMPLATES.length} templates for a resume or CV, all free to fill in online and download as a PDF or Word file. Your details carry over when you switch, so you can try them all.`}
      below={
        <>
          {TEMPLATE_GROUPS.map((group, i) => (
            <TemplateGroup key={group.id} group={group} first={i === 0} />
          ))}
          <section className="bg-mist px-5 py-14 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-[1100px]">
              <h2 className="page-title">Start with any of them</h2>
              <p className="mt-4 max-w-[36em] text-lg leading-relaxed">
                Pick a template, fill in the form and watch the page take shape. You can change the template, the
                colour and the text size at any time.
              </p>
              <a href={cta.to} className={buttonVariants({ variant: "sign", className: "mt-8 pl-6" })}>
                {cta.label}
              </a>
            </div>
          </section>
        </>
      }
    >
      <h2>How to choose a resume template</h2>
      <p>
        Think about who reads it first. If you’re uploading a file to an application form, use a one-column template,
        because <a href="/guides/ats-friendly-resume">screening software</a> handles those best. If you’re emailing a
        person, you have more freedom with columns and colour.
      </p>
      <p>
        Then look at how much you have to say. A short resume looks better with white space around it, and a long one
        needs a layout that wastes none. <a href="/guides/resume-length-and-format">One page or two</a> depends on your
        experience, not on the template.
      </p>
      <p>
        The PDF looks exactly like the template you chose. The Word file holds the same details in a simpler,
        single-column layout that’s easy to edit.
      </p>
    </TextPage>
  );
}

function TemplateGroup({ group, first }) {
  return (
    <section id={group.id} className="scroll-mt-[72px] px-5 pb-16 sm:px-8 lg:pb-20">
      <div className="mx-auto max-w-[1100px] border-t-2 border-pine/25 pt-8">
        <h2 className="page-title">{group.title}</h2>
        <p className="mt-3 max-w-[38em] text-lg leading-relaxed">{group.intro}</p>
        <ul className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {group.templates.map((t) => (
            <li key={t.id} id={t.id} className="scroll-mt-[96px]">
              <div className="bg-mist px-8 py-8 sm:px-14">
                <img
                  src={`/templates/${t.id}.jpg`}
                  alt={`${t.name} resume template. ${t.description}.`}
                  width={744}
                  height={1053}
                  loading={first ? "eager" : "lazy"}
                  decoding="async"
                  className="h-auto w-full shadow-sheet"
                />
              </div>
              <h3 className="mt-5 text-xl leading-snug font-semibold text-balance">{t.heading}</h3>
              <p className="mt-2 text-[17px] leading-relaxed">{t.text}</p>
              <dl className="mt-3 text-[15px] leading-relaxed text-muted-ink">
                <div>
                  <dt className="inline font-semibold">Layout:</dt> <dd className="inline">{t.layout}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Suits:</dt> <dd className="inline">{t.suits}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
