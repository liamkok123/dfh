import { Globe, Layout, ShoppingCart, Settings2 } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import TiltCard from "@/components/ui/tilt-card";
import SplitText from "@/components/ui/split-text";
import AuroraBackground from "@/components/ui/aurora-bg";
import { SERVICES } from "@/lib/data";

const icons = [Globe, Layout, ShoppingCart, Settings2];

export default function Services() {
  return (
    <section className="relative container-px mx-auto max-w-6xl border-t border-slate-200 py-14 sm:py-20 dark:border-slate-800">
      <AuroraBackground />
      <div aria-hidden className="pointer-events-none absolute -left-20 top-10 -z-10 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl animate-float-orb-a motion-reduce:animate-none" />
      <div aria-hidden className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl animate-float-orb-b motion-reduce:animate-none" />
      <Reveal>
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl"><SplitText text="מה אנחנו בונים" /></h2>
          <p className="mt-3 text-fg/60">כל פרויקט שונה, אבל אלה התחומים המרכזיים שבהם אנחנו עוסקים.</p>
        </div>
      </Reveal>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={service.title} delay={i * 0.05}>
              <TiltCard className="h-full" cursorLabel="VIEW">
                <div className="group h-full rounded-2xl border border-slate-200 p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lg dark:border-slate-800 dark:hover:border-brand-800">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500 transition-transform duration-300 group-hover:scale-110 dark:bg-brand-900/30"><Icon size={20} /></div>
                  <h3 className="mt-4 font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/60">{service.description}</p>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
