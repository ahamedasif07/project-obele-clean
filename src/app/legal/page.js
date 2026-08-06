import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export const metadata = {
  title: "Legal Information — Obele",
  description:
    "Terms of sale, privacy policy, food information and company details for Obele online shop.",
};

const links = [
  {
    href: "/legal/foretagsinfo",
    title: "Företags- & säljarinformation",
    desc: "Obligatoriska uppgifter om säljaren enligt e-handelslagen och distansavtalslagen.",
  },
  {
    href: "/legal/kopvillkor",
    title: "Köpvillkor",
    desc: "Villkor för köp, betalning, leverans, reklamation och ångerrätt.",
  },
  {
    href: "/legal/livsmedel",
    title: "Livsmedelsinformation",
    desc: "Ingredienser, allergener, näringsdeklaration och förvaring — obligatoriskt före köp.",
  },
  {
    href: "/legal/integritet",
    title: "Integritetspolicy (GDPR)",
    desc: "Hur vi behandlar personuppgifter vid beställning och kontakt.",
  },
];

export default function LegalHubPage() {
  return (
    <main className={styles.main}>
      <Navbar />
      <div className={styles.container}>
        <article style={{ maxWidth: 720, margin: "0 auto", padding: "3rem 0 5rem" }}>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: "0.65rem",
            }}
          >
            Juridisk information
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.85rem, 4vw, 2.5rem)",
              color: "var(--color-primary-deep)",
              marginBottom: "1rem",
            }}
          >
            Legal information for online sales
          </h1>
          <p style={{ color: "var(--color-text-body)", lineHeight: 1.8, marginBottom: "2rem" }}>
            Obele säljer hemgjorda, färdigförpackade livsmedel online. Nedan finns den
            information som krävs enligt svensk och EU-lagstiftning innan du genomför ett
            köp. Svensk version gäller vid tolkning.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  padding: "1.25rem 1.5rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--color-border-light)",
                  background: "var(--color-bg-cream)",
                  transition: "border-color 0.2s ease",
                }}
              >
                <strong
                  style={{
                    display: "block",
                    fontFamily: "var(--font-display)",
                    color: "var(--color-primary-deep)",
                    marginBottom: "0.35rem",
                  }}
                >
                  {link.title}
                </strong>
                <span style={{ fontSize: "0.9rem", color: "var(--color-text-body)" }}>
                  {link.desc}
                </span>
              </Link>
            ))}
          </div>
        </article>
      </div>
      <Footer />
    </main>
  );
}
