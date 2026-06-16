import Link from "next/link";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/data";
import Logo from "@/components/ui/logo";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="container-px mx-auto flex max-w-6xl flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col items-start gap-3">
          <Logo variant="full" height={28} />
          <p className="text-sm text-fg/55">בונים אתרים שמתאימים לרמת העסק שלכם.</p>
        </div>
        <nav className="flex flex-wrap items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-fg/70 transition-colors hover:text-fg">{link.label}</Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-sm text-fg/70">
          <a href={SITE.phoneHref} className="flex items-center gap-2 transition-colors hover:text-fg"><Phone size={15} /><span dir="ltr">{SITE.phone}</span></a>
          <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-[#25D366]"><MessageCircle size={15} /><span>WhatsApp</span></a>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition-colors hover:text-fg"><Mail size={15} /><span dir="ltr">{SITE.email}</span></a>
        </div>
      </div>
      <div className="container-px mx-auto max-w-6xl border-t border-slate-200 py-4 text-xs text-fg/40 dark:border-slate-800">
        <p>&copy; {new Date().getFullYear()} LK – אנחנו בונים אתרים. כל הזכויות שמורות.</p>
      </div>
    </footer>
  );
}
