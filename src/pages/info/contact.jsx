import { TextPage } from "@/components/content/text-page";
import { CONTACT } from "@/lib/constants";

export default function ContactPage() {
  return (
    <TextPage title="Contact" intro="Questions, suggestions and corrections are all welcome.">
      <p>
        <b>Email:</b> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <br />
        <b>WhatsApp:</b>{" "}
        <a href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
          {CONTACT.whatsapp}
        </a>
      </p>
      <h2>Something isn’t working</h2>
      <p>
        Tell us what you were doing, what happened instead, and which browser and device you’re using. A screenshot
        helps, but cover your phone number and address first if they’re in it.
      </p>
      <h2>Your account or your data</h2>
      <p>
        To have your account and saved resumes deleted, or to ask for a copy of what we hold, email us from the
        address you signed up with. If you use ResumeSummit as a guest, your resumes are only in your browser, so we
        can’t see or recover them.
      </p>
      <h2>A mistake in a guide</h2>
      <p>
        Hiring customs differ between countries and change over time. If something in a guide is wrong where you
        live, tell us the page and what it should say.
      </p>
    </TextPage>
  );
}
