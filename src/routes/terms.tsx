// Draft placeholder — have counsel review this page before publishing.
import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/LegalLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — ClinicPilot" },
      {
        name: "description",
        content: "The terms under which Canadian dental clinics use ClinicPilot's automation services.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="February 2026">
      <h2>1. Acceptance of these terms</h2>
      <p>
        By booking a demo or using ClinicPilot ("the Service"), you agree to these Terms of
        Service. If you're using the Service on behalf of a clinic, you confirm you have authority
        to bind that clinic.
      </p>

      <h2>2. The Service</h2>
      <p>
        ClinicPilot provides AI-assisted patient communication automation for dental practices,
        including missed-call auto-replies, appointment reminders, FAQ chat, review requests, and
        patient recall. We provide the Service on a subscription basis as described on our website
        and in your order.
      </p>

      <h2>3. Fees and billing</h2>
      <ul>
        <li>Plans are billed monthly in Canadian dollars at the published rates.</li>
        <li>A one-time setup fee covers onboarding, customization, and integration.</li>
        <li>There are no long-term contracts. You may cancel anytime, effective at the end of the
          current billing period, and we won't ask for reasons.</li>
      </ul>

      <h2>4. Your responsibilities</h2>
      <p>As a subscriber, you agree that:</p>
      <ul>
        <li>
          You will obtain all necessary patient consent before sending automated messages,
          including as required under Canada's Anti-Spam Legislation (CASL) and applicable
          provincial privacy laws.
        </li>
        <li>You will keep your contact and billing information accurate and current.</li>
        <li>
          You will not use the Service to send unlawful, deceptive, or harmful communications.
        </li>
        <li>
          Emergencies remain your responsibility: the Service is a support tool and does not
          replace professional judgment or emergency care.
        </li>
      </ul>

      <h2>5. No medical advice</h2>
      <p>
        ClinicPilot is a communication and automation tool, not a medical device. It does not
        diagnose, treat, or provide medical advice. Clinical decisions remain with licensed
        professionals at your clinic.
      </p>

      <h2>6. Availability and changes</h2>
      <p>
        We work hard to keep the Service available, but we do not guarantee uninterrupted access.
        We may update, add, or remove features as the product evolves, and we'll give reasonable
        notice of material changes that affect your use.
      </p>

      <h2>7. Intellectual property</h2>
      <p>
        The Service, including its software, branding, and content, is owned by ClinicPilot. We
        grant you a limited, non-exclusive right to use the Service during your subscription. Your
        clinic's data remains yours.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, ClinicPilot's total liability arising from or
        related to the Service is limited to the fees you paid in the three months before the
        claim. We are not liable for indirect, incidental, or consequential damages, including lost
        revenue or missed appointments, beyond what the law requires us to accept.
      </p>

      <h2>9. Governing law</h2>
      <p>
        These terms are governed by the laws of the Province of Ontario and the laws of Canada
        applicable therein.
      </p>

      <h2>10. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. Continued use of the Service after changes
        take effect constitutes acceptance of the updated terms.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <a href="mailto:hello@clinic-pilot.ca">hello@clinic-pilot.ca</a>.
      </p>
    </LegalLayout>
  );
}
