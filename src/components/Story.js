import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import styles from "./Story.module.css";

export default function Story() {
  return (
    <section className={`section-padding ${styles.storySection} ${styles.storySectionHome}`} id="story">
      <div className={`container ${styles.storyContainer}`}>
        <ScrollReveal className={styles.content}>
          <p className="section-label">OUR STORY</p>
          <h2 className={styles.title}>Rooted in heritage. Made for today.</h2>
          <p className={styles.description}>
            Rooted in the traditions of Kurdistan, Obele reimagines authentic homemade snacks for today. We honor the original recipes, flavors, and shapes we grew up with while crafting them using modern techniques that ensure quality, hygiene, and clean ingredients — with no added sugar, salt, oils, or artificial additives.
          </p>
          <p className={styles.description}>
            The result is a new generation of Kurdish snacks: authentic at heart, healthier by design, and proudly made to stand alongside the world&apos;s leading brands.
          </p>
          <Link href="/our-story" className={styles.readMoreBtn}>
            Read Our Story
            <ArrowRight size={18} strokeWidth={2.5} />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
