import { Guide, SheetFigure } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="resume-length-and-format">
      <p>
        These are the questions that hold people up when the writing is already done. Most have a simple answer, and a few
        depend on where you’re applying.
      </p>
      <h2>One page or two?</h2>
      <div className="table">
        <table>
          <thead>
            <tr><th>Your situation</th><th>Aim for</th></tr>
          </thead>
          <tbody>
            <tr><td>Student, new graduate, or under about five years of work</td><td>One page</td></tr>
            <tr><td>Five to fifteen years, or several relevant jobs</td><td>One or two pages</td></tr>
            <tr><td>Senior, technical or project-based work</td><td>Two pages</td></tr>
            <tr><td>Academic, research or medical posts that ask for a full CV</td><td>As long as the field expects</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        These are habits, not laws. A second page is fine when it holds something the employer needs. The trouble starts
        when it holds three lines, because that looks like a page that got away from you. Either cut back to one or use at
        least a third of the second.
      </p>
      <p>
        On a two-page resume, put your current job and strongest evidence on the first. Make sure your name is on it too,
        since printed pages get separated.
      </p>

      <h2>How to lose five lines</h2>
      <p>Work down this list and stop when it fits:</p>
      <ol>
        <li>Find bullet points whose last line is only one or two words, and trim them. This often saves three or four lines.</li>
        <li>Cut the oldest job to its title, employer and dates.</li>
        <li>Remove the weakest bullet from each job.</li>
        <li>Merge short sections, such as languages into skills.</li>
        <li>Try a template that fits more on the page, or a slightly smaller text size.</li>
      </ol>
      <p>
        Change the text size last, and don’t go so small that a printed copy is hard to read. If someone has to hold the
        page closer, you’ve saved a line and lost a reader.
      </p>
      <SheetFigure template="column" accent="blue">
        The Column template sets the same details in two columns, which leaves more room. For online application forms, a
        single-column template is the safer choice.
      </SheetFigure>

      <h2>PDF or Word?</h2>
      <p>
        Send what the employer asks for. If they don’t say, send a PDF: it looks the same on every device, and nobody can
        change it by accident. Send a Word file when the form accepts only that, or when a recruitment agency wants to put
        your details into its own format.
      </p>
      <p>
        Don’t send a photo or screenshot of your resume, and don’t send a link to an online document unless you were asked
        for one. Links break, and permission settings go wrong at the worst moment.
      </p>

      <h2>A4 or US Letter?</h2>
      <p>
        Use Letter for employers in the United States and Canada, and A4 almost everywhere else. Letter is a little wider and
        noticeably shorter. An A4 page printed on Letter paper may be shrunk or lose its bottom edge, so choose the size
        before you check your page breaks.
      </p>

      <h2>Fonts, margins and colour</h2>
      <ul>
        <li>One font family is enough, two at most. Body text is usually set between 10 and 12 points.</li>
        <li>Keep a clear margin on all sides. Filling the edges makes a page look longer, not fuller.</li>
        <li>One accent colour for headings is fine in most fields. Print it in black and white to check that it still reads.</li>
        <li>Align your dates, and write them all the same way. Inconsistent dates are among the most visible slips.</li>
      </ul>

      <h2>What to call the file</h2>
      <p>
        Your file will land in a folder with hundreds of others. “Bilal-Ahmed-Resume.pdf” can be found again; “resume.pdf”
        can’t. Add the job title if you’re applying for more than one role at the same company. Leave out version numbers,
        so nobody learns that they received “v7”.
      </p>

      <h2>Resume or CV?</h2>
      <p>
        In the United States and Canada, a resume is a short summary and a CV is a full academic record. In the UK, Ireland,
        Pakistan, India, the Gulf and much of Europe, people often say CV and mean the short document. When an ad asks for a
        “CV” for an ordinary job in those places, one or two pages is what they expect.{" "}
        <a href="/guides/cv-vs-resume">CV or resume</a> goes through it country by country.
      </p>
      <p>
        Next, look at <a href="/guides/resume-photo-and-personal-details">which personal details to include</a>, since
        that varies between countries too.
      </p>
    </Guide>
  );
}
