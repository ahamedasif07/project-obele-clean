"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useToast } from "./ToastContext";
import { useCart } from "./CartContext";
import { ShoppingBag } from "lucide-react";
import styles from "./Navbar.module.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/#products", label: "Products", anchorOnly: true },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/#contact", label: "Contact", anchorOnly: true },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const showToast = useToast();
  const { itemCount, setIsOpen: setCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial scroll position
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const goHome = (event) => {
    event.preventDefault();
    closeMenu();
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
      return;
    }
    window.location.href = "/";
  };



  const isOurStory = pathname === "/our-story";

  return (
    <nav
      className={`${styles.navbar} ${
        scrolled ? styles.navbarScrolled : ""
      } ${
        isOurStory
          ? styles.navbarBlack
          : pathname !== "/"
            ? styles.navbarSubpage
            : ""
      }`}
    >
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo} onClick={goHome}>
          <Image
            src="/images/hero-logo-only.png"
            alt="obele."
            width={120}
            height={36}
            priority
            className={styles.logoImage}
          />
        </Link>

        <ul className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}>
          {navItems.map((item) => (
            <li
              key={item.href}
              className={[
                pathname === item.href ? styles.active : "",
                item.anchorOnly ? styles.anchorOnly : "",
              ]
                .filter(Boolean)
                .join(" ") || undefined}
            >
              <Link href={item.href} onClick={closeMenu}>
                {item.label}
              </Link>
            </li>
          ))}
          <li className={styles.mobileShopItem}>
            <Link href="/#products" className={styles.mobileShopBtn} onClick={closeMenu}>
              Shop Now
            </Link>
          </li>
        </ul>

        <div className={styles.desktopActions}>
          <Link href="/#products" className={styles.shopBtn} onClick={closeMenu}>
            Shop Now
          </Link>
          <button className={styles.cartBtn} onClick={() => setCartOpen(true)} aria-label="Open cart">
            <ShoppingBag size={20} />
            {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
          </button>
        </div>

        <div className={styles.mobileActions}>
          <button className={styles.cartBtn} onClick={() => setCartOpen(true)} aria-label="Open cart">
            <ShoppingBag size={22} />
            {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
          </button>
          <button
            className={`${styles.menuToggle} ${menuOpen ? styles.menuToggleOpen : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <button
          className={styles.backdrop}
          onClick={closeMenu}
          aria-label="Close menu"
        />
      )}
    </nav>
  );
}

