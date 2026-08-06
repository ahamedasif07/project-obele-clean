import { Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import styles from "./QuoteStrip.module.css";

export default function QuoteStrip() {
  return (
    <section className={styles.quoteSection} aria-label="Social Proof">
      <div className={`container ${styles.quoteContainer}`}>
        <ScrollReveal className={styles.revealInner}>
          <div className={styles.stars}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="var(--color-accent)" color="var(--color-accent)" />
            ))}
          </div>
          <blockquote className={styles.quote}>
            &quot;An incredible discovery. It captures the authentic soul of Kurdistan, but feels like an entirely new kind of premium snack.&quot;
          </blockquote>
          <p className={styles.author}>— Early taste-tester</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
