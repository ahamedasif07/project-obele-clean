import { Fraunces, Montserrat, Inter } from "next/font/google";
import { ToastProvider } from "@/components/ToastContext";
import { CartProvider } from "@/components/CartContext";
import Cart from "@/components/Cart";
import VisitorTracker from "@/components/VisitorTracker";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  axes: ["SOFT", "WONK"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata = {
  title: "Obele. Heritage you can taste.",
  description:
    "Born from memory, movement, and the deep flavors of Kurdish tradition. Obele honors the heritage of Shaqlawa and Rawanduz, one bite at a time.",
  keywords: "Obele, Kurdish snacks, heritage, fruit leather, Sweden",
  openGraph: {
    title: "Obele. Heritage you can taste.",
    description:
      "Born from memory, movement, and the deep flavors of Kurdish tradition.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${montserrat.variable} ${inter.variable} ${inter.className}`}
      >
        <ToastProvider>
          <CartProvider>
            {children}
            <Cart />
            <VisitorTracker />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
