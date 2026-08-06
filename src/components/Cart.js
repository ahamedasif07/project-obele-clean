"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartContext";
import { useToast } from "./ToastContext";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import styles from "./Cart.module.css";

export default function Cart() {
  const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, cartTotal } =
    useCart();
  const showToast = useToast();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0 || isCheckingOut || !acceptedTerms) return;

    setIsCheckingOut(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ id, quantity }) => ({ id, quantity })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.code === "STRIPE_NOT_CONFIGURED") {
          showToast(
            "Checkout isn't live yet — the store owner still needs to connect Stripe.",
            "error"
          );
          return;
        }

        throw new Error(data.error || "Checkout failed");
      }

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      throw new Error("Missing checkout URL");
    } catch (error) {
      console.error(error);
      showToast("Could not start checkout. Please try again.", "error");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={() => setIsOpen(false)} />
      <div className={`${styles.cart} ${isOpen ? styles.open : ""}`}>
        <div className={styles.header}>
          <h2>Your Cart</h2>
          <button
            className={styles.closeBtn}
            onClick={() => setIsOpen(false)}
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        <div className={styles.items}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <ShoppingBag size={48} className={styles.emptyIcon} />
              <p>Your cart is empty</p>
              <button className={styles.continueBtn} onClick={() => setIsOpen(false)}>
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemImage}>
                  {item.packaging ? (
                    <img
                      src="/images/pouch-front.webp"
                      alt={item.title}
                      className={styles.pouchThumb}
                    />
                  ) : (
                    <Image src={item.image} alt={item.title} fill className={styles.img} />
                  )}
                </div>
                <div className={styles.itemDetails}>
                  <div className={styles.itemHeader}>
                    <h3>{item.title}</h3>
                    <button
                      className={styles.removeBtn}
                      onClick={() => removeFromCart(item.id)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <p className={styles.price}>{item.price} kr</p>
                  <div className={styles.quantity}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.total}>
              <span>Subtotal</span>
              <span>{cartTotal} kr</span>
            </div>
            <p className={styles.shipping}>Shipping & taxes calculated at checkout</p>
            <label className={styles.termsLabel}>
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className={styles.termsCheckbox}
              />
              <span>
                I have read the{" "}
                <Link href="/legal/kopvillkor" target="_blank" className={styles.termsLink}>
                  Terms of Sale
                </Link>
                ,{" "}
                <Link href="/legal/livsmedel" target="_blank" className={styles.termsLink}>
                  Food Information
                </Link>{" "}
                and{" "}
                <Link href="/legal/integritet" target="_blank" className={styles.termsLink}>
                  Privacy Policy
                </Link>
                . I understand that perishable food is excluded from the 14-day right of
                withdrawal.
              </span>
            </label>
            <button
              className={styles.checkoutBtn}
              onClick={handleCheckout}
              disabled={isCheckingOut || !acceptedTerms}
            >
              {isCheckingOut ? "Redirecting…" : "Checkout"}
            </button>
            <Link href="/setup/stripe" className={styles.setupLink}>
              Store owner? Connect Stripe
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
