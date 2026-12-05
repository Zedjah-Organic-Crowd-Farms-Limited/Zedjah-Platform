import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import styles from "../store.module.css";
import { PRODUCTS, CATEGORY_LABELS, findProduct, relatedProducts } from "../products";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return { title: "Shop" };
  return {
    title: product.name,
    description: `${product.name} from ${product.origin}.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product.id, 3);

  return (
    <>
      <section className={styles.productTop} id="product-top">
        <div className="container">
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/store">Shop</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href={`/store?category=${product.category}`}>{CATEGORY_LABELS[product.category]}</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{product.name}</span>
          </nav>

          <div className={styles.productGrid}>
            <figure
              className={`${styles.productFigure} ${product.image ? styles.productFigurePhoto : ""}`}
              data-tone={product.tone}
              aria-hidden="true"
            >
              {product.image ? (
                <Image
                  src={product.image}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 960px) 90vw, 560px"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <span className={styles.productMark}>{product.name}</span>
              )}
            </figure>

            <div className={styles.productInfo}>
              <h1 className={styles.productName}>{product.name}</h1>

              <dl className={styles.productDetails}>
                <div>
                  <dt>From</dt>
                  <dd>{product.origin}</dd>
                </div>
                <div>
                  <dt>Size</dt>
                  <dd>{product.size}</dd>
                </div>
              </dl>

              <div className={styles.priceRow}>
                <span className={`${styles.productPrice} num`}>{product.price}</span>
              </div>

              <div className={styles.productCtas}>
                <Link href="/contact" className="btn btn-primary">
                  Order now
                </Link>
                <Link href="/contact" className={`btn btn-ghost ${styles.closeGhost}`}>
                  Ask a question <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className={styles.related} id="related">
          <div className="container">
            <div className={styles.relatedHead}>
              <h2 className={styles.relatedTitle}>More {CATEGORY_LABELS[product.category].toLowerCase()}</h2>
              <Link href="/store" className={styles.relatedBack}>
                Back to the shop <ArrowRight size={14} />
              </Link>
            </div>
            <div className={styles.relatedGrid}>
              {related.map((r) => (
                <Link key={r.id} href={`/store/${r.id}`} className={styles.relatedCard} id={`related-${r.id}`}>
                  <div
                    className={`${styles.cardMedia} ${r.image ? styles.cardMediaPhoto : ""}`}
                    data-tone={r.tone}
                    aria-hidden="true"
                  >
                    {r.image ? (
                      <Image
                        src={r.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 90vw, 30vw"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <span className={styles.cardMark}>{r.name}</span>
                    )}
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{r.name}</h3>
                    <p className={styles.cardSubtitle}>{r.origin}</p>
                    <div className={styles.cardFoot}>
                      <span className={`${styles.cardPrice} num`}>{r.price}</span>
                      <span className={styles.cardLink}>
                        View <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
