import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: "Contact CHANFER Group — Talk to an Engineer" },
  description:
    "Tell us your product, target output and market. Get an industry-specific solution. Tel/WeChat +86 130 6098 5132, WhatsApp +86 187 1891 6678.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/contact/",
    languages: {
      en: "https://chanfer.com/contact/",
      zh: "https://chanfer.com/zh/contact/",
      "x-default": "https://chanfer.com/contact/",
    },
  },
  openGraph: {
    title: "Talk to an Engineer — CHANFER Group",
    description: "Tell us your product, target output and market. We'll come back with an industry-specific solution.",
    url: "/contact/",
  },
};

export default function ContactPage() {
  const t = getDictionary("en");
  return <ContactView t={t.contact} ui={t.ui} locale="en" />;
}
