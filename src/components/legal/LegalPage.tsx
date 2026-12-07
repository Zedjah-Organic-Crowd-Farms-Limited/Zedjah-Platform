import type { ReactNode } from "react";
import styles from "./legal.module.css";

export const COMPANY = {
  name: "Zedjah Organic Crowd Farms Ltd",
  address: "P.O. Box 3105-10300, Kerugoya, Kenya",
  email: "info@zedjahorganiccrowdfarms.com",
};

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.updated}>Last updated: {updated}</p>
        </div>
      </section>
      <section className={styles.body}>
        <div className="container">
          <div className={styles.doc}>{children}</div>
        </div>
      </section>
    </>
  );
}
