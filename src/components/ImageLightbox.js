"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { X } from "lucide-react";
import styles from "./ImageLightbox.module.css";

const Packaging3D = dynamic(() => import("./Packaging3D"), { ssr: false });

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const DISMISS_THRESHOLD = 64;

export default function ImageLightbox({
  isOpen,
  onClose,
  image,
  caption,
  sectionLabel,
  sectionTitle,
  is3D = false,
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [pinchActive, setPinchActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dragStart = useRef(null);
  const panStart = useRef(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const pointersRef = useRef(new Map());
  const pinchRef = useRef(null);
  const usedMultiTouchRef = useRef(false);
  const viewportRef = useRef(null);

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setDragOffset({ x: 0, y: 0 });
    dragOffsetRef.current = { x: 0, y: 0 };
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    pointersRef.current.clear();
    pinchRef.current = null;
    usedMultiTouchRef.current = false;
    setPinchActive(false);
  }, []);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    window.setTimeout(() => {
      setIsClosing(false);
      resetView();
      onClose();
    }, 180);
  }, [onClose, resetView]);

  const dismissWithSwipe = useCallback(
    (x, y) => {
      setIsClosing(true);
      const nextOffset = { x: x * 2.2, y: y * 2.2 };
      setDragOffset(nextOffset);
      dragOffsetRef.current = nextOffset;
      window.setTimeout(() => {
        setIsClosing(false);
        resetView();
        onClose();
      }, 180);
    },
    [onClose, resetView]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  useEffect(() => {
    if (!isOpen) return undefined;

    resetView();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleClose, isOpen, resetView]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !isOpen) return undefined;

    const preventScroll = (event) => {
      if (pointersRef.current.size > 0) event.preventDefault();
    };

    viewport.addEventListener("touchmove", preventScroll, { passive: false });
    return () => {
      viewport.removeEventListener("touchmove", preventScroll);
    };
  }, [isOpen]);

  const updateDragOffset = (offset) => {
    dragOffsetRef.current = offset;
    setDragOffset(offset);
  };

  const getPointerList = () => [...pointersRef.current.values()];

  const getPinchDistance = (points) => {
    if (points.length < 2) return 0;
    return Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y);
  };

  const applyPinchZoom = () => {
    const points = getPointerList();
    if (points.length < 2 || !pinchRef.current) return;

    const distance = getPinchDistance(points);
    if (distance <= 0) return;

    const nextZoom = Math.min(
      MAX_ZOOM,
      Math.max(MIN_ZOOM, pinchRef.current.startZoom * (distance / pinchRef.current.startDistance))
    );

    zoomRef.current = nextZoom;
    setZoom(nextZoom);

    if (nextZoom === MIN_ZOOM) {
      panRef.current = { x: 0, y: 0 };
      setPan({ x: 0, y: 0 });
    }

    updateDragOffset({ x: 0, y: 0 });
  };

  const handleWheel = (event) => {
    if (is3D) return;
    event.preventDefault();
    const nextZoom =
      event.deltaY < 0
        ? Math.min(MAX_ZOOM, zoomRef.current + 0.35)
        : Math.max(MIN_ZOOM, zoomRef.current - 0.35);
    zoomRef.current = nextZoom;
    setZoom(nextZoom);
    if (nextZoom === MIN_ZOOM) {
      panRef.current = { x: 0, y: 0 };
      setPan({ x: 0, y: 0 });
    }
  };

  const handlePointerDown = (event) => {
    if (is3D) return;
    if (event.button !== 0) return;

    pointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    if (pointersRef.current.size >= 2) {
      usedMultiTouchRef.current = true;
      setPinchActive(true);
      dragStart.current = null;
      panStart.current = null;
      setIsDragging(false);
      updateDragOffset({ x: 0, y: 0 });

      const points = getPointerList();
      pinchRef.current = {
        startDistance: getPinchDistance(points),
        startZoom: zoomRef.current,
      };
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);

    if (zoomRef.current > 1) {
      panStart.current = {
        x: event.clientX,
        y: event.clientY,
        panX: panRef.current.x,
        panY: panRef.current.y,
      };
      return;
    }

    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
    };
    updateDragOffset({ x: 0, y: 0 });
  };

  const handlePointerMove = (event) => {
    if (is3D) return;
    if (!pointersRef.current.has(event.pointerId)) return;

    pointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    if (pointersRef.current.size >= 2) {
      usedMultiTouchRef.current = true;
      setPinchActive(true);
      applyPinchZoom();
      return;
    }

    if (!isDragging || usedMultiTouchRef.current) return;

    if (zoomRef.current > 1 && panStart.current) {
      const deltaX = event.clientX - panStart.current.x;
      const deltaY = event.clientY - panStart.current.y;
      const nextPan = {
        x: panStart.current.panX + deltaX / zoomRef.current,
        y: panStart.current.panY + deltaY / zoomRef.current,
      };
      panRef.current = nextPan;
      setPan(nextPan);
      return;
    }

    if (!dragStart.current) return;
    updateDragOffset({
      x: event.clientX - dragStart.current.x,
      y: event.clientY - dragStart.current.y,
    });
  };

  const finishPointer = (event) => {
    if (is3D) return;
    if (!pointersRef.current.has(event.pointerId)) return;

    pointersRef.current.delete(event.pointerId);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (pointersRef.current.size >= 2) {
      const points = getPointerList();
      pinchRef.current = {
        startDistance: getPinchDistance(points),
        startZoom: zoomRef.current,
      };
      return;
    }

    if (pointersRef.current.size === 1) {
      pinchRef.current = null;
      const remainingId = [...pointersRef.current.keys()][0];
      const remainingPoint = pointersRef.current.get(remainingId);

      if (zoomRef.current > 1 && remainingPoint) {
        panStart.current = {
          x: remainingPoint.x,
          y: remainingPoint.y,
          panX: panRef.current.x,
          panY: panRef.current.y,
        };
      }

      return;
    }

    setIsDragging(false);
    pinchRef.current = null;
    setPinchActive(false);

    if (usedMultiTouchRef.current) {
      usedMultiTouchRef.current = false;
      dragStart.current = null;
      panStart.current = null;
      updateDragOffset({ x: 0, y: 0 });
      return;
    }

    if (zoomRef.current > 1) {
      panStart.current = null;
      dragStart.current = null;
      return;
    }

    const { x, y } = dragOffsetRef.current;
    const distance = Math.hypot(x, y);
    if (distance >= DISMISS_THRESHOLD) {
      dismissWithSwipe(x, y);
    } else {
      updateDragOffset({ x: 0, y: 0 });
    }

    dragStart.current = null;
    panStart.current = null;
  };

  const handleDoubleClick = () => {
    if (is3D) return;
    if (zoomRef.current > 1) {
      zoomRef.current = 1;
      panRef.current = { x: 0, y: 0 };
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    zoomRef.current = 2;
    setZoom(2);
  };

  if (!mounted || (!isOpen && !isClosing)) return null;

  const dragScale = Math.max(0.88, 1 - Math.hypot(dragOffset.x, dragOffset.y) / 900);
  const isInteracting =
    !pinchActive &&
    (isDragging || Math.hypot(dragOffset.x, dragOffset.y) > 0 || isClosing);
  const dialogTransform = isClosing
    ? `translate(${dragOffset.x}px, ${dragOffset.y}px) scale(${dragScale * 0.92})`
    : `translate(${dragOffset.x}px, ${dragOffset.y}px) scale(${dragScale})`;

  return createPortal(
    <div
      className={`${styles.overlay} ${isOpen && !isClosing ? styles.overlayOpen : ""} ${
        isClosing ? styles.overlayClosing : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={caption || sectionTitle || "Image preview"}
    >
      <button
        type="button"
        className={styles.backdrop}
        onClick={handleClose}
        aria-label="Close image preview"
      />

      <div
        className={`${styles.dialog} ${isDragging && !pinchActive ? styles.dialogDragging : ""}`}
        style={isInteracting ? { transform: dialogTransform } : undefined}
      >
        <div className={styles.accentBar} aria-hidden="true" />

        <header className={styles.header}>
          <div className={styles.headerText}>
            {sectionLabel ? <p className={styles.sectionLabel}>{sectionLabel}</p> : null}
            <h3 className={styles.sectionTitle}>
              {caption || sectionTitle || "Preview"}
            </h3>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={handleClose}
            aria-label="Close"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </header>

        <div
          ref={viewportRef}
          className={`${styles.viewport} ${is3D ? styles.viewport3D : ""}`}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointer}
          onPointerCancel={finishPointer}
          onDoubleClick={handleDoubleClick}
        >
          {is3D ? (
            <Packaging3D scale={1.3} />
          ) : image ? (
            <img
              src={image.src}
              alt={image.alt}
              className={styles.image}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              }}
              draggable={false}
            />
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
