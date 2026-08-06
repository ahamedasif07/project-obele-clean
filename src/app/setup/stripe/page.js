import Link from "next/link";
import {
  getSiteUrl,
  isStripeConfigured,
  isStripeWebhookConfigured,
} from "@/lib/stripe-config";
import styles from "./page.module.css";

export const metadata = {
  title: "Stripe Setup — Obele",
  robots: { index: false, follow: false },
};

export default function StripeSetupPage() {
  const configured = isStripeConfigured();
  const webhookConfigured = isStripeWebhookConfigured();
  const siteUrl = getSiteUrl();

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <p className={styles.label}>Store owner setup</p>
        <h1>Connect Stripe Checkout</h1>
        <p className={styles.intro}>
          Checkout is wired up in code. Complete the steps below to start
          accepting payments on Obele.
        </p>

        <div className={styles.statusRow}>
          <span>Stripe API keys</span>
          <span className={configured ? styles.ok : styles.pending}>
            {configured ? "Connected" : "Not configured"}
          </span>
        </div>
        <div className={styles.statusRow}>
          <span>Webhook (optional)</span>
          <span className={webhookConfigured ? styles.ok : styles.pending}>
            {webhookConfigured ? "Connected" : "Not configured"}
          </span>
        </div>

        <ol className={styles.steps}>
          <li>
            Create a free account at{" "}
            <a href="https://dashboard.stripe.com/register" target="_blank" rel="noreferrer">
              stripe.com
            </a>
            .
          </li>
          <li>
            In Stripe Dashboard, open{" "}
            <strong>Developers → API keys</strong> and copy your{" "}
            <strong>Secret key</strong> (starts with <code>sk_test_</code> for
            testing).
          </li>
          <li>
            Add these to <code>.env.local</code> locally and in Vercel project
            settings:
            <pre className={styles.code}>{`STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_SITE_URL=${siteUrl}
STRIPE_WEBHOOK_SECRET=whsec_...  # optional`}</pre>
          </li>
          <li>Restart the dev server after saving env vars.</li>
          <li>
            Test checkout with card <code>4242 4242 4242 4242</code>, any future
            expiry, any CVC.
          </li>
          <li>
            When ready for real sales: complete Stripe business verification,
            switch to live keys (<code>sk_live_</code>), and update env vars in
            Vercel.
          </li>
          <li>
            Optional webhook: in Stripe → Developers → Webhooks, add endpoint{" "}
            <code>{siteUrl}/api/webhooks/stripe</code> and listen for{" "}
            <code>checkout.session.completed</code>.
          </li>
        </ol>

        <div className={styles.actions}>
          <Link href="/" className={styles.btn}>
            Back to site
          </Link>
          <a
            href="https://dashboard.stripe.com/test/apikeys"
            target="_blank"
            rel="noreferrer"
            className={styles.btnSecondary}
          >
            Open Stripe Dashboard
          </a>
        </div>
      </div>
    </main>
  );
}
