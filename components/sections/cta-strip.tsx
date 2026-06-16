import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import MagneticButton from "@/components/ui/magnetic-button";
import SplitText from "@/components/ui/split-text";
import AuroraBackground from "@/components/ui/aurora-bg";
import { SITE } from "@/lib/data";

export default function CtaStrip() {
  return (
    <section className="border-t border-slate-200 dark:border-slate-800">
      <div className="container-px mx-auto max-w-6xl py-14 sm:py-20">
        <Reveal>
          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-brand-500 p-8 sm:flex-row sm:items-center sm:p-10">
            <AuroraBackground className="opacity-60 mix-blend-overlay" />
            <div aria-hidden className="pointer-events-none absolute -left-10 -top-10 -z-10 h-56 w-56 rounded-full bg-white/10 blur-3xl animate-float-orb-a motion-reduce:animate-none" />
            <div aria-hidden className="pointer-events-none absolute -bottom-12 -right-8 -z-10 h-48 w-48 rounded-full bg-brand-300/20 blur-3xl animate-float-orb-b motion-reduce:animate-none" />
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl"><SplitText text="רוצים לדבר על האתר שלכם?" /></h2>
              <p className="mt-2 max-w-xl text-brand-50/90">נשמע מה אתם צריכים, ונציע לכם דרך ברורה להתקדם – בלי התחייבות.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton>
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"><MessageCircle size={16} />WhatsApp</a>
              </MagneticButton>
              <MagneticButton>
                <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-50">צור קשר<ArrowLeft size={16} /></Link>
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
