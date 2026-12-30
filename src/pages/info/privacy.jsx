import { TextPage } from "@/components/content/text-page";
import { CONTACT } from "@/lib/constants";

export default function PrivacyPage() {
  return (
    <TextPage
      title="Privacy policy"
      intro="A resume holds a lot about you. This page says what ResumeSummit stores, where, and who else is involved."
      updated="2026-12-29"
    >
      <h2>If you use ResumeSummit as a guest</h2>
      <p>
        Your resumes, including any photo, are stored in your own browser and are not sent to us. Clearing your
        browser’s data deletes them. Anyone who uses the same browser profile can open them, so be careful on a
        shared computer.
      </p>
      <h2>If you create an account</h2>
      <p>We store:</p>
      <ul>
        <li>your name and email address;</li>
        <li>your password in hashed form, which means we can’t read it;</li>
        <li>
          the resumes you save and everything you put in them, such as contact details, work history, education and
          a photo if you add one.
        </li>
      </ul>
      <p>
        We use this to sign you in, save your resumes and show them on your other devices. Resumes you made as a
        guest in the same browser are added to the account. We don’t sell your resume or account details, share
        them with employers or recruiters, or use them to choose ads.
      </p>
      <h2>What is kept in your browser</h2>
      <p>
        ResumeSummit uses your browser’s local storage to keep you signed in and to hold changes that haven’t been
        saved online yet. It uses session storage, which is cleared when you close the tab, for small things such as
        a name typed into the home page’s demo. PDF and Word files are made in your browser.
      </p>
      <h2>Advertising</h2>
      <p>
        The home page and the guides may show ads from Google AdSense. The pages where you sign in, edit or download
        a resume don’t load the ad script.
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this
          website or other websites.
        </li>
        <li>
          Google’s use of advertising cookies lets it and its partners serve ads to you based on your visits to this
          site and other sites on the internet.
        </li>
        <li>
          You can turn off personalised advertising in{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google’s Ads Settings</a>.
          You can also opt out of some other vendors’ personalised advertising at{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
        </li>
      </ul>
      <p>
        Google explains what it collects in{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          How Google uses information from sites or apps that use its services
        </a>
        .
      </p>
      <h2>Hosting and measurement</h2>
      <p>
        The site is hosted by Vercel, which handles technical details of each request, such as your IP address, in
        order to deliver pages. We use Vercel Web Analytics and Speed Insights to see which pages are visited and
        how quickly they load. Accounts and resumes are kept in our database. If you ask to reset your password, an
        email service sends the link to your address. The companies that host the site and the database and send
        our emails process this information for us so the service can run.
      </p>
      <h2>Keeping and deleting your data</h2>
      <p>
        You can edit or delete any resume from your list of resumes. We keep your account and what’s in it until you
        ask us to delete it. To do that, or to ask for a copy or a correction, email{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> from the address on the account. Depending on where
        you live, the law may give you these and other rights over your data, including the right to complain to a
        data protection authority.
      </p>
      <h2>Children</h2>
      <p>ResumeSummit isn’t meant for children under 13, and we don’t knowingly collect their details.</p>
      <h2>Changes</h2>
      <p>
        If this policy changes, the new version will appear here with a new date at the top. Questions are welcome
        at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    </TextPage>
  );
}
