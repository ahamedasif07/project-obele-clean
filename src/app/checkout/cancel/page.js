import Link from "next/link";
import styles from "../page.module.css";

export default function CheckoutCancelPage() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.label}>Checkout cancelled</p>
        <h1>No worries</h1>
        <p className={styles.text}>
          Your cart is still saved. You can return anytime to complete your
          purchase.
        </p>
        <Link href="/#products" className={styles.btn}>
          Back to products
        </Link>
      </div>
    </main>
  );
}
