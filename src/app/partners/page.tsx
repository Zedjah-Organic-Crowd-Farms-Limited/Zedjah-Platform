import type { Metadata } from "next";
import { Handshake, Sprout, Building, Users, Droplets, Sun, Leaf } from "lucide-react";
import PaystackCheckoutButton from "@/components/payments/PaystackCheckoutButtonWrapper";
import styles from "./partners.module.css";

export const metadata: Metadata = {
  title: "Partner With Us | Zedjah",
  description: "Join hands with Zedjah to create a sustainable agricultural ecosystem.",
};

const AUDIENCES = [
  {
    icon: Sprout,
    title: "NGOs & Non-Profits",
    text: "Collaborate with us on community resilience projects and food security programs.",
  },
  {
    icon: Building,
    title: "Corporate & Retail",
    text: "Source high-quality organic produce directly from our network of trained farmers.",
  },
  {
    icon: Users,
    title: "Investors",
    text: "Invest in scalable agroecology systems with a strong socio-economic ROI.",
  },
];

const TIERS = [
  {
    icon: Droplets,
    title: "Buy Farm Tools",
    desc: "Provides organic seeds and basic hand tools.",
    price: "KES 2,500",
    amount: 2500,
    label: "Fund Tools",
    itemName: "FundTools",
    buttonClass: "btn btn-outline",
    featured: false,
  },
  {
    icon: Sun,
    title: "Pay for Training",
    desc: "Funds a full month of farming education.",
    price: "KES 10,000",
    amount: 10000,
    label: "Fund Training",
    itemName: "FundTraining",
    buttonClass: "btn btn-accent",
    featured: true,
  },
  {
    icon: Leaf,
    title: "Support a Farm",
    desc: "Provides machinery access and market support.",
    price: "KES 25,000",
    amount: 25000,
    label: "Support Now",
    itemName: "SupportFarm",
    buttonClass: "btn btn-outline",
    featured: false,
  },
];

export default function PartnersPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero} id="partners-hero">
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.eyebrow}>Partnerships</span>
          <h1 className={styles.heroTitle}>Let&apos;s grow a forest together.</h1>
          <p className={styles.heroLead}>
            A single seed can grow a tree, but it takes a community to grow a forest.
            Whether you&apos;re an NGO, a corporate entity, or a research institution, your partnership is the sunlight we need to scale agroecology across the region.
          </p>
        </div>
      </section>

      {/* Audiences */}
      <section className={styles.audiences} id="partners-audiences">
        <div className="container">
          <div className={styles.audienceGrid}>
            {AUDIENCES.map(({ icon: Icon, title, text }) => (
              <div key={title} className={styles.audience}>
                <span className={styles.audienceIcon} aria-hidden="true">
                  <Icon size={28} />
                </span>
                <h3 className={styles.audienceTitle}>{title}</h3>
                <p className={styles.audienceText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support a Farmer */}
      <section className={styles.support} id="partners-support">
        <div className="container">
          <div className={styles.supportHead}>
            <h2 className={styles.sectionTitle}>Support a Farmer</h2>
            <p className={styles.sectionIntro}>
              You can also partner with us directly by funding tools, education, and resources for our local farmers in Kenya.
            </p>
          </div>

          <div className={styles.tierGrid}>
            {TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div key={tier.title} className={`${styles.tier} ${tier.featured ? styles.tierFeatured : ""}`}>
                  <span className={styles.tierIcon} aria-hidden="true">
                    <Icon size={120} />
                  </span>
                  {tier.featured && <span className={styles.tierBadge}>Most Popular</span>}
                  <h3 className={styles.tierTitle}>{tier.title}</h3>
                  <p className={styles.tierDesc}>{tier.desc}</p>
                  <h2 className={styles.tierPrice}>{tier.price}</h2>
                  <PaystackCheckoutButton
                    amount={tier.amount}
                    label={tier.label}
                    itemName={tier.itemName}
                    className={`${tier.buttonClass} ${styles.tierButton}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className={styles.close} id="partners-cta">
        <div className={`container ${styles.closeInner}`}>
          <Handshake size={48} color="var(--color-primary)" />
          <h2 className={styles.closeTitle}>Ready to plant the seed?</h2>
          <p className={styles.closeText}>
            Reach out to our partnership team. We are always open to innovative ways to collaborate and expand our impact.
          </p>
          <a href="/contact" className="btn btn-primary" id="partners-contact-cta">
            Start a Conversation
          </a>
        </div>
      </section>
    </>
  );
}
