"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Settings,
  ExternalLink,
  Menu,
  X,
  Radio,
} from "lucide-react";
import { useState } from "react";
import AdminLogoutButton from "./AdminLogoutButton";
import styles from "./AdminLayout.module.css";

const navItems = [
  { href: "/admin", label: "Översikt", icon: LayoutDashboard, exact: true },
  { href: "/admin/visitors", label: "Besökare", icon: Radio },
  { href: "/admin/products", label: "Produkter", icon: Package },
  { href: "/admin/orders", label: "Ordrar", icon: ShoppingBag },
  { href: "/admin/settings", label: "Inställningar", icon: Settings },
];

export default function AdminLayout({ children, title, subtitle }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isActive(href, exact) {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  }

  return (
    <div className={styles.shell}>
      <aside className={`${styles.sidebar} ${mobileOpen ? styles.sidebarOpen : ""}`}>
        <div className={styles.sidebarTop}>
          <Link href="/admin" className={styles.brand}>
            <span className={styles.brandMark}>obele.</span>
            <span className={styles.brandSub}>Admin</span>
          </Link>
          <button
            type="button"
            className={styles.mobileClose}
            onClick={() => setMobileOpen(false)}
            aria-label="Stäng meny"
          >
            <X size={20} />
          </button>
        </div>

        <nav className={styles.nav}>
          {navItems.map(({ href, label, icon: Icon, exact }) => (
            <Link
              key={href}
              href={href}
              className={`${styles.navLink} ${isActive(href, exact) ? styles.navLinkActive : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <Link href="/" className={styles.footerLink} target="_blank">
            <ExternalLink size={16} />
            Visa webbshop
          </Link>
          <AdminLogoutButton variant="sidebar" />
        </div>
      </aside>

      {mobileOpen && (
        <button
          type="button"
          className={styles.backdrop}
          onClick={() => setMobileOpen(false)}
          aria-label="Stäng meny"
        />
      )}

      <div className={styles.main}>
        <header className={styles.header}>
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMobileOpen(true)}
            aria-label="Öppna meny"
          >
            <Menu size={22} />
          </button>
          <div className={styles.headerText}>
            {title && <h1 className={styles.pageTitle}>{title}</h1>}
            {subtitle && <p className={styles.pageSubtitle}>{subtitle}</p>}
          </div>
          <AdminLogoutButton variant="header" />
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
