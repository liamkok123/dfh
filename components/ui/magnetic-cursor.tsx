"use client";

import { useEffect, useRef } from "react";

export default function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let hoveringInteractive = false;
    let activeLabel = "";

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const labelSelector = "[data-cursor-label]";
    const interactiveSelector = `a, button, [role='button'], input, textarea, select, [data-magnetic], ${labelSelector}`;

    const readLabel = (target: Element) => {
      const labelEl = target.closest(labelSelector) as HTMLElement | null;
      return labelEl?.dataset.cursorLabel ?? "";
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest(interactiveSelector)) {
        hoveringInteractive = true;
        activeLabel = readLabel(target);
      }
    };
    const handleOut = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest(interactiveSelector)) {
        hoveringInteractive = false;
        activeLabel = "";
      }
    };
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mouseout", handleOut);

    let frameId = 0;
    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (activeLabel) {
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(1)`;
        ring.style.width = "84px";
        ring.style.height = "84px";
        ring.style.opacity = "1";
        ring.style.background = "rgb(93 43 253)";
        ring.style.borderColor = "transparent";
        ring.style.mixBlendMode = "normal";
        dot.style.opacity = "0";
        label.textContent = activeLabel;
        label.style.opacity = "1";
        label.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(1)`;
      } else {
        const scale = hoveringInteractive ? 1.8 : 1;
        ring.style.width = "32px";
        ring.style.height = "32px";
        ring.style.background = "transparent";
        ring.style.borderColor = "";
        ring.style.mixBlendMode = "";
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ring.style.opacity = hoveringInteractive ? "0.9" : "0.5";
        dot.style.opacity = "1";
        label.style.opacity = "0";
        label.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(0.6)`;
      }

      frameId = requestAnimationFrame(animate);
    };
    animate();

    document.documentElement.classList.add("custom-cursor-active");

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mouseout", handleOut);
      cancelAnimationFrame(frameId);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[200] hidden h-1.5 w-1.5 rounded-full bg-brand-500 transition-opacity duration-150 [@media(pointer:fine)]:block"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[200] hidden h-8 w-8 rounded-full border border-brand-400/70 transition-[opacity,width,height,background-color] duration-200 [@media(pointer:fine)]:block"
      />
      <span
        ref={labelRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[201] hidden select-none text-[11px] font-semibold uppercase tracking-[0.15em] text-white opacity-0 transition-opacity duration-200 [@media(pointer:fine)]:block"
      />
    </>
  );
}
