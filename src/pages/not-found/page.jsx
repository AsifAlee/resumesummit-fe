import { TextPage } from "@/components/content/text-page";

/** Built into 404.html. No ads here: Google doesn't allow them on error pages. */
export default function NotFoundPage() {
  return (
    <TextPage title="There’s no page at this address" tabTitle="Page not found">
      <p>The link may be old, or the address may have a typo. One of these might be what you were after:</p>
      <ul>
        <li><a href="/">The resume builder</a></li>
        <li><a href="/resumes">Your saved resumes</a></li>
        <li><a href="/guides">Resume guides</a></li>
      </ul>
      <p>
        If a link on this site brought you here, please <a href="/contact">tell us which one</a>.
      </p>
    </TextPage>
  );
}
