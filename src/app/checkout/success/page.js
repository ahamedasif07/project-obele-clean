"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import styles from "../page.module.css";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.label}>Order confirmed</p>
        <h1>Thank you for your order</h1>
        <p className={styles.text}>
          Your payment was successful. We&apos;ll send a confirmation email with
          shipping details once your order is on its way.
        </p>
        <Link href="/#products" className={styles.btn}>
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
