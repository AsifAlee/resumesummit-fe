import { Guide, SheetFigure } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="cv-vs-resume">
      <p>
        For most jobs in most countries, a CV and a resume are the same thing: one or two pages about your work,
        education and skills. The words only part ways in the United States and Canada, where a CV is a long academic
        record. So the question to ask is where the job is, and then what kind of job.
      </p>

      <h2>The difference at a glance</h2>
      <div className="table">
        <table>
          <thead>
            <tr><th></th><th>Resume</th><th>Academic CV</th></tr>
          </thead>
          <tbody>
            <tr><td>Length</td><td>One or two pages</td><td>As long as your record needs</td></tr>
            <tr><td>Purpose</td><td>Shows you fit one job</td><td>Lists your whole academic career</td></tr>
            <tr><td>Contents</td><td>Experience, education and skills, chosen to match the ad</td><td>Publications, teaching, grants, conferences and research, as well as jobs and education</td></tr>
            <tr><td>Changes for each application</td><td>Yes</td><td>Mostly grows over time</td></tr>
            <tr><td>Used for</td><td>Most jobs</td><td>University, research and some medical posts</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Which word is used where</h2>
      <ul>
        <li><b>United States and Canada.</b> Send a resume, unless the post is academic or the ad asks for a CV.</li>
        <li><b>United Kingdom and Ireland.</b> People say CV and mean the short document. Two pages is normal.</li>
        <li><b>Pakistan, India and Bangladesh.</b> Both words are used for the same short document. Some people also say “biodata”, which usually means a form with more personal details.</li>
        <li><b>Gulf countries.</b> CV is the everyday word. Employers often expect a photo, nationality and visa status.</li>
        <li><b>Australia and New Zealand.</b> Both words are common, and they mean the same thing.</li>
        <li><b>Much of Europe.</b> CV is the usual word, and one or two pages is enough for an ordinary job.</li>
      </ul>
      <p>
        Customs vary between employers, so follow the advertisement if it says something different. There’s more about
        photos and personal details in <a href="/guides/resume-photo-and-personal-details">this guide by country</a>.
      </p>

      <h2>What to send when the ad says “CV”</h2>
      <ol>
        <li>Check where the employer is. Outside North America, send your normal one or two pages.</li>
        <li>In the US or Canada, look at the job. For teaching, research or a fellowship, send the full academic version.</li>
        <li>If a US company asks for a CV for an ordinary office job, it almost certainly means a resume.</li>
        <li>If you still can’t tell, ask. It’s a short, reasonable question.</li>
      </ol>

      <h2>Turning a CV into a resume</h2>
      <p>
        If you’re leaving academia, or applying in North America with a long CV, the work is mostly cutting. Keep what
        this employer would pay for, and describe it in their terms.
      </p>
      <ul>
        <li>Move experience to the top and shorten education to a line or two for each degree.</li>
        <li>Replace the publication list with a single line, such as “Author of 12 peer-reviewed papers on water treatment”.</li>
        <li>Rewrite duties as results, as the <a href="/guides/resume-bullet-points">bullet point guide</a> shows.</li>
        <li>Name the tools and methods you used. They transfer even when the subject doesn’t.</li>
      </ul>

      <h2>Do they look different?</h2>
      <p>
        The short kind of CV uses the same sections and the same layout as a resume. Any of the{" "}
        <a href="/templates">templates here</a> will do for either one. Change the file name to match the word in the
        ad, for example “Ayesha-Rahman-CV.pdf”, and set the paper size to A4 or US Letter to suit the country.
      </p>
      <SheetFigure template="standard">
        The Standard template. In the US this is a resume; in the UK, Pakistan or Dubai the same page is a CV.
      </SheetFigure>
      <p>
        ResumeSummit is made for the one or two page version. A full academic CV with a long publication list is
        better kept in a word processor, where it can grow.
      </p>
    </Guide>
  );
}
