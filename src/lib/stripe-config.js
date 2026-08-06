export function isStripeConfigured() {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  return Boolean(secretKey && secretKey.startsWith("sk_"));
}

export function isStripeWebhookConfigured() {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  return Boolean(secret && secret.startsWith("whsec_"));
}

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}
