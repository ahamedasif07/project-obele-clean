import Image from "next/image";
import styles from "./Vision.module.css";

export default function Vision() {
  return (
    <section className={`section-padding ${styles.section}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <p className="section-label">Where we are</p>
          <h2 className={styles.title}>Vision for 2026 and beyond</h2>

          <p className={styles.description}>
            Obele is officially entering the commercialization phase. Our hero
            product recipe has been finalized, and we are now seeking a
            manufacturing partnership to scale in Sweden. Since launching at the
            Kurdish Festival in Uppsala, we&apos;ve sold out in under two hours and
            built a social media community of 4,000 followers eager to see
            what&apos;s next.
          </p>
          <p className={styles.description}>
            With our packaging and brand design complete, we are seeking investment
            partners to help us bring Kurdish snacks to consumers across Sweden
            and beyond. This is just the beginning — and we&apos;re ready to grow.
          </p>
        </div>

        <div className={styles.imageWrapper}>
          <Image
            src="/images/product-2.webp"
            alt="Obele premium fruit leather product"
            width={960}
            height={960}
            sizes="(max-width: 900px) 100vw, 50vw"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
