import { Guide } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="resume-skills-section">
      <p>
        The skills section is read in two ways. Software and recruiters scan it for particular words. Then an
        interviewer picks an item and says, “Tell me about this one.” A good list survives both.
      </p>
      <h2>Choose from evidence, not from memory</h2>
      <p>
        Go through the lines you’ve written about your jobs and projects, and underline each tool, method or subject you
        used. Those are your real skills, already backed up. Then read the job ad and mark the ones it mentions. Items on
        both lists go first. Items only on yours follow if there’s room.
      </p>
      <p>
        An item that’s only in the ad needs a decision. If you have the skill but forgot to mention it, add it, and add a
        line that proves it. If you don’t have it, leave it out.
      </p>

      <h2>Be specific enough to be useful</h2>
      <div className="table">
        <table>
          <thead>
            <tr><th>Vague</th><th>Useful</th></tr>
          </thead>
          <tbody>
            <tr><td>Computer skills</td><td>Excel (lookups, pivot tables), QuickBooks, Google Workspace</td></tr>
            <tr><td>Design</td><td>Figma, Illustrator, print preparation</td></tr>
            <tr><td>Programming</td><td>Python, SQL, Git, unit testing</td></tr>
            <tr><td>Medical knowledge</td><td>Wound care, IV cannulation, triage, patient records</td></tr>
            <tr><td>Construction</td><td>Formwork, reading site drawings, tower scaffold assembly</td></tr>
            <tr><td>Marketing</td><td>Google Ads, email campaigns, basic HTML, Google Analytics</td></tr>
          </tbody>
        </table>
      </div>

      <h2>What about soft skills?</h2>
      <p>
        “Hard-working”, “team player” and “good communicator” cost nothing to write, so readers have learned to skip them.
        The qualities matter; the list is the wrong place for them. Show them in your experience:
      </p>
      <ul>
        <li><b>Communication:</b> “Presented monthly results to a board of eight.”</li>
        <li><b>Teamwork:</b> “Covered two colleagues’ accounts during a four-month vacancy.”</li>
        <li><b>Leadership:</b> “Supervised a night shift of twelve.”</li>
        <li><b>Problem solving:</b> “Traced a recurring stock error to a duplicate barcode.”</li>
      </ul>
      <p>
        There’s one exception. When an activity is really a skill with a method, it belongs in the list: conflict
        mediation, workshop facilitation, contract negotiation, sign language interpreting.
      </p>

      <h2>How many, and in what order</h2>
      <p>
        Eight to twelve is comfortable for most people. Technical roles can carry more if they’re grouped. A list of thirty
        makes the important ones harder to find and invites doubt about the rest. Put the most relevant first.
      </p>
      <p>Group a long list with short labels:</p>
      <blockquote>
        Languages: JavaScript, TypeScript, Python
        <br />
        Frameworks: React, Express
        <br />
        Tools: Git, Docker, PostgreSQL
      </blockquote>

      <h2>Showing how good you are</h2>
      <p>
        Skip the percentage bars and star ratings. Nobody can say what 80% of Photoshop is, and a low bar draws attention to
        a weakness. If level matters, use words that mean something:
      </p>
      <ul>
        <li><b>Daily use</b>, or a number of years: “SQL (daily use, five years)”.</li>
        <li><b>A certificate</b> with its name and year, if it’s recognised in your field.</li>
        <li><b>Basic</b> or <b>working knowledge</b> for something you can use with some help. That honesty makes the other items more believable.</li>
      </ul>
      <p>
        For spoken languages, use levels an employer can picture: native, fluent, professional, conversational, basic. If
        you have an official result such as an IELTS score or a CEFR level like B2, add it.
      </p>

      <h2>What to remove</h2>
      <ul>
        <li>Things everyone in your field can do, such as email for an office job.</li>
        <li>Software that’s no longer in use, unless the ad asks for it.</li>
        <li>Skills you’d rather not use again. If it’s on the page, you may be hired for it.</li>
        <li>Anything you couldn’t discuss for two minutes.</li>
      </ul>
      <p>
        That last test is the best one. Read down your list and imagine being asked about each item in turn. If you feel a
        small drop in your stomach, take that one off.
      </p>
    </Guide>
  );
}
