"use client";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/data";
import MagneticButton from "@/components/ui/magnetic-button";
import SplitText from "@/components/ui/split-text";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), { ssr: false });

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  const sceneOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.1]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);
  const sceneBlurPx = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const sceneFilter = useMotionTemplate`blur(${sceneBlurPx}px)`;

  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const contentBlurPx = useTransform(scrollYProgress, [0, 0.85], [0, 10]);
  const contentFilter = useMotionTemplate`blur(${contentBlurPx}px)`;

  const vignetteOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.7]);

  return (
    <section ref={sectionRef} className="relative container-px mx-auto max-w-6xl py-16 sm:py-24 overflow-hidden">
      <motion.div style={{ opacity: sceneOpacity, scale: sceneScale, filter: sceneFilter }} className="pointer-events-none absolute inset-0">
        <HeroScene />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ opacity: vignetteOpacity }}
        className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_35%,rgb(var(--bg))_100%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-brand-500/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <motion.div
          style={{ opacity: contentOpacity, y: contentY, scale: contentScale, filter: contentFilter }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-fg/70 dark:border-slate-800">האתר הזה הוא הדוגמה שלנו</span>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            <SplitText text="האתר שלכם הוא הרושם הראשון" />
            <br />
            <SplitText text="שהלקוח שלכם מקבל" className="text-gradient-animated" delay={0.45} />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/65">LK הוא עסק שמקים אתרים ופתרונות דיגיטליים לעסקים – בעיצוב מקצועי, ברור ואמין. אנחנו כאן כדי לעזור לעסק שלכם לעשות צעד אחד קדימה בעולם הדיגיטלי.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25">דברו איתנו<ArrowLeft size={16} /></Link>
            </MagneticButton>
            <MagneticButton>
              <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-medium text-fg transition-all duration-200 hover:border-[#25D366] hover:text-[#25D366] dark:border-slate-800 dark:hover:border-[#25D366]"><MessageCircle size={16} />WhatsApp</a>
            </MagneticButton>
            <MagneticButton>
              <Link href="/about" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700">קצת עלינו</Link>
            </MagneticButton>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
