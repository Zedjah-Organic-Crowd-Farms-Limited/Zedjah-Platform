import type { Metadata } from "next";
import Botanical from "@/components/decor/Botanical";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Zedjah Organic Crowd Farms started, who founded it, and what we are working toward.",
};

export default function OurStoryPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero} id="story-hero">
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>A story rooted in Kenya.</h1>
          <p className={styles.heroLead}>Where good farming creates good living.</p>
        </div>
      </section>

      {/* How it started */}
      <section className={styles.origins} id="origins">
        <div className={`container ${styles.originsInner}`}>
          <h2 className={styles.sectionTitle}>How it started</h2>
          <div className={styles.originsText}>
            <p>
              Zedjah began as a small relief project on hard ground. Families were short of food, so we set out to help.
            </p>
            <p>
              Relief was never enough on its own. Farmers needed a way to earn from their land, so we grew into a farm management company and an organic food producer.
            </p>
            <p>
              Today we work alongside farmers season after season. We train them, help them keep their money in order, and connect every harvest to a fair market.
            </p>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className={styles.founder} id="founder">
        <div className={`container ${styles.founderGrid}`}>
          <div className={styles.founderText}>
            <h2 className={styles.founderTitle}>Started by Zachariah Mwangi</h2>
            <div className={styles.founderCopy}>
              <p>
                Zachariah believed that when farming puts people and nature first, everyone benefits. That belief is still the reason we do this.
              </p>
              <p>
                For farmers, that means practical help on the land and a fair route to market. For customers, it means organic food, bought direct, with no middlemen.
              </p>
            </div>
            <a href="/contact" className="btn btn-primary" id="story-founder-cta">
              Work with us
            </a>
          </div>
          <div className={styles.founderArt} aria-hidden="true">
            <Botanical className={styles.founderDecor} />
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className={styles.purpose} id="mission">
        <div className="container">
          <div className={styles.purposeGrid}>
            <div className={styles.purposeItem}>
              <h3 className={styles.purposeTitle}>Our mission</h3>
              <p className={styles.purposeText}>
                To be the agricultural partner you can count on.
              </p>
              <p className={styles.purposeSmall}>
                We walk with farmers, and we work with honesty and fair value at the centre.
              </p>
            </div>
            <div className={styles.purposeItem}>
              <h3 className={styles.purposeTitle}>Our vision</h3>
              <p className={styles.purposeText}>
                Healthy soil, healthy people, and farmers who earn a good living.
              </p>
              <p className={styles.purposeSmall}>
                We want farming in Kenya to feed communities and look after the land for the next generation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Close */}
      <section className={styles.close} id="story-cta">
        <div className={`container ${styles.closeInner}`}>
          <h2 className={styles.closeTitle}>Ready to grow with us?</h2>
          <div className={styles.closeButtons}>
            <a href="/contact" className="btn btn-primary" id="story-close-contact">
              Get in touch
            </a>
            <a href="/services" className={`btn btn-ghost ${styles.closeGhost}`} id="story-close-services">
              View services
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
