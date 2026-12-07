import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import styles from "./store.module.css";
import ShopCatalog from "./ShopCatalog";
import { PRODUCTS, CATEGORY_LABELS, type ShopCategory } from "./products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "The Zedjah Shop: organic produce grown on our farms and by partner farmers across Kenya.",
};

const CATEGORY_ORDER: ShopCategory[] = ["oil-crops", "roots-tubers-stems", "herbs-spices", "fruit"];

const CATEGORIES = CATEGORY_ORDER.map((key) => ({
  key,
  label: CATEGORY_LABELS[key],
  count: PRODUCTS.filter((p) => p.category === key).length,
}));

const GROWERS = [
  { key: "zedjah", label: "Zedjah farms", count: PRODUCTS.filter((p) => p.grower === "zedjah").length },
  { key: "partner", label: "Partner growers", count: PRODUCTS.filter((p) => p.grower === "partner").length },
];

export default function ShopPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero} id="shop-hero">
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>A shop rooted in Kenya.</h1>
          <p className={styles.heroSubtitle}>
            Harvests from our farms and a growing network of youth-led farmers,
            packed the week they ripen and shipped the day you order.
          </p>
        </div>
      </section>

      {/* Catalog */}
      <section className={styles.catalogSection} id="shop-shelf">
        <div className="container">
          <ShopCatalog
            products={PRODUCTS}
            categories={CATEGORIES}
            growers={GROWERS}
          />
        </div>
      </section>

      {/* Close */}
      <section className={styles.close} id="shop-close">
        <div className={`container ${styles.closeInner}`}>
          <h2 className={styles.closeTitle}>Order a basket, or list one.</h2>
          <div className={styles.closeButtons}>
            <a href="/contact" className="btn btn-primary">Order from the shop</a>
            <a href="/contact" className={`btn btn-ghost ${styles.closeGhost}`}>
              List your harvest <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
