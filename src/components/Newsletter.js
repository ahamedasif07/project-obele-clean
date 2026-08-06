"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useToast } from "./ToastContext";
import styles from "./Newsletter.module.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const showToast = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.trim() !== "") {
      showToast(`Thank you for subscribing! We've registered ${email}.`, "success");
      setEmail("");
    }
  };

  return (
    <section className={styles.newsletterSection}>
      <div className="container">
        <div className={styles.newsletterContainer}>
          <h2 className={styles.title}>Be part of our journey.</h2>
          <p className={styles.subtitle}>
            Stay updated on new products, events, and more.
          </p>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className={styles.submitBtn}>
              Subscribe
              <ArrowRight size={16} strokeWidth={2.5} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
