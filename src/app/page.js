import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Products from "@/components/Products";
import QuoteStrip from "@/components/QuoteStrip";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Story />
      <Products />
      <QuoteStrip />
      <Footer />
    </main>
  );
}


