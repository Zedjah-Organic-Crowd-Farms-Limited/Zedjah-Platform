import Link from "next/link";
import { ArrowRight, ShoppingBag, Sprout } from "lucide-react";
import { PRODUCTS } from "./store/products";
import Botanical from "@/components/decor/Botanical";
import styles from "./page.module.css";

const SHELF_PICKS = PRODUCTS.filter((p) =>
  ["macadamia-nuts", "macadamia-oil", "hass-avocado", "sweet-potato"].includes(p.id)
);

export default function Home() {
  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className={styles.hero} id="hero">
        <div className={styles.heroOverlay} />
        <Botanical className={`${styles.decor} ${styles.heroDecor}`} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Organic food,{" "}
            <span className={styles.heroAccent}>grown with farmers, delivered direct.</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Zedjah Organic Crowd Farms helps farmers grow clean food and brings it straight to your home.
          </p>
          <div className={styles.heroCtas}>
            <a href="/services" className="btn btn-accent" id="hero-cta-primary">
              Explore our services <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── From our shelf ─── */}
      <section className={styles.shelf} id="shelf-preview">
        <div className="container">
          <div className={styles.shelfHead}>
            <h2 className={styles.sectionTitle}>From our shelf</h2>
            <p className={styles.shelfSub}>
              A short pick from this week&apos;s harvests. Grown on our farms
              and by partner growers across Kenya.
            </p>
            <Link href="/store" className={styles.shelfLink}>
              See the full shelf <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.shelfGrid}>
            {SHELF_PICKS.map((p) => (
              <Link
                key={p.id}
                href={`/store/${p.id}`}
                className={styles.shelfCard}
                id={`shelf-${p.id}`}
                data-tone={p.tone}
              >
                <div className={styles.shelfCardMark} aria-hidden="true">
                  <span>{p.name}</span>
                </div>
                <div className={styles.shelfCardBody}>
                  <h3 className={styles.shelfCardTitle}>{p.name}</h3>
                  <p className={styles.shelfCardSub}>{p.subtitle}</p>
                  <div className={styles.shelfCardFoot}>
                    <span className={`${styles.shelfCardPrice} num`}>{p.price}</span>
                    <span className={styles.shelfCardCta}>
                      More details <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Marketplace ─── */}
      <section className={`section ${styles.marketplaceSection}`} id="marketplace-preview">
        <div className="container">
          <div className={styles.marketplaceGrid}>
            <div className={styles.marketplaceText}>
              <h2 className={styles.sectionTitle}>
                Zedjah Marketplace{" "}
                <span className={styles.titleAccent}>Shop straight from the farm.</span>
              </h2>
              <p>
                Organic produce, farm tools and soil nutrients, sold direct from our farms. No middlemen.
              </p>
              <h3 className={styles.marketHeading}>Why shop with us</h3>
              <div className={styles.marketFeatures}>
                <div className={styles.marketFeature}>
                  <div className={styles.featureIcon}>
                    <Sprout size={20} />
                  </div>
                  <div>
                    <strong>Grown with care</strong>
                    <p>Every crop is grown under expert agricultural supervision.</p>
                  </div>
                </div>
                <div className={styles.marketFeature}>
                  <div className={styles.featureIcon}>
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <strong>Direct from the farmer</strong>
                    <p>Farmers earn more, and you get honest prices.</p>
                  </div>
                </div>
                <div className={styles.marketFeature}>
                  <div className={styles.featureIcon}>
                    <Sprout size={20} />
                  </div>
                  <div>
                    <strong>Grown by a community</strong>
                    <p>Our farms are crowd-funded and powered by the people who back them.</p>
                  </div>
                </div>
              </div>
              <p className={styles.marketSoon}>
                <strong>Zedjah Marketplace is coming soon.</strong>
              </p>
              <Link href="/store" className="btn btn-accent" id="landing-store-cta">
                Browse the shelf <ArrowRight size={16} />
              </Link>
            </div>
            <div className={styles.artPanel} aria-hidden="true">
              <Botanical className={`${styles.decor} ${styles.marketDecor}`} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Closing band ─── */}
      <section className={styles.ctaBanner} id="cta-banner">
        <div className={`container ${styles.ctaLayout}`}>
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>Ready to grow with us?</h2>
            <div className={styles.ctaButtons}>
              <a href="/contact" className="btn btn-primary" id="cta-contact">
                Get in Touch
              </a>
              <a href="/services" className={`btn btn-ghost ${styles.ctaGhost}`} id="cta-services">
                View Services <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className={styles.artPanel} aria-hidden="true">
            <Botanical className={`${styles.decor} ${styles.ctaDecor}`} />
          </div>
        </div>
      </section>
    </>
  );
}
