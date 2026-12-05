"use client";

import { useState } from "react";
import Link from "next/link";
import { useConsent } from "./ConsentProvider";
import styles from "./CookieBanner.module.css";

export default function CookieBanner() {
  const { bannerOpen, save, consent } = useConsent();
  const [customising, setCustomising] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState(consent?.analytics ?? false);

  if (!bannerOpen) return null;

  return (
    <div className={styles.banner} role="dialog" aria-modal="false" aria-labelledby="cookie-banner-title" id="cookie-banner">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="cookie-banner-title" className={styles.title}>Cookies on Zedjah</h2>
          <p>
            We use essential cookies to run the site and take payments. With your permission we also use
            analytics cookies to see which pages are useful. You can change your choice any time from the footer.
            {" "}<Link href="/cookies">Cookie policy</Link>
          </p>

          {customising && (
            <div className={styles.options}>
              <div className={styles.option}>
                <div>
                  <strong>Essential</strong>
                  <span>Always on. Needed for the site and for payments.</span>
                </div>
                <span className={styles.locked}>Always on</span>
              </div>
              <label className={styles.option}>
                <div>
                  <strong>Analytics</strong>
                  <span>Google Analytics. Helps us understand which pages people visit.</span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsChoice}
                  onChange={(e) => setAnalyticsChoice(e.target.checked)}
                />
              </label>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          {customising ? (
            <button type="button" className="btn btn-primary" onClick={() => save(analyticsChoice)}>
              Save choices
            </button>
          ) : (
            <>
              <button type="button" className="btn btn-primary" onClick={() => save(true)}>
                Accept all
              </button>
              <button type="button" className="btn btn-outline" onClick={() => save(false)}>
                Essential only
              </button>
              <button type="button" className={`btn btn-ghost ${styles.customise}`} onClick={() => setCustomising(true)}>
                Customise
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
