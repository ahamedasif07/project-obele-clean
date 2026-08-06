"use client";

import { useRef } from "react";
import styles from "./LightboxTrigger.module.css";

export default function LightboxTrigger({ className = "", label, onOpen, children }) {
  const pointerStart = useRef(null);
  const openedFromTouch = useRef(false);

  const open = () => {
    onOpen();
  };

  const handlePointerDown = (event) => {
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };
  };

  const handlePointerUp = (event) => {
    if (!pointerStart.current) return;

    const dx = event.clientX - pointerStart.current.x;
    const dy = event.clientY - pointerStart.current.y;
    pointerStart.current = null;

    if (Math.hypot(dx, dy) > 16) return;

    if (event.pointerType === "touch") {
      openedFromTouch.current = true;
      window.setTimeout(() => {
        openedFromTouch.current = false;
      }, 400);
    }

    event.preventDefault();
    open();
  };

  const handleClick = (event) => {
    if (openedFromTouch.current) {
      event.preventDefault();
      return;
    }
    open();
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className={`${styles.trigger} ${className}`.trim()}
      aria-label={label}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={handleClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      }}
    >
      {children}
    </div>
  );
}
