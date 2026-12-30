import { TextPage } from "@/components/content/text-page";
import { TEMPLATES } from "@/lib/constants";

export default function AboutPage() {
  return (
    <TextPage
      title="About ResumeSummit"
      tabTitle="About"
      intro="ResumeSummit is a free resume builder. You fill in a form, and the finished page takes shape beside it."
    >
      <h2>Why it works the way it does</h2>
      <p>
        Most of the effort in a resume should go into deciding what to say. In a word processor, a lot of it goes
        into tab stops, bullet spacing and a last line that won’t stay on page one. ResumeSummit takes care of the
        layout: you type your details once, and any of the {TEMPLATES.length} templates can set them.
      </p>
      <p>
        A yellow marker shows where the line you’re editing sits on the page, so you can judge a sentence where a
        recruiter will read it. Before you download, it checks for the things that are easy to miss: a phone number
        left out, a job without dates, a resume that runs past two pages.
      </p>
      <h2>What it doesn’t do</h2>
      <p>
        It doesn’t write your resume for you, score it, or promise interviews. No tool can know what you did at
        work. The <a href="/guides">guides</a> explain what belongs in each section and why, so the words can stay
        yours.
      </p>
      <h2>How it’s paid for</h2>
      <p>
        Everything in the builder is free, and there’s no paid plan. Advertising on the home page and the guides
        pays for running the site. The editor and download screens carry no ads, and your resume never carries our
        name.
      </p>
      <h2>Your details</h2>
      <p>
        You can use ResumeSummit without an account, in which case your resumes stay in your browser. With an
        account they’re saved online so you can open them elsewhere. The <a href="/privacy">privacy policy</a> sets
        out what is stored and how to have it deleted.
      </p>
      <h2>Get in touch</h2>
      <p>
        Found a mistake in a guide, or something in the builder that gets in your way?{" "}
        <a href="/contact">Send us a message</a>.
      </p>
    </TextPage>
  );
}
