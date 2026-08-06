import Navbar from "@/components/Navbar";
import OurStoryPage from "@/components/OurStoryPage";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export const metadata = {
  title: "Our Story — Obele",
  description:
    "From a suitcase of dried plums to a brand built in Sweden — discover how Obele honors the heritage of Shaqlawa, Rawanduz, and Kurdish tradition.",
};

export default function StoryRoute() {
  return (
    <main className={styles.main}>
      <Navbar />
      <OurStoryPage />
      <Features />
      <Footer />
    </main>
  );
}
