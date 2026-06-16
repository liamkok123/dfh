"use client";

import { Sparkles } from "lucide-react";

const ITEMS = [
  "אתרי תדמית לעסקים",
  "דפי נחיתה ממוקדים",
  "חנויות ומסחר אונליין",
  "מערכות וכלים דיגיטליים",
  "עיצוב מקצועי ואמין",
  "ליווי מלא מתחילת הדרך ועד הסוף",
];

export default function Marquee() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-slate-200 bg-brand-500/5 py-4 dark:border-slate-800 dark:bg-brand-500/10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
        {track.map((item, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-fg/70">
            <Sparkles size={14} className="text-brand-500" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
