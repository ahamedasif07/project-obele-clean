import Link from "next/link";
import styles from "./LegalDocument.module.css";

export default function LegalDocument({ title, subtitle, children, updatedAt }) {
  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <Link href="/legal" className={styles.backLink}>
          ← All legal information
        </Link>
        <p className={styles.eyebrow}>Juridisk information</p>
        <h1>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {updatedAt && (
          <p className={styles.updated}>Senast uppdaterad: {updatedAt}</p>
        )}
      </header>
      <div className={styles.body}>{children}</div>
    </article>
  );
}

export function LegalSection({ title, children }) {
  return (
    <section className={styles.section}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

export function LegalList({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function LegalNotice({ children }) {
  return <div className={styles.notice}>{children}</div>;
}
