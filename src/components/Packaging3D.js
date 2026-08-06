"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import styles from "./Packaging3D.module.css";

/**
 * Sprite-rotation 360° viewer.
 * Uses 8 photorealistic renders at 45° intervals.
 * Drag to rotate — cross-fades between frames for smooth transitions.
 */

const FRAMES = [
  "/images/pouch-0.png",
  "/images/pouch-45.png",
  "/images/pouch-90.png",
  "/images/pouch-135.png",
  "/images/pouch_back_view.png", // Used for 180
  "/images/pouch_back_view.png", // Newly uploaded back view (225)
  "/images/pouch-270.png",
  "/images/pouch-0.png", // Used instead of 315
];

const FRAME_COUNT = FRAMES.length;

export default function Packaging3D({ scale = 1.0, interactive = true }) {
  const W = 260 * scale;
  const H = 320 * scale;

  const [angle, setAngle] = useState(0); // 0–360 continuous
  const [dragging, setDragging] = useState(false);

  const dragRef = useRef(null);
  const viewerRef = useRef(null);
  const movedRef = useRef(false);
  const vel = useRef(0);
  const raf = useRef(null);
  const autoRef = useRef(null);
  const angleRef = useRef(0);

  // Keep angleRef in sync
  useEffect(() => { angleRef.current = angle; }, [angle]);

  // Snap to the nearest frame — no blending, no transparency
  const normalizedAngle = ((angle % 360) + 360) % 360;
  const activeFrame = Math.round((normalizedAngle / 360) * FRAME_COUNT) % FRAME_COUNT;

  /* ─── Auto-rotation when idle ─── */
  const stopAuto = useCallback(() => {
    if (autoRef.current) { cancelAnimationFrame(autoRef.current); autoRef.current = null; }
  }, []);

  const startAuto = useCallback(() => {
    stopAuto();
    let prev = performance.now();
    const tick = (now) => {
      const dt = now - prev; prev = now;
      setAngle(a => (a + dt * 0.012) % 360);
      autoRef.current = requestAnimationFrame(tick);
    };
    autoRef.current = requestAnimationFrame(tick);
  }, [stopAuto]);

  useEffect(() => {
    if (dragging) return;
    // Auto-rotation is disabled per user request
    return () => { stopAuto(); };
  }, [dragging, stopAuto]);

  /* ─── Animate to a target angle (shortest path) ─── */
  const animateToAngle = useCallback((targetAngle) => {
    if (raf.current) cancelAnimationFrame(raf.current);

    const start = angleRef.current;
    let delta = targetAngle - (start % 360);
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    const end = start + delta;

    let t0 = null;
    const anim = (ts) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / 280, 1);
      const ep = 1 - Math.pow(1 - p, 3);
      setAngle(start + (end - start) * ep);
      if (p < 1) raf.current = requestAnimationFrame(anim);
      else setAngle(((end % 360) + 360) % 360);
    };
    raf.current = requestAnimationFrame(anim);
  }, []);

  const stepFrame = useCallback(
    (direction) => {
      if (!interactive) return;
      stopAuto();
      if (raf.current) cancelAnimationFrame(raf.current);
      vel.current = 0;

      const norm = ((angleRef.current % 360) + 360) % 360;
      const currentFrame = Math.round((norm / 360) * FRAME_COUNT) % FRAME_COUNT;
      const nextFrame = (currentFrame + direction + FRAME_COUNT) % FRAME_COUNT;
      const targetAngle = (nextFrame / FRAME_COUNT) * 360;
      animateToAngle(targetAngle);
    },
    [interactive, stopAuto, animateToAngle],
  );

  const runInertia = useCallback(() => {
    if (raf.current) cancelAnimationFrame(raf.current);
    const decay = 0.92;
    const tick = () => {
      const v = vel.current;
      if (Math.abs(v) < 0.08) return;
      setAngle(a => (a + v) % 360);
      vel.current = v * decay;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  /* ─── Drag start ─── */
  const onDown = useCallback((e) => {
    if (!interactive) return;
    stopAuto();
    if (raf.current) cancelAnimationFrame(raf.current);

    const cx = e.clientX;
    dragRef.current = { sx: cx, startAngle: angleRef.current, lastX: cx, lastT: performance.now() };
    movedRef.current = false;
    vel.current = 0;
    setDragging(true);
  }, [interactive, stopAuto]);

  /* ─── Drag move / up ─── */
  useEffect(() => {
    if (!dragging) return;

    const move = (e) => {
      const cx = e.clientX;
      const dx = cx - dragRef.current.sx;
      if (Math.abs(dx) > 8) movedRef.current = true;

      const now = performance.now();
      const dt = Math.max(now - dragRef.current.lastT, 1);
      vel.current = ((cx - dragRef.current.lastX) / dt) * 8;
      dragRef.current.lastX = cx;
      dragRef.current.lastT = now;

      setAngle((dragRef.current.startAngle + dx * 0.5) % 360);
    };

    const up = (e) => {
      const wasClick = !movedRef.current && dragRef.current;
      setDragging(false);

      if (wasClick && interactive && viewerRef.current) {
        const rect = viewerRef.current.getBoundingClientRect();
        const cx = e.clientX;
        if (cx != null) {
          const direction = cx - rect.left < rect.width / 2 ? -1 : 1;
          stepFrame(direction);
          return;
        }
      }

      runInertia();
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [dragging, runInertia, interactive, stepFrame]);

  const onPointerMove = useCallback(
    (e) => {
      if (dragging || !interactive) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const isLeft = e.clientX - rect.left < rect.width / 2;
      e.currentTarget.style.cursor = isLeft ? "w-resize" : "e-resize";
    },
    [dragging, interactive],
  );

  const onPointerLeave = useCallback((e) => {
    e.currentTarget.style.cursor = "grab";
  }, []);

  /* ─── Double-click reset ─── */
  const onDblClick = useCallback(() => {
    stopAuto();
    animateToAngle(0);
  }, [stopAuto, animateToAngle]);

  return (
    <div
      className={`${styles.scene} ${dragging ? styles.sceneDragging : ""}`}
      style={{ width: W, height: H + 28 }}
    >
      <div
        ref={viewerRef}
        className={styles.viewer}
        style={{ width: W, height: H }}
        onPointerDown={onDown}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onDoubleClick={onDblClick}
      >
        {/* Only render the active frame */}
        {FRAMES.map((src, i) => {
          return (
            <img
              key={i}
              src={src}
              alt={"NanaQaisi angle " + (i * 45)}
              className={styles.frameImg}
              style={{ opacity: i === activeFrame ? 1 : 0 }}
              draggable={false}
            />
          );
        })}
      </div>

      {/* Soft ground shadow */}
      <div className={styles.shadow} style={{ width: W * 0.5 }} />

      {interactive && (
        <p className={styles.hint} aria-hidden="true">
          Click left or right · Drag to rotate · Double-click to reset
        </p>
      )}
    </div>
  );
}
