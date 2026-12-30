import { Guide, Rewrite } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="resume-with-no-experience">
      <p>
        Everyone hiring for a first job knows the applicants haven’t had one. They’re looking for signs that you’ll turn
        up, learn, and finish things. You very likely have evidence of all three; it just didn’t come with a payslip.
      </p>
      <h2>Take stock before you write</h2>
      <p>Spend twenty minutes listing anything from the last three or four years that fits one of these:</p>
      <ul>
        <li><b>Something you made:</b> a final-year project, a website, a short film, a dress, a repaired motorbike.</li>
        <li><b>Something you ran:</b> a society event, a cricket team, a fundraising stall, a class trip.</li>
        <li><b>Someone you helped:</b> tutoring a neighbour’s children, volunteering, caring for a relative.</li>
        <li><b>Work of any kind:</b> a family shop, summer jobs, online gigs, an internship of two weeks.</li>
        <li><b>Something you learned on purpose:</b> a course you finished, a language, a tool you taught yourself.</li>
      </ul>
      <p>
        Pick the four or five that say most about the job you want. A shop wants to hear about the fundraising stall. A
        software company wants to hear about the website.
      </p>

      <h2>A layout that suits a first resume</h2>
      <ol>
        <li>Name and contact details</li>
        <li>A two-sentence summary that says what you’ve studied and what you’re looking for</li>
        <li>Education, with your degree or latest certificate first</li>
        <li>Projects</li>
        <li>Work and volunteering, in one section if there’s only a little of each</li>
        <li>Skills and languages</li>
      </ol>
      <p>
        One page is enough. If it’s only three-quarters full, leave the space. White space looks better than a hobby
        section padded with “listening to music”.
      </p>

      <h2>Make education work harder</h2>
      <p>
        For now, your degree is your main experience, so give it more than a line. Add two to four relevant courses, your
        thesis or final project, and any prize or scholarship. Include your grade if it helps you. If it doesn’t, leave
        it off and be ready to answer if asked.
      </p>
      <Rewrite
        before="BSc Agriculture, 2022–2026"
        after="BSc Agriculture, 2022–2026. Final project: compared three drip irrigation schedules for tomatoes over one season on a half-acre plot, and presented the results to local growers."
      >
        The second version shows planning, patience, measurement and speaking to strangers, without naming any of them.
      </Rewrite>

      <h2>Write projects like jobs</h2>
      <p>
        Give each project a title, a date and two or three points. Say what it was for, what you did yourself, and how it
        turned out. If it was a group project, say how many of you there were and which part was yours.
      </p>
      <Rewrite
        before="Library management system (group project)"
        after="Library system for a school of 600 students. In a group of four, I designed the database and wrote the overdue-book reminders. The school librarian used it for a term."
      >
        Real users, even one librarian, are worth mentioning. So is a clear account of your share.
      </Rewrite>

      <h2>Small jobs count</h2>
      <p>
        Helping in a relative’s shop is work. Give it a plain title and dates, and describe it straightforwardly.
      </p>
      <Rewrite
        before="Helped in family business"
        after="Weekend assistant, family grocery shop, 2023–2025. Served customers, checked deliveries against invoices and kept the credit book."
      >
        Handling money and keeping records are exactly what a first employer hopes to see.
      </Rewrite>

      <h2>Choose skills you can demonstrate</h2>
      <p>
        “Microsoft Office” says little. “Excel: formulas, pivot tables, charts” says what you can do on your first
        morning. Leave out anything you’ve only watched a video about. There’s more in{" "}
        <a href="/guides/resume-skills-section">which skills to put on a resume</a>.
      </p>

      <h2>Mistakes first-time applicants make</h2>
      <ul>
        <li>Apologising: “Although I have no experience…”. Start with what you do have.</li>
        <li>Calling yourself an expert in something you started last term.</li>
        <li>Listing every school certificate back to childhood.</li>
        <li>Copying a sample objective word for word. Recruiters have read it many times.</li>
        <li>Sending the same page to a bank and a design studio.</li>
      </ul>

      <h2>If the page still feels empty</h2>
      <p>
        That’s useful to know, and you can fix it within weeks. Offer to build a simple site or spreadsheet for a local
        business. Volunteer for one event and take charge of one part of it. Finish one short course and make something
        with it. Each gives you a true line for the page and a story for the interview.
      </p>
    </Guide>
  );
}
