import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import styles from "./Footer.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/#products", label: "Products" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/#contact", label: "Contact" },
];

const legalLinks = [
  { href: "/legal/kopvillkor", label: "Terms of Sale" },
  { href: "/legal/livsmedel", label: "Food Information" },
  { href: "/legal/foretagsinfo", label: "Company Info" },
  { href: "/legal/integritet", label: "Privacy Policy" },
];

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/images/hero-logo-only.png"
                alt="obele."
                width={120}
                height={36}
                className={styles.logoImage}
              />
            </Link>
            <p className={styles.tagline}>
              Authentic Kurdish heritage in every bite. Inspired by orchards, crafted for today.
            </p>
          </div>

          <div className={`${styles.navCol} ${styles.exploreCol}`}>
            <h4 className={styles.colTitle}>Explore</h4>
            <nav className={styles.nav} aria-label="Footer navigation">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className={`${styles.navCol} ${styles.legalCol}`}>
            <h4 className={styles.colTitle}>Legal</h4>
            <nav className={styles.nav} aria-label="Legal navigation">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className={styles.contactCol}>
            <h4 className={styles.colTitle}>Get in Touch</h4>
            <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
              {BUSINESS.email}
            </a>
            <div className={styles.socials}>
              <a href="https://instagram.com/obele.se" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.meta}>
          <p>&copy; 2026 Obele. All rights reserved.</p>
          <Link href="/legal/kopvillkor" className={styles.metaLegal}>
            Köpvillkor
          </Link>
        </div>
      </div>
    </footer>
  );
}
