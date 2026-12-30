import { Guide, SheetFigure } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="ats-friendly-resume">
      <p>
        An applicant tracking system, or ATS, is the software many employers use to collect and sort applications. It
        has a reputation for binning good candidates over a font. The truth is duller, and mostly good news: a simple,
        clearly labelled resume is usually fine.
      </p>
      <h2>What the software does</h2>
      <p>
        When you upload a file, the system pulls out the text and tries to sort it into fields such as name, phone
        number, employers, dates and education. Recruiters can then search and filter the applications, often by
        keyword, location or the answers you gave on the form. Some systems also suggest a ranking.
      </p>
      <p>
        What happens next depends on the employer. Many rejections blamed on “the robot” come from a direct question on
        the form, such as whether you have a work permit or a certain licence. Others come from a person who had too
        many applications to read. Nobody outside the company can tell you how its system is set up, so be wary of any
        service that sells you a universal ATS score.
      </p>

      <h2>What can go wrong</h2>
      <p>Problems come from text that the software can’t find, or finds in the wrong order:</p>
      <ul>
        <li><b>Text inside pictures.</b> A resume saved as an image, or a scan, may contain no readable text at all.</li>
        <li><b>Side-by-side columns.</b> Some systems read straight across the page, mixing a sidebar into your job history.</li>
        <li><b>Contact details in a header or footer.</b> In Word files these areas are sometimes skipped.</li>
        <li><b>Icons and rating bars.</b> Five dots after “Excel” may come out as nothing, or as odd characters.</li>
        <li><b>Inventive headings.</b> “Where I’ve made a difference” is harder to classify than “Experience”.</li>
      </ul>

      <h2>What to do about it</h2>
      <ol>
        <li>Use one column for online applications.</li>
        <li>Use ordinary headings: Summary, Experience, Education, Skills.</li>
        <li>Write dates the same way every time, with month and year.</li>
        <li>Send a text-based PDF or a Word file, whichever the form asks for.</li>
        <li>
          Use the employer’s own words for skills you have. If the ad says “accounts payable” and you wrote “supplier
          payments”, include both.
        </li>
        <li>Spell out an abbreviation once: “Search engine optimisation (SEO)”.</li>
      </ol>
      <SheetFigure template="plain">
        The Plain template: one column, standard headings, nothing beside the text. Standard is laid out on the same
        principle with a more traditional look.
      </SheetFigure>

      <h2>The two-minute test</h2>
      <p>You can check how your file reads without any special tool:</p>
      <ol>
        <li>Open your PDF, select everything and copy it.</li>
        <li>Paste it into a plain text editor such as Notepad or TextEdit.</li>
        <li>Read it from the top.</li>
      </ol>
      <p>
        If your name, contact details, jobs and dates appear in a sensible order, most software should manage too. If
        nothing pastes, the file is a picture. If your skills turn up in the middle of a job, the layout has columns
        that don’t separate cleanly, so choose a simpler template for that application.
      </p>
      <p>
        Many forms also fill in fields from your file and show you the result. Read those fields before you submit. It’s
        the clearest view you’ll get of what the system understood, and you can correct it there.
      </p>

      <h2>Tricks to avoid</h2>
      <p>
        Hiding keywords in white text is an old idea and a bad one. The extracted text shows them in full, so the
        recruiter sees a block of repeated words and draws the obvious conclusion. Pasting the whole job ad into your
        resume has the same effect. Keywords belong in lines that show you using the skill, as in{" "}
        <a href="/guides/tailor-resume-to-job-ad">this worked example of tailoring</a>.
      </p>

      <h2>When design is fine</h2>
      <p>
        If you’re emailing a person, handing over a printed copy or applying to a small business, software may never be
        involved. A sidebar or a splash of colour does no harm there. It’s reasonable to keep two versions of the same
        resume: a plain one for application forms and a designed one for people.
      </p>
    </Guide>
  );
}
