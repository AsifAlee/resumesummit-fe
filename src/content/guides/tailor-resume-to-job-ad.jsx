import { Guide, Rewrite } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="tailor-resume-to-job-ad">
      <p>
        Tailoring doesn’t mean rewriting your resume for every application, and it never means claiming things that
        aren’t true. It means choosing which true things go at the top. Once you have a solid general version, it takes
        fifteen or twenty minutes.
      </p>
      <h2>Read the ad twice</h2>
      <p>Here’s an invented but typical advertisement:</p>
      <blockquote>
        Operations coordinator for a growing furniture company. You will schedule deliveries for our fleet of eight
        vans, deal with customer queries when things go wrong, and keep stock records accurate in our inventory system.
        You are organised, calm under pressure and confident with Excel. Experience in logistics or retail preferred. A
        second language is a plus.
      </blockquote>
      <p>On the first reading, sort what they say into three groups:</p>
      <div className="table">
        <table>
          <thead>
            <tr><th>The daily work</th><th>What they’ll check</th><th>Nice to have</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Scheduling deliveries, solving customer problems, keeping stock records</td>
              <td>Excel, an inventory system, logistics or retail background</td>
              <td>A second language</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        On the second, look for the worry behind the words. “When things go wrong” and “calm under pressure” in the same
        short ad suggest that deliveries do go wrong. Whoever can show they’ve handled that will stand out more than
        someone who is merely “organised”.
      </p>

      <h2>Five changes to make</h2>
      <p>Suppose the applicant has spent four years as an assistant manager in an electronics shop.</p>
      <h3>1. The summary</h3>
      <Rewrite
        before="Assistant manager with four years of retail experience and strong communication skills."
        after="Assistant manager with four years in electronics retail, covering stock control, delivery bookings and customer problems. Used to rearranging a day’s plan when a delivery falls through."
      >
        It’s the same job, described from the side that this employer cares about.
      </Rewrite>
      <h3>2. The order of bullet points</h3>
      <p>
        In the general version, sales targets came first. Here, the lines on stock and deliveries move to the top and
        sales drops to third. Nothing is deleted. Only the order changes, and that costs one minute.
      </p>
      <h3>3. The wording of one or two lines</h3>
      <Rewrite
        before="Coordinated with suppliers and customers."
        after="Booked 15 to 20 home deliveries a week with two courier firms, and called customers the same day when one was delayed."
      >
        The general line hid the most relevant thing this person had done.
      </Rewrite>
      <h3>4. The skills</h3>
      <p>
        Excel goes first, with detail: “Excel (stock sheets, lookups, pivot tables)”. The shop’s own inventory system gets
        a mention by name, because having learned one is evidence of being able to learn another. Skills that have
        nothing to do with this job can go.
      </p>
      <h3>5. The languages</h3>
      <p>
        The ad asks for a second language, so the languages section stays, with an honest level. For a different job it
        might have been cut to save space.
      </p>

      <h2>What if you don’t meet every requirement?</h2>
      <p>
        Advertisements often describe an ideal person. Separate the fixed requirements, such as a licence, a legal
        permission to work or a professional registration, from preferences. If you’re missing a fixed one, the
        application is unlikely to succeed. If you’re missing a preference but can do most of the daily work, apply, and
        show the closest thing you’ve done.
      </p>
      <p>
        Don’t fill the hole with a claim. “Familiar with SAP” from someone who has never opened it will last until the
        first question. “Learned two inventory systems on the job” is true and answers the same concern.
      </p>

      <h2>Keep a master copy</h2>
      <p>
        Keep one long version with everything in it: every job, every good line, every project. Nobody sees it. For each
        application, make a copy and cut it down. In ResumeSummit you can duplicate a resume from your list, rename the
        copy after the employer and edit that, so the original stays whole.
      </p>
      <p>
        Save the advertisement as well. Listings disappear once they close, and you’ll want to reread it the night before
        the interview.
      </p>

      <h2>A quick check</h2>
      <p>
        Put the ad and your resume next to each other. For each item of daily work, can you point to a line that shows
        it? Is at least one of those lines in the top third of the page? Do you use the same names for things as they do?
        If so, it’s ready to send.
      </p>
    </Guide>
  );
}
