import type { Metadata } from "next";
import Image from "next/image";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story of Zedjah Organic Crowd Farms: how we began, who leads us, and the values behind our work in sustainable agriculture.",
};



export default function OurStoryPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero} id="story-hero">
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>A story rooted in Kenya.</h1>
        </div>
      </section>

      {/* Origins: one big paragraph */}
      <section className={styles.origins} id="origins">
        <div className={`container ${styles.originsInner}`}>
          <h2 className={styles.sectionTitle}>Where it all begins</h2>
          <div className={styles.originsText}>
            <p>
              At Zedjah Organic Crowd Farms Ltd, we know good food doesn&apos;t start on the shelf. It starts in the soil, in the hands that till it.
            </p>
            <p>
              We were born from hard ground, from poverty and food insecurity, as a small relief and community empowerment project. But we didn&apos;t stop at relief. We grew into a farm system management company and an organic food producer, because our farmers needed more than help. They needed a future.
            </p>
            <p>
              Today, we walk with our farmers, season after season. We restore the soil, we grow clean and organic, and we link every harvest to a fair market. So when you taste a Zedjah harvest, you taste more than food. You taste the story of the people and the place behind it.
            </p>
            <p style={{ marginTop: 'var(--space-lg)', fontSize: 'var(--text-lg)', fontWeight: 600 }}>
              This is <span style={{ whiteSpace: 'nowrap' }}>Zedjah Organic Crowd Farms</span> Ltd: a celebration of agroecology, built by and for the farmers who feed us.
            </p>
          </div>
          <a href="/contact" className="btn btn-primary" id="story-contact">
            Contact us
          </a>
        </div>
      </section>

      {/* Founder */}
      <section className={styles.founder} id="founder">
        <div className={`container ${styles.founderGrid}`}>
          <div className={styles.founderText}>
            <h2 className={styles.founderTitle}>
              <span style={{ whiteSpace: 'nowrap' }}>Zedjah Organic Crowd Farms</span> Ltd, Harvests Delivered Direct
            </h2>
            <div className={styles.founderCopy}>
              <p>
                Zedjah Organic Crowd Farms Ltd is brought to you by our founder, Zachariah Mwangi, driven by a simple belief: when farming puts people and nature first, everyone benefits.
              </p>
              <p>
                We are building a marketplace that empowers communities through sustainable agriculture. Guided by accountability, innovation, integrity and value for money, we put people and agroecology at the heart of everything we do.
              </p>
              <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, marginTop: 'var(--space-md)', marginBottom: 'var(--space-sm)', color: 'var(--color-text-primary)' }}>What does that mean for you?</h3>
              <p>
                <strong>For farmers,</strong> we walk with you guiding you on the land, improving how you grow, and connecting you directly to ready markets so your hard work earns more.
              </p>
              <p>
                <strong>For customers and clients,</strong> we bring you clean, certified organic produce you can trust fresh from our crowd funded farms, with no middlemen and full traceability from soil to plate.
              </p>
              <p>
                Together, we are creating greater value where it matters most: healthier soils, stronger farmers, and nourishing food for the communities we serve.
              </p>
              <p style={{ marginTop: 'var(--space-lg)', fontSize: 'var(--text-lg)', fontWeight: 600 }}>
                Zedjah Organic Crowd Farms where good farming creates good living.
              </p>
            </div>
            <a href="/contact" className="btn btn-primary" id="story-founder-cta">
              Work with us
            </a>
          </div>
          <figure className={styles.founderFigure}>
            <div className={styles.founderPhoto}>
              <Image
                src="/images/new_zachary_footer.jpeg"
                alt="Zachariah Mwangi, founder of Zedjah, holding daisies in front of a maize field"
                fill
                sizes="(max-width: 960px) 90vw, 520px"
                style={{ objectFit: "cover", objectPosition: "50% 20%" }}
              />
            </div>
            <figcaption className={styles.caption}>Zachariah Mwangi, Founder</figcaption>
          </figure>
        </div>
      </section>

      {/* Community partnerships, then a wide photograph */}
      <section className={styles.community} id="community">
        <div className={`container ${styles.communityHead}`}>
          <h2 className={styles.sectionTitle}>Rooted in community partnerships</h2>
          <p className={styles.communityText}>
            We work directly with farmers and their communities, offering hands-on
            organic training, financial literacy and reliable market linkage, so
            that every harvest strengthens the community that grew it.
          </p>
        </div>
        <div className={styles.wide} id="homestead">
          <Image
            src="/images/about-community-field-consultation.jpeg"
            alt="Zedjah advisors and a farmer talking through the crop in a maize field"
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "50% 5%" }}
          />
        </div>
      </section>

      {/* Sustaining the soil, with mission and vision */}
      <section className={styles.purpose} id="mission">
        <div className="container">
          <div className={styles.purposeGrid}>
            <div className={styles.purposeItem}>
              <h3 className={styles.purposeTitle}>Our Mission</h3>
              <p className={styles.purposeText}>
                To be the agricultural partner you can count on.
              </p>
              <p className={styles.purposeText}>
                At Zedjah Organic Crowd Farms Ltd, we do more than provide services. We walk with you.
              </p>
              <p className={styles.purposeText}>
                We are driven by accountability, innovation, integrity, and real value for your money, with people and agroecology at the heart of everything we do.
              </p>
              <p className={styles.purposeText}>
                For us, farming is not just about yields. It&apos;s about healthy soils, thriving communities, and a food system that works for the farmer and the future. That&apos;s why we put social and economic value back into agriculture, helping you grow more, earn more, and farm in a way that lasts.
              </p>
              <p className={styles.purposeText} style={{ fontWeight: 600, marginTop: 'var(--space-lg)' }}>
                Your farm. Your growth. Our commitment.
              </p>
            </div>
            <div className={styles.purposeItem}>
              <h3 className={styles.purposeTitle}>Our Vision</h3>
              <p className={styles.purposeText}>
                Leading the Future We Want to Farm In.
              </p>
              <p className={styles.purposeText}>
                To be the leading force in farm management and organic food, shaping a sustainable agriculture that puts agroecology first and builds the world we all need to create.
              </p>
              <p className={styles.purposeText}>
                We see a world where healthy soils feed healthy people, where farmers thrive, and where every harvest nourishes both community and planet. That&apos;s the future we are growing, with you, for you, and for generations to come.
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
