import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Sprout } from "lucide-react";
import { PRODUCTS } from "./store/products";
import styles from "./page.module.css";

const SHELF_PICKS = PRODUCTS.filter((p) =>
  ["macadamia nuts", "hass-avocado", "sweet-potato", "organic honey"].includes(p.id)
);

export default function Home() {
  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className={styles.hero} id="hero">
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Lets plant  a  seed in rich earth,{" "}
            <span className={styles.heroAccent}>And our  patient will harvest the rest.</span>
          </h1>
         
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
                <div
                  className={`${styles.shelfCardMark} ${p.image ? styles.shelfCardMarkPhoto : ""}`}
                  aria-hidden="true"
                >
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 22vw"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <span>{p.name}</span>
                  )}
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

      {/* ─── Marketplace Promotion Section ─── */}
      <section className={`section ${styles.marketplaceSection}`} id="marketplace-preview">
        <div className="container">
          <div className={styles.marketplaceGrid}>
            <div className={styles.marketplaceText}>
              <h2 className={styles.sectionTitle}>
                <span style={{ whiteSpace: 'nowrap' }}>Zedjah Marketplace,</span> Harvests delivered direct <span className={styles.titleAccent}>From our farms, straight to your doorstep.</span>
              </h2>
              <p>
                At Zedjah Marketplace, we are building something different. A direct bridge between our crowd-funded farms and your home where you can soon shop for certified organic farm produce, premium agricultural tools, and specialized soil nutrients without the middlemen.
              </p>
              <p>
                We grow it. You enjoy it. Fairly and transparently.
              </p>
              <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, marginTop: 'var(--space-lg)', marginBottom: 'var(--space-md)', color: 'var(--color-text-inverse)' }}>
                Why shop with Zedjah?
              </h3>
              <div className={styles.marketFeatures}>
                <div className={styles.marketFeature}>
                  <div className={styles.featureIcon}>
                    <Sprout size={20} />
                  </div>
                  <div>
                    <strong>100% Organic Certified</strong>
                    <p>Every crop is grown under expert agricultural supervision and verified organic. No shortcuts, no chemicals — just clean, healthy food you can trust for your family.</p>
                  </div>
                </div>
                <div className={styles.marketFeature}>
                  <div className={styles.featureIcon}>
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <strong>Direct Farm Link</strong>
                    <p>When you buy from Zedjah, you buy direct from the farmer. That means better prices for you and fairer earnings for the farmers who grow your food. No middlemen, just honest value on both sides.</p>
                  </div>
                </div>
                <div className={styles.marketFeature}>
                  <div className={styles.featureIcon}>
                    <Sprout size={20} />
                  </div>
                  <div>
                    <strong>Grown by a Community, for the Community</strong>
                    <p>Our farms are crowd-funded and community-powered. When you choose Zedjah, you are not just shopping — you are supporting sustainable farming, empowering local farmers, and investing in a healthier food system.</p>
                  </div>
                </div>
              </div>
              <p style={{ marginTop: 'var(--space-lg)', fontSize: 'var(--text-lg)' }}>
                <strong>Zedjah Marketplace is coming soon.</strong> Get ready to experience farm-fresh goodness, trusted quality, and fair prices delivered direct from harvest to home.
              </p>
              <Link href="/store" className="btn btn-accent" id="landing-store-cta">
                Explore Marketplace <ArrowRight size={16} />
              </Link>
            </div>
            <div className={styles.marketplaceImageContainer}>
              <div className={styles.marketplaceImageWrapper}>
                <Image
                  src="/images/services-market-linkage-vendors.jpeg"
                  alt="Vendors and shoppers trading fresh produce at a market"
                  width={600}
                  height={500}
                  className={styles.marketImg}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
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
          <div className={styles.ctaPhoto}>
            <Image
              src="/images/home-cta-peanut-harvest.jpeg"
              alt="Hands pulling a groundnut plant from the soil at harvest"
              fill
              sizes="(max-width: 960px) 90vw, 560px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
