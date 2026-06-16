import { Eye, TrendingUp, ArrowLeftCircle } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import SplitText from "@/components/ui/split-text";
import AuroraBackground from "@/components/ui/aurora-bg";
import { VALUE_POINTS } from "@/lib/data";

const icons = [Eye, TrendingUp, ArrowLeftCircle];

export default function ValuePoints() {
  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
      <AuroraBackground />
      <div aria-hidden className="pointer-events-none absolute left-1/3 top-0 -z-10 h-80 w-80 rounded-full bg-brand-400/10 blur-3xl animate-float-orb-a motion-reduce:animate-none" />
      <div className="container-px relative mx-auto max-w-6xl py-14 sm:py-20">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              <SplitText text="איך אתר מקצועי עוזר לעסק שלכם לצמוח" />
            </h2>
            <p className="mt-3 text-fg/60">
              אתר טוב הוא לא רק עיצוב יפה – הוא כלי שעוזר לעסק שלכם להתקדם.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {VALUE_POINTS.map((point, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={point.title} delay={i * 0.05}>
                <div className="flex h-full flex-col gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-500 shadow-card dark:bg-slate-800">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-semibold">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-fg/60">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
