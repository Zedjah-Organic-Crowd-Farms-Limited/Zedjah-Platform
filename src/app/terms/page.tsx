import type { Metadata } from "next";
import LegalPage, { COMPANY } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using the Zedjah website, shop, subscriptions and farm services.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>
        These terms apply when you use the {COMPANY.name} website, buy from the shop, sign up for a plan, or
        book a farm service. By using the site, you agree to them.
      </p>

      <h2>Using the website</h2>
      <p>
        Please use the site lawfully and do not interfere with how it works. We may restrict access if we
        believe it is being misused.
      </p>

      <h2>Shop orders</h2>
      <ul>
        <li>Prices are shown in Kenya shillings (KES).</li>
        <li>Prices and availability can change. The price shown when you order is the price you pay.</li>
        <li>Payment is taken through Paystack.</li>
        <li>Delivery times and charges are confirmed when you place your order.</li>
        <li>If something goes wrong with an order, contact us and we will put it right.</li>
      </ul>

      <h2>Farm services and subscriptions</h2>
      <ul>
        <li>Services are priced from our rate card. Rates on the Services page are guides, and your final quote is confirmed before you pay.</li>
        <li>For services, a 50% deposit is paid upfront, with the balance on completion.</li>
        <li>Travel and external costs are billed separately.</li>
        <li>Subscription renewal and cancellation are explained when you sign up.</li>
      </ul>

      <h2>Partner growers and listings</h2>
      <p>
        Some produce is grown by partner farmers. We will always tell you clearly where a product comes from.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The text, images, logos and designs on this site belong to {COMPANY.name} or are used with permission.
        Please do not copy them without asking.
      </p>

      <h2>Limits of liability</h2>
      <p>
        To the extent the law allows, we are not liable for indirect losses arising from your use of the site.
        Nothing in these terms limits any rights you have under Kenyan consumer law.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Kenya. Disputes are handled by the courts of Kenya.</p>

      <h2>Contact</h2>
      <p>
        {COMPANY.name}, {COMPANY.address}. Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
      </p>
    </LegalPage>
  );
}
