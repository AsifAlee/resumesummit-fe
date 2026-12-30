import { Guide, Rewrite } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="resume-bullet-points">
      <p>
        “Responsible for managing social media accounts” tells a reader what was on your job description. It doesn’t
        tell them whether you did it, did it well, or did it once. Everyone who held that job could write the same
        line. A good bullet point is one that only you could have written.
      </p>
      <h2>Three questions for every line</h2>
      <ol>
        <li><b>What did you do?</b> Start with a plain verb: built, trained, repaired, negotiated, planned.</li>
        <li><b>To what, and how much of it?</b> Name the thing and its size.</li>
        <li><b>What was different afterwards?</b> Faster, cheaper, safer, fewer complaints, more of something.</li>
      </ol>
      <p>
        You won’t always have an answer to the third question. A line that answers the first two well is still far
        better than a duty.
      </p>

      <h2>Before and after</h2>
      <h3>Shop assistant</h3>
      <Rewrite
        before="Responsible for serving customers and handling cash."
        after="Served around 150 customers a day at the busiest till, and trained four new staff on the cash system."
      >
        The number gives the pace of the work. Training others shows that somebody trusted them with it.
      </Rewrite>
      <h3>Accountant</h3>
      <Rewrite
        before="Handled monthly closing and reports."
        after="Shortened month-end closing from nine working days to five by reconciling supplier accounts weekly."
      >
        It gives the result and also how it was done, which is the part an interviewer will ask about.
      </Rewrite>
      <h3>Teacher</h3>
      <Rewrite
        before="Taught mathematics to secondary classes."
        after="Taught mathematics to five classes of 35 students, and ran a weekly support session for those who had failed their mid-year exam."
      >
        There’s no claim about results, but the scale and the extra effort are both clear.
      </Rewrite>
      <h3>Software developer</h3>
      <Rewrite
        before="Worked on the backend using Node.js and MongoDB."
        after="Rebuilt the order search in Node.js and MongoDB, bringing a typical search from four seconds to under one."
      >
        The tools are still there for anyone scanning for them. Now they’re attached to something that got better.
      </Rewrite>
      <h3>Driver</h3>
      <Rewrite
        before="Delivered goods to customers on time."
        after="Drove a daily route of 30 to 40 deliveries across the city for three years without an accident."
      >
        A clean record over time is a result. So are attendance, repeat clients and inspections passed.
      </Rewrite>

      <h2>When you don’t have numbers</h2>
      <p>
        Most people were never handed a chart of their impact. You can usually still count something honestly. How
        many people did you work with, serve, or answer to? How often did the task come round: daily, every quarter?
        How big was the budget, building, class, fleet or list? What happened before you changed it?
      </p>
      <p>
        Estimates are fine if you’d be comfortable explaining them. Write “about 40” or “30 to 40”, not a suspiciously
        exact 37.5%. If you can’t say where a figure came from, take it out: it’s the first thing you’ll be asked
        about.
      </p>
      <p>Some results aren’t numbers at all:</p>
      <ul>
        <li>Your way of doing it became the way everyone did it.</li>
        <li>You were asked to take on the next one, or to train others.</li>
        <li>A problem that kept coming back stopped coming back.</li>
        <li>You did it first, alone, or under an unusual constraint.</li>
      </ul>

      <h2>Share the credit accurately</h2>
      <p>
        If a team of six launched the product, don’t write as if you launched it alone. Say what your part was: “Wrote
        the payment module for a booking app launched by a team of six.” This reads as more believable, and it
        prevents an awkward moment when the interviewer turns out to know someone from the project.
      </p>

      <h2>Small rules that keep lines readable</h2>
      <ul>
        <li>Use the past tense for past jobs. For your current one, use the present for ongoing work and the past for things you’ve finished.</li>
        <li>Leave out “I” and “my”; the reader knows whose resume it is.</li>
        <li>Keep each point to one or two lines. If it needs three, it’s probably two points.</li>
        <li>Put the strongest point first under each job. The later ones may not be read.</li>
        <li>Vary the verbs, but don’t reach for odd ones. “Led” is better than “spearheaded”.</li>
      </ul>

      <h2>A way to get started</h2>
      <p>
        For each job, set a timer for ten minutes and write down everything you did, badly. Then ask of each item:
        would they have noticed if I’d stopped? The ones where the answer is yes are your bullet points. Keep the best
        three to five and save the rest in a separate file, because a different application may need them.
      </p>
    </Guide>
  );
}
