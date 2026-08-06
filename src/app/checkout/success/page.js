"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import styles from "../page.module.css";

function CheckoutSuccessPageContent() {
  const { clearCart } = useCart();
  const searchParams = useSearchParams();

  // If there's no session_id we have nothing to verify, start as success immediately
  const sessionId = searchParams.get("session_id");
  const [status, setStatus] = useState(sessionId ? "loading" : "success");

  useEffect(() => {
    clearCart();

    if (!sessionId) return; // nothing to verify

    // Save the order in our DB by verifying the Stripe session
    fetch("/api/checkout/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          console.error("Order verify error:", data.error);
        }
        setStatus("success");
      })
      .catch((err) => {
        console.error("Order verify network error:", err);
        setStatus("success"); // still show success to user
      });
  }, [clearCart, sessionId]);

  if (status === "loading") {
    return (
      <main className={styles.page}>
        <div className={styles.card}>
          <p className={styles.label}>Processing…</p>
          <h1>Confirming your order</h1>
          <p className={styles.text}>Please wait a moment…</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.label}>Order confirmed</p>
        <h1>Thank you for your order</h1>
        <p className={styles.text}>
          Your payment was successful. We&apos;ll send a confirmation email with
          shipping details once your order is on its way.
        </p>
        <Link href="/" className={styles.btn}>
          Continue shopping
        </Link>
      </div>
    </main>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className={styles.page}>
          <div className={styles.card}>
            <p className={styles.label}>Processing…</p>
            <h1>Confirming your order</h1>
            <p className={styles.text}>Please wait a moment…</p>
          </div>
        </main>
      }
    >
      <CheckoutSuccessPageContent />
    </Suspense>
  );
}

