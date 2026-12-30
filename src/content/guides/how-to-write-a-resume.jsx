import { Guide, SheetFigure } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="how-to-write-a-resume">
      <p>
        A resume has one job: to get you into the next conversation. The person reading it wants to know, quickly,
        whether you have done something close enough to the work they need done. Every section below either helps
        answer that or can go.
      </p>
      <h2>Write it in a different order from the one it’s read in</h2>
      <p>
        The page starts with your name and a summary, but those are hard to write first. This order is easier,
        because each step gives you material for the next:
      </p>
      <ol>
        <li>Contact details, because they take two minutes.</li>
        <li>Jobs, titles and dates, without any description.</li>
        <li>Two to five lines under each job.</li>
        <li>Education.</li>
        <li>Skills, taken from what you’ve just written about your jobs.</li>
        <li>The summary, last, when you can see what the page adds up to.</li>
      </ol>

      <h2>Contact details</h2>
      <p>
        You need your name, a phone number you answer, an email address, and your city and country. Add a website or
        profile link only if it shows your work or repeats your history accurately. Open the link yourself first.
      </p>
      <p>
        Include the country code in your phone number if you might apply abroad. Use an email address made from your
        name; a joke address from school is a small distraction you can remove for free. A full street address isn’t
        needed at this stage.
      </p>

      <h2>Summary</h2>
      <p>
        Two or three sentences that say what you do, how long or in what setting you’ve done it, and what you’re good
        at. It earns its place when your job titles don’t tell the whole story, or when you’re changing direction.
        There are patterns and samples in{" "}
        <a href="/guides/resume-summary-examples">how to write a resume summary</a>.
      </p>

      <h2>Experience</h2>
      <p>
        List your most recent job first. For each one give the title, the employer, and the month and year you
        started and finished. Then describe the work in short bullet points.
      </p>
      <p>
        Give space according to relevance, not length of service. The last two jobs usually deserve the most lines. A
        job from twelve years ago may need only its title and dates. If a title was peculiar to your company, add a
        plain version: “Customer Happiness Lead (customer support manager)”.
      </p>
      <p>
        The lines under each job matter more than anything else on the page. They should say what changed because you
        were there, and <a href="/guides/resume-bullet-points">the bullet point guide</a> shows how to get from a duty
        to a result.
      </p>

      <h2>Education</h2>
      <p>
        Put the qualification, the school and the year you finished. Once you have a few years of work behind you,
        education moves below experience and shrinks to a line or two each. New graduates can do the opposite.
      </p>
      <p>
        Include a grade if it’s strong or the employer asks for it, and always say what it’s out of. A CGPA of 3.4
        means one thing out of 4 and another out of 5. If you studied under a system the reader may not know, name
        the nearest equivalent in brackets.
      </p>

      <h2>Skills and languages</h2>
      <p>
        Choose eight to twelve skills that the job calls for and that you could talk about for a few minutes. Name
        real things: tools, methods, licences, kinds of equipment. For languages, give a level for each one, since
        “French” alone could mean anything from a school course to a first language.
      </p>

      <h2>Extra sections</h2>
      <p>
        Projects, certifications, volunteering, publications and awards can each have a heading if they support your
        application. One strong project is a reason to add the section. An empty-looking section with one weak line
        is a reason to leave it out.
      </p>
      <SheetFigure template="margin">
        A complete sample: a short summary, three jobs with the most space given to the latest, then education, skills
        and languages. This is the Margin template.
      </SheetFigure>

      <h2>What to leave out</h2>
      <ul>
        <li>“References available on request”. Employers will ask when they want them.</li>
        <li>An objective that describes what you want and not what you offer.</li>
        <li>Reasons for leaving each job, and your past salary.</li>
        <li>School results from long ago, once you have a higher qualification.</li>
        <li>Anything you couldn’t explain in an interview.</li>
      </ul>

      <h2>Check it before you send it</h2>
      <ol>
        <li>Read it aloud. You’ll hear missing words that your eyes skip.</li>
        <li>Check every date against your own records, and make sure jobs don’t overlap by accident.</li>
        <li>Ring the phone number and send a message to the email address.</li>
        <li>Ask someone to look at it for fifteen seconds, then tell you what you do. If they can’t, work on the top third.</li>
        <li>Name the file so it makes sense in someone else’s folder: “Ayesha-Rahman-Resume.pdf”, not “final2.pdf”.</li>
      </ol>
    </Guide>
  );
}
