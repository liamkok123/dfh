"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, animate } from "framer-motion";
import Logo from "@/components/ui/logo";

const SESSION_KEY = "lk-preloaded";

export default function Preloader() {
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const barScaleX = useTransform(count, (v) => v / 100);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadyShown = false;
    }

    if (alreadyShown || reducedMotion) {
      setDone(true);
      return;
    }

    setShow(true);
    document.body.style.overflow = "hidden";

    const controls = animate(count, 100, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onComplete: () => {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* ignore */
        }
        window.setTimeout(() => {
          setShow(false);
          document.body.style.overflow = "";
        }, 280);
      },
    });

    return () => controls.stop();
  }, [count]);

  if (done) return null;

  return (
    <AnimatePresence onExitComplete={() => setDone(true)}>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)", scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 bg-canvas"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <Logo variant="icon" height={56} priority />
          </motion.div>
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.3em] text-fg/40">
            <span>LOADING</span>
            <motion.span className="tabular-nums text-fg/70">{rounded}</motion.span>
            <span>%</span>
          </div>
          <div className="h-px w-40 overflow-hidden bg-fg/10">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-400 via-brand-500 to-fuchsia-400"
              style={{ scaleX: barScaleX }}
              initial={{ originX: 0 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
