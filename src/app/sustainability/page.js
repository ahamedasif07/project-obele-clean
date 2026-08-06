import Navbar from "@/components/Navbar";
import Sustainability from "@/components/Sustainability";
import Vision from "@/components/Vision";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export const metadata = {
  title: "Sustainability & Vision — Obele",
  description:
    "Obele is rooted in purpose — building a sustainable business from Shaqlawa to Rawanduz, with a vision for 2026 and beyond.",
};

export default function SustainabilityPage() {
  return (
    <main className={styles.main}>
      <Navbar />
      <Sustainability />
      <Vision />
      <Features />
      <Footer />
    </main>
  );
}
