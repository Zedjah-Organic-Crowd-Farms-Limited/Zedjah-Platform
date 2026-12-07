import type { Metadata } from "next";
import Image from "next/image";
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
            <h2 className={styles.founderTitle}>
              Youth-led. Organic-first. Proudly Kenyan.
            </h2>
            <div className={styles.founderCopy}>
              <p>
                Zedjah is brought to you by Zachariah Mwangi, the founder behind
                our work, who is dedicated to empowering communities through
                sustainable agriculture.
              </p>
              <p>
                Driven by accountability, innovation, integrity and value for
                money, we put people and agroecology at the heart of farming.
              </p>
              <p>
                Together, we are creating greater value for farmers: guiding them
                on the land, connecting them to markets, and sharing organic
                produce with the communities we serve.
              </p>
            </div>
            <a href="/contact" className="btn btn-primary" id="story-founder-cta">
              Work with us
            </a>
          </div>
          <figure className={styles.founderFigure}>
            <div className={styles.founderPhoto}>
              <Image
                src="/images/about-founder.jpg"
                alt="Zachariah Mwangi, founder of Zedjah, smiling and holding daisies in front of a maize field"
                fill
                sizes="(max-width: 960px) 90vw, 520px"
                style={{ objectFit: "cover", objectPosition: "50% 20%" }}
              />
            </div>
            <figcaption className={styles.caption}>Zachariah Mwangi, Founder</figcaption>
          </figure>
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
