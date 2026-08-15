// Draft placeholder — have counsel review this page before publishing.
import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/LegalLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — ClinicPilot" },
      {
        name: "description",
        content: "How ClinicPilot collects, uses, and protects personal information, in line with PIPEDA.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="February 2026">
      <h2>Who we are</h2>
      <p>
        ClinicPilot ("we", "us") provides AI-powered patient communication automation for Canadian
        dental clinics. This policy explains what personal information we collect through our
        website, how we use it, and your rights. Questions? Email{" "}
        <a href="mailto:hello@clinic-pilot.ca">hello@clinic-pilot.ca</a>.
      </p>

      <h2>What we collect</h2>
      <p>When you use this website, we may collect:</p>
      <ul>
        <li>
          <strong>Demo request information</strong> — your name, clinic name, email address, and
          phone number when you book a demo.
        </li>
        <li>
          <strong>Correspondence</strong> — anything you send us by email or through our forms.
        </li>
        <li>
          <strong>Usage information</strong> — basic, privacy-respecting analytics such as pages
          visited and approximate location, used to understand how visitors use the site.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your inquiries and schedule demonstrations.</li>
        <li>To provide, operate, and improve our service.</li>
        <li>To send you information you've asked for — never spam.</li>
      </ul>
      <p>
        We do not sell, rent, or trade personal information to third parties, and we do not use it
        for any purpose other than those above without your consent.
      </p>

      <h2>PIPEDA and data residency</h2>
      <p>
        ClinicPilot is a Canadian service and handles personal information in accordance with the
        Personal Information Protection and Electronic Documents Act (PIPEDA). Personal information
        is stored in Canada. Where a third-party processor (such as our calendar booking provider)
        is involved, we select providers with appropriate safeguards.
      </p>

      <h2>Patient data</h2>
      <p>
        When ClinicPilot is used by a clinic, patient communication data is processed on the
        clinic's behalf for the purpose of operating the clinic's communications. The clinic
        remains responsible for obtaining patient consent to receive messages, including under
        Canada's Anti-Spam Legislation (CASL).
      </p>

      <h2>How we protect it</h2>
      <p>
        We use industry-standard safeguards — including encrypted connections and access controls —
        to protect personal information against unauthorized access, use, or disclosure. No method
        of transmission is completely secure, and we cannot guarantee absolute security.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep personal information only as long as needed for the purposes above, or as required
        by law, after which it is deleted or anonymized.
      </p>

      <h2>Your rights</h2>
      <p>
        Under PIPEDA you may request access to the personal information we hold about you, ask for
        corrections, or withdraw consent to certain uses. To make a request, email{" "}
        <a href="mailto:hello@clinic-pilot.ca">hello@clinic-pilot.ca</a> and we'll respond within
        30 days.
      </p>

      <h2>Cookies and third parties</h2>
      <p>
        This site uses web fonts served by Google Fonts and may use a third-party calendar provider
        for bookings. These providers may process basic technical data under their own privacy
        policies. You can disable cookies in your browser, though some parts of the site may behave
        differently.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. Changes will be posted on this page with an
        updated date. Material changes affecting how we handle personal information will be
        highlighted.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy or our privacy practices? Email{" "}
        <a href="mailto:hello@clinic-pilot.ca">hello@clinic-pilot.ca</a>.
      </p>
    </LegalLayout>
  );
}
