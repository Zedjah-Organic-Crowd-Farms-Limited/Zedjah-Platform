import type { Metadata } from "next";
import LegalPage, { COMPANY } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "The cookies and similar storage used on the Zedjah website, and how to control them.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" updated="December 2026">
      <p>
        This page explains the cookies and similar storage used on the {COMPANY.name} website, and how you can
        control them. You can change your choice at any time using <strong>Cookie settings</strong> in the footer.
      </p>

      <h2>Cookies we use</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Purpose</th>
            <th>Type</th>
            <th>Set by</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>zedjah-consent</code> (browser storage)</td>
            <td>Remembers your cookie choice.</td>
            <td>Essential</td>
            <td>Zedjah</td>
          </tr>
          <tr>
            <td>Payment cookies</td>
            <td>Needed to complete a card or mobile payment securely.</td>
            <td>Essential</td>
            <td>Paystack</td>
          </tr>
          <tr>
            <td><code>_ga</code>, <code>_ga_*</code></td>
            <td>Google Tag Manager and Google Analytics: count visits and show which pages are used. Only set if you accept analytics.</td>
            <td>Analytics</td>
            <td>Google</td>
          </tr>
        </tbody>
      </table>

      <h2>What we do not use</h2>
      <p>We do not use advertising or marketing cookies, and we do not sell data to advertisers.</p>

      <h2>Essential cookies</h2>
      <p>These are needed for the site and for payments to work. They do not need your consent, so they are always on.</p>

      <h2>Analytics cookies</h2>
      <p>
        Analytics cookies are off until you accept them. If you accept, Google Analytics is loaded and collects
        information such as pages visited, device, browser and approximate location. You can turn analytics off
        at any time in Cookie settings.
      </p>

      <h2>Your browser controls</h2>
      <p>
        You can also clear or block cookies in your browser settings. Blocking essential cookies may stop
        checkout from working.
      </p>

      <h2>Questions</h2>
      <p>Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
    </LegalPage>
  );
}
