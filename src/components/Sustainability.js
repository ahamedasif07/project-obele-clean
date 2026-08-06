import styles from "./Sustainability.module.css";

export default function Sustainability() {
  return (
    <section className={`section-padding ${styles.section}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <p className="section-label">Sustainability and vision</p>
          <h2 className={styles.title}>Rooted in purpose</h2>

          <p className={styles.description}>
            We&apos;re not here to grow fast, we&apos;re here to grow right. Obele
            is committed to building a sustainable business that uplifts the people
            behind the product. From Shaqlawa to Rawanduz, we honor the communities
            that inspired it all, by choosing ingredients, packaging, and
            partnerships that are kind to the earth and fair to the people who help
            us grow.
          </p>
        </div>
      </div>
    </section>
  );
}
