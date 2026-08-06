import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import AmbientCanvas from "./AmbientCanvas";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.heroBg} aria-hidden="true">
        <Image
          src="/images/hero-full.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroBgImage}
        />
      </div>
      <div className={styles.overlay} />
      <AmbientCanvas />
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.content}>
          <div className={styles.heroCopy}>
            <h1 className={styles.logoHeading}>
              <Image
                src="/images/hero-logo-only.png"
                alt="obele."
                width={320}
                height={96}
                priority
                className={styles.logoText}
              />
            </h1>

            <p className={styles.tagline}>Heritage you can taste</p>

            <p className={styles.description}>
              Born from memory, movement, and the deep flavors of Kurdish
              tradition. A taste that dares the world to remember.
            </p>

            <Link href="/#products" className={styles.exploreBtn}>
              Shop Now
              <ArrowRight size={16} strokeWidth={2.5} className={styles.btnIcon} />
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.trustBadges}>
        <div className={styles.trustBadge}>
          <span className={styles.trustIcon}>✧</span>
          <span>No added sugar</span>
        </div>
        <div className={styles.trustBadge}>
          <span className={styles.trustIcon}>✧</span>
          <span>100% natural</span>
        </div>
        <div className={styles.trustBadge}>
          <span className={styles.trustIcon}>✧</span>
          <span>Made in Sweden</span>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span>Scroll</span>
        <ChevronDown size={14} strokeWidth={1.5} />
      </div>
    </section>
  );
}
