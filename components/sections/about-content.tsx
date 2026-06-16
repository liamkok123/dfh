"use client";

import { Users, Target, Tag } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import SplitText from "@/components/ui/split-text";
import { ABOUT } from "@/lib/data";
import CtaStrip from "@/components/sections/cta-strip";

export default function AboutContent() {
  return (
    <>
      <section className="container-px mx-auto max-w-6xl py-16 sm:py-24">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-fg/70 dark:border-slate-800">
            אודות
          </span>
          <h1 className="mt-6 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            <SplitText text="שני שותפים, מטרה אחת – לעזור לעסקים לצמוח דיגיטלית" />
          </h1>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="space-y-5 text-lg leading-relaxed text-fg/70">
              <p>{ABOUT.intro}</p>
              <p>{ABOUT.story}</p>
              <p>{ABOUT.mission}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-900/30">
                  <Users size={20} />
                </div>
                <h3 className="mt-4 font-semibold">מי אנחנו</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/60">
                  שני מייסדים שעובדים על כל פרויקט יחד, מתחילתו ועד סופו –
                  בלי גורמים נוספים באמצע.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-900/30">
                  <Target size={20} />
                </div>
                <h3 className="mt-4 font-semibold">המטרה שלנו</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/60">
                  לעזור לעסק שלכם לעשות צעד אחד קדימה דיגיטלית – לא יותר
                  ולא פחות.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="container-px mx-auto max-w-6xl py-14 sm:py-20">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-500 shadow-card dark:bg-slate-800">
                  <Tag size={20} />
                </div>
                <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                  <SplitText text="איך אנחנו מתמחרים פרויקט" />
                </h2>
              </div>
              <div className="lg:col-span-2">
                <p className="text-lg leading-relaxed text-fg/70">
                  {ABOUT.pricing}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}
