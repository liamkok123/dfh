"use client";
import { Phone, Mail, ArrowLeft, MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/reveal";
import TiltCard from "@/components/ui/tilt-card";
import SplitText from "@/components/ui/split-text";
import { SITE, CONTACT_INTRO } from "@/lib/data";

export default function ContactContent() {
  return (
    <section className="container-px mx-auto max-w-6xl py-16 sm:py-24">
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-fg/70 dark:border-slate-800">צור קשר</span>
        <h1 className="mt-6 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl"><SplitText text="נשמח לדבר על הפרויקט שלכם" /></h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg/65">{CONTACT_INTRO}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:max-w-3xl">
          <TiltCard cursorLabel="CALL">
            <a href={SITE.phoneHref} className="group flex items-center justify-between rounded-2xl border border-slate-200 p-6 transition-all duration-300 hover:border-brand-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:hover:border-brand-700">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-900/30"><Phone size={20} /></span>
                <div><p className="text-xs text-fg/50">טלפון</p><p className="font-semibold" dir="ltr">{SITE.phone}</p></div>
              </div>
              <ArrowLeft size={18} className="text-fg/30 transition-transform group-hover:-translate-x-1 group-hover:text-brand-500" />
            </a>
          </TiltCard>
          <TiltCard cursorLabel="CHAT">
            <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl border border-slate-200 p-6 transition-all duration-300 hover:border-[#25D366] hover:-translate-y-1 hover:shadow-md dark:border-slate-800">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366]"><MessageCircle size={20} /></span>
                <div><p className="text-xs text-fg/50">WhatsApp</p><p className="font-semibold">שלחו הודעה</p></div>
              </div>
              <ArrowLeft size={18} className="text-fg/30 transition-transform group-hover:-translate-x-1 group-hover:text-[#25D366]" />
            </a>
          </TiltCard>
          <TiltCard cursorLabel="EMAIL">
            <a href={`mailto:${SITE.email}`} className="group flex items-center justify-between rounded-2xl border border-slate-200 p-6 transition-all duration-300 hover:border-brand-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:hover:border-brand-700">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-900/30"><Mail size={20} /></span>
                <div><p className="text-xs text-fg/50">אימייל</p><p className="break-all font-semibold" dir="ltr">{SITE.email}</p></div>
              </div>
              <ArrowLeft size={18} className="text-fg/30 transition-transform group-hover:-translate-x-1 group-hover:text-brand-500 shrink-0" />
            </a>
          </TiltCard>
        </div>
      </Reveal>
    </section>
  );
}
