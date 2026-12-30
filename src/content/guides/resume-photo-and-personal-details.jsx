import { Guide, SheetFigure } from "@/components/content/text-page";

export default function Page() {
  return (
    <Guide slug="resume-photo-and-personal-details">
      <p>
        A resume that looks normal in Dubai can look odd in Toronto. The biggest differences are in the personal details:
        photo, date of birth, marital status, nationality. In general, follow the custom of the country you’re applying to,
        not the one you’re in.
      </p>
      <h2>What’s usual where</h2>
      <div className="table">
        <table>
          <thead>
            <tr><th>Applying to</th><th>Photo</th><th>Other personal details</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>United States, Canada</td>
              <td>Leave it out</td>
              <td>No age, marital status, religion or nationality. City and state or province are enough.</td>
            </tr>
            <tr>
              <td>United Kingdom, Ireland, Australia, New Zealand</td>
              <td>Leave it out</td>
              <td>Same as above. Mention your right to work if the employer may wonder.</td>
            </tr>
            <tr>
              <td>Germany, Austria, Switzerland</td>
              <td>Traditional and still common, but optional</td>
              <td>Date of birth and nationality often appear, though they’re increasingly left out.</td>
            </tr>
            <tr>
              <td>Gulf countries</td>
              <td>Often included</td>
              <td>Nationality, visa status and notice period are often expected.</td>
            </tr>
            <tr>
              <td>Pakistan, India, Bangladesh</td>
              <td>Varies by employer</td>
              <td>Older formats list father’s name, religion and ID number. Private employers rarely need them now.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        These are general customs, and individual employers differ. If the advertisement or application form asks for
        something specific, follow it. Government posts in particular may have a fixed form.
      </p>

      <h2>Why some countries avoid them</h2>
      <p>
        Many countries have laws against choosing staff by age, sex, religion, ethnicity or family situation. Employers there
        prefer not to see those details at all, so nobody can say they influenced a decision. Including a photo in an
        application to a US company won’t usually get you rejected, but it can make the recruiter’s job harder and it uses
        space you could fill with evidence.
      </p>

      <h2>Leave these out almost everywhere</h2>
      <ul>
        <li>
          <b>National ID, passport or social security numbers.</b> Your resume will be copied and forwarded. An employer who
          needs these will ask after making an offer.
        </li>
        <li><b>Bank details</b>, for the same reason. Anyone who asks for them before an interview deserves suspicion.</li>
        <li><b>Your full street address.</b> The city and country tell an employer what they need to know.</li>
        <li><b>Height, weight and health</b>, except for the few jobs with a stated physical requirement.</li>
        <li><b>Your parents’ names and occupations</b>, unless an official form requires them.</li>
        <li><b>Your referees’ phone numbers.</b> They’re someone else’s personal details. Give them when asked, and with permission.</li>
      </ul>

      <h2>Details worth adding when they answer a question</h2>
      <p>
        Some facts belong on the page because the employer would otherwise wonder. If you’re applying from abroad, say so and
        say when you could move: “Based in Lahore, able to relocate from March.” If you have the right to work in the
        country, state it. If the job involves driving, mention your licence and its class.
      </p>

      <h2>If you do include a photo</h2>
      <ul>
        <li>Head and shoulders, facing the camera, with your face filling a good part of the frame.</li>
        <li>A plain background and daylight from in front of you. Standing opposite a window works well.</li>
        <li>What you’d wear to the interview.</li>
        <li>Taken in the last couple of years, so they recognise you when you arrive.</li>
        <li>No filters, sunglasses, or a friend’s shoulder at the edge of the crop.</li>
      </ul>
      <p>
        A phone camera is good enough. Ask someone else to take it, since a photo taken at arm’s length changes the shape of
        your face.
      </p>
      <SheetFigure template="docket" accent="ink">
        A layout without a photo, the usual choice for the US, Canada, the UK and Australia. This is the Docket template.
      </SheetFigure>

      <h2>Applying in more than one country?</h2>
      <p>
        Keep two versions. Make the one without a photo first, since it’s accepted most widely, then duplicate it and add the
        photo and extra details for the places that expect them. Check the paper size at the same time, as{" "}
        <a href="/guides/resume-length-and-format">A4 and US Letter</a> divide along similar lines.
      </p>
    </Guide>
  );
}
