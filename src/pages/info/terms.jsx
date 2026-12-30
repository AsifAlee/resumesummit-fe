import { TextPage } from "@/components/content/text-page";
import { CONTACT } from "@/lib/constants";

export default function TermsPage() {
  return (
    <TextPage
      title="Terms of use"
      intro="By using ResumeSummit you agree to these terms. If you don’t agree with them, please don’t use the site."
      updated="2026-12-29"
    >
      <h2>The service</h2>
      <p>
        ResumeSummit lets you write a resume, choose how it looks and download it, free of charge. Features may
        change, and the site may sometimes be unavailable. Keep your own copy of any resume you rely on.
      </p>
      <h2>Your resume is yours</h2>
      <p>
        You keep all rights to what you write and upload. You allow us to store and process it only so that we can
        provide the service to you. You may use the files you download for any lawful purpose, including in the
        templates’ designs.
      </p>
      <h2>What we ask of you</h2>
      <ul>
        <li>Enter details that are true and that you have the right to use, including any photo.</li>
        <li>Keep your password to yourself, and tell us if you think someone else has it.</li>
        <li>Don’t use the site to impersonate someone, break the law, or send harmful code.</li>
        <li>Don’t try to get into other people’s accounts, or overload or disrupt the service.</li>
      </ul>
      <p>We may close accounts that break these rules.</p>
      <h2>The guides</h2>
      <p>
        The guides are general information. They aren’t legal or career advice for your particular situation, and we
        can’t promise that a resume made here will lead to an interview or a job. The text of the guides and the
        design of the site belong to ResumeSummit. You’re welcome to link to them and quote short passages.
      </p>
      <h2>Ads and links</h2>
      <p>
        Some pages show ads or link to other websites. We don’t control those sites and aren’t responsible for what
        they say or sell.
      </p>
      <h2>Responsibility</h2>
      <p>
        The service is provided as it is. As far as the law allows, we aren’t liable for losses that come from using
        it, such as a missed opportunity or lost data. Nothing here limits rights that the law says can’t be
        limited.
      </p>
      <h2>Changes and questions</h2>
      <p>
        If these terms change, the new version will appear here with a new date. Write to{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> with any questions. The{" "}
        <a href="/privacy">privacy policy</a> explains how your data is handled.
      </p>
    </TextPage>
  );
}
