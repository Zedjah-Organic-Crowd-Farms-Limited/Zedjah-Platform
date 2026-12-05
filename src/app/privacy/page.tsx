import type { Metadata } from "next";
import LegalPage, { COMPANY } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Zedjah Organic Crowd Farms collects, uses and protects your personal data.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        {COMPANY.name} (&ldquo;Zedjah&rdquo;, &ldquo;we&rdquo;) respects your privacy. This page explains what
        personal data we collect when you use this website, why we collect it, and what choices you have.
      </p>

      <h2>Who we are</h2>
      <p>
        {COMPANY.name}, {COMPANY.address}. You can contact us at <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        We are responsible for the personal information described on this page.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Contact messages:</strong> your name, email address, and what you write to us.</li>
        <li><strong>Orders and subscriptions:</strong> your name, email, phone number, delivery details and what you ordered.</li>
        <li><strong>Payments:</strong> payments are handled by Paystack. We receive confirmation and a transaction reference. We never see or store your card details.</li>
        <li><strong>Analytics (only if you accept):</strong> which pages you visit, your device and browser, and an approximate location, collected by Google Analytics.</li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your messages and arrange services.</li>
        <li>To take payments, process orders and deliver them.</li>
        <li>To keep our records, meet legal obligations, and prevent fraud.</li>
        <li>To understand how the site is used and improve it, only if you have accepted analytics.</li>
      </ul>

      <h2>Who we share it with</h2>
      <ul>
        <li><strong>Paystack</strong>, to process payments.</li>
        <li><strong>Resend</strong>, to send our emails, such as order and contact notifications.</li>
        <li><strong>Google</strong>, for analytics, only if you accept.</li>
      </ul>
      <p>We do not sell your personal data.</p>

      <h2>How long we keep it</h2>
      <p>We keep personal information only for as long as we need it for the purposes above, or as the law requires.</p>

      <h2>Your rights</h2>
      <p>Under the Kenya Data Protection Act, 2019, you can:</p>
      <ul>
        <li>ask for a copy of your personal data;</li>
        <li>ask us to correct or delete it;</li>
        <li>object to or restrict how we use it;</li>
        <li>withdraw your consent at any time, using Cookie settings in the footer;</li>
        <li>complain to the Office of the Data Protection Commissioner (ODPC).</li>
      </ul>
      <p>To use any of these rights, email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>

      <h2>Keeping your data safe</h2>
      <p>
        We use reasonable safeguards, and our payment partner handles card details on its own secure pages.
        No website is completely secure, so please tell us straight away if you think your information has been misused.
      </p>

      <h2>Cookies</h2>
      <p>See our <a href="/cookies">Cookie Policy</a> for the cookies this site uses.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this page. The date at the top shows when it last changed.</p>
    </LegalPage>
  );
}
