import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-px mx-auto flex max-w-6xl flex-col items-start py-24 sm:py-32">
      <p className="text-sm font-medium text-brand-500">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        העמוד שחיפשתם לא נמצא
      </h1>
      <p className="mt-3 max-w-md text-fg/60">
        ייתכן שהקישור שגוי או שהעמוד הוסר. אפשר לחזור לעמוד הראשי או ליצור
        איתנו קשר.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-600"
        >
          חזרה לעמוד הראשי
          <ArrowLeft size={16} />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
        >
          צור קשר
        </Link>
      </div>
    </section>
  );
}
