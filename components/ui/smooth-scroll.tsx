"use client";

import { useEffect } from "react";

/**
 * Adds weighted, inertial easing to mouse-wheel scrolling on desktop (fine pointer)
 * without virtualizing or replacing native scroll. window.scrollY remains the single
 * source of truth at all times, so every other scroll-driven effect on the site keeps
 * working untouched. Touch devices and prefers-reduced-motion are left fully native.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reducedMotion) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let ticking = false;
    let frameId = 0;

    const clamp = (v: number) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(v, Math.max(max, 0)));
    };

    const raf = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.4) {
        current = target;
        window.scrollTo(0, current);
        ticking = false;
        return;
      }
      window.scrollTo(0, current);
      frameId = requestAnimationFrame(raf);
    };

    const handleWheel = (e: WheelEvent) => {
      // Let modifier-key scroll (e.g. browser zoom gestures) behave natively.
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      target = clamp(target + e.deltaY);
      if (!ticking) {
        ticking = true;
        frameId = requestAnimationFrame(raf);
      }
    };

    const handleNativeScroll = () => {
      if (!ticking) {
        target = window.scrollY;
        current = window.scrollY;
      }
    };

    const handleResize = () => {
      target = clamp(target);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("resize", handleResize);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return null;
}
