import { Guide, Rewrite } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="career-gaps-on-a-resume">
      <p>
        People stop working to raise children, study, recover, care for parents, move country or look for a job in a bad
        year. A gap is ordinary. What makes a reader hesitate is a gap that seems to be hidden, because then they have to
        guess, and guesses tend to be worse than the facts.
      </p>
      <h2>Decide whether it needs a mention</h2>
      <ul>
        <li><b>A few months between jobs:</b> usually no explanation needed.</li>
        <li><b>Six months to a year:</b> one line helps, especially if it was recent.</li>
        <li><b>More than a year:</b> give it its own entry, with dates.</li>
        <li><b>Long ago:</b> if you’ve worked steadily since, leave it alone.</li>
      </ul>

      <h2>Give it an entry like any other</h2>
      <p>
        Use a plain title, dates and, if there’s something to say, one or two lines. You aren’t obliged to give private
        reasons. “Family responsibilities” or “health reasons, now resolved” is enough, and you don’t need to add details
        that you wouldn’t want to discuss with a stranger.
      </p>
      <Rewrite
        before="(Nothing between March 2022 and June 2024)"
        after="Career break to care for a parent, March 2022 to June 2024. Kept my bookkeeping certificate current and did the accounts for a local charity."
      >
        It covers the dates, gives a short reason, and shows that the skills are still in use.
      </Rewrite>
      <p>
        If you didn’t do anything connected with work, don’t invent it. “Full-time parent, 2021 to 2024” is a complete entry
        by itself.
      </p>

      <h2>Should you list only years?</h2>
      <p>
        Writing “2021–2023” instead of months is common, and for older jobs it’s fine. For recent ones it can work against
        you: many application forms ask for months anyway, and a mismatch looks worse than the gap. Use one format
        throughout, and never stretch dates to cover a hole. Employment dates are one of the easiest things for an employer
        to check.
      </p>

      <h2>After a layoff</h2>
      <p>
        You don’t need to give a reason for leaving on your resume. If the closure or cut is widely known, a neutral note
        can help: “Role ended when the Karachi office closed.” Keep it to the fact. Your lines about what you achieved there
        matter much more than how it ended.
      </p>

      <h2>Several short jobs</h2>
      <p>A string of six-month stays can look restless even when each had a good reason. Three ways to make it clearer:</p>
      <ul>
        <li><b>Label contracts as contracts.</b> “Site engineer (nine-month contract)” answers the question before it’s asked.</li>
        <li>
          <b>Group similar work.</b> Put freelance or agency jobs under one heading, such as “Freelance photographer,
          2021–2024”, and list the main clients beneath it.
        </li>
        <li>
          <b>Leave out a very short job</b> if it adds nothing and leaves no worrying hole. A resume is a selection. But if
          a form asks for your complete history, include it there.
        </li>
      </ul>

      <h2>Changing career</h2>
      <p>
        Here the problem isn’t missing time but time that seems to belong to somebody else’s career. Keep your jobs in date
        order, and change what you say about them. Pick out the parts that carry over and lead with those.
      </p>
      <Rewrite
        before="Hotel receptionist. Checked guests in and out."
        after="Hotel receptionist. Resolved 10 to 15 guest problems a shift, logged each one in the booking system and handed open cases to the next shift."
      >
        This was written for a job on an IT help desk. The daily work turns out to be much the same.
      </Rewrite>
      <p>
        Say in your summary that you’re making a change, so the reader doesn’t think you applied by mistake. There’s an
        example in <a href="/guides/resume-summary-examples">the summary guide</a>. A recent course or project in the new
        field helps, because it shows that the move has already started.
      </p>

      <h2>Think twice about the “functional” resume</h2>
      <p>
        You may be advised to drop the dates and organise everything by skill. Recruiters know this format, and they know why
        people use it, so it can draw attention to the thing you hoped to hide. A better compromise is a short group of key
        skills near the top, followed by a normal dated history.
      </p>

      <h2>Prepare two sentences for the interview</h2>
      <p>
        You’ll probably be asked, so have an answer ready: what happened, then why you’re ready now. “I took two years out
        when my son was born. He’s started nursery, and I’ve spent the last three months getting up to date with the new
        reporting rules.” Then stop. A calm, short answer tells them it isn’t a problem.
      </p>
    </Guide>
  );
}
