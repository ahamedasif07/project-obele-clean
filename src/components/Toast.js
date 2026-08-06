"use client";

import { useEffect } from "react";
import { X, CheckCircle2, AlertCircle, Info } from "lucide-react";
import styles from "./Toast.module.css";

export default function Toast({ message, type = "info", onClose, duration = 4000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const Icon = () => {
    switch (type) {
      case "success":
        return <CheckCircle2 className={styles.iconSuccess} size={18} />;
      case "error":
        return <AlertCircle className={styles.iconError} size={18} />;
      default:
        return <Info className={styles.iconInfo} size={18} />;
    }
  };

  return (
    <div className={`${styles.toast} ${styles[type]}`} role="alert">
      <div className={styles.content}>
        <Icon />
        <span className={styles.message}>{message}</span>
      </div>
      <button onClick={onClose} className={styles.closeBtn} aria-label="Close notification">
        <X size={14} />
      </button>
      <div 
        className={styles.progressBar} 
        style={{ animationDuration: `${duration}ms` }} 
      />
    </div>
  );
}
