import type { Metadata } from "next";
import AboutContent from "@/components/sections/about-content";

export const metadata: Metadata = {
  title: "אודות",
  description:
    "LK הוקמה על ידי שני שותפים שמטרתם לעזור לעסקים לעשות את הצעד הדיגיטלי הבא. בלי מחירון קבוע – כל פרויקט מתומחר באופן אישי, במחירים תחרותיים ובאיכות מקצועית.",
};

export default function AboutPage() {
  return <AboutContent />;
}
