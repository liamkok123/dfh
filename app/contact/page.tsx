import type { Metadata } from "next";
import ContactContent from "@/components/sections/contact-content";

export const metadata: Metadata = {
  title: "צור קשר",
  description: "צרו קשר עם LK בטלפון או באימייל – נשמח לדבר על הפרויקט שלכם.",
};

export default function ContactPage() {
  return <ContactContent />;
}
