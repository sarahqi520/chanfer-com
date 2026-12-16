import type { Metadata } from "next";
import CredentialsView from "@/components/views/CredentialsView";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  // absolute: layout's "%s — CHANFER Group" template must not double-append.
  title: { absolute: "Credentials & Compliance — CHANFER Group" },
  description:
    "ISO 9001:2015, CE conformity, High-Tech Enterprise status and 100+ patents, held by our Dongguan manufacturing company since 2011.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://chanfer.com/credentials/",
    languages: {
      en: "https://chanfer.com/credentials/",
      zh: "https://chanfer.com/zh/credentials/",
      "x-default": "https://chanfer.com/credentials/",
    },
  },
  openGraph: {
    title: "Credentials & Compliance",
    description:
      "ISO 9001:2015, CE conformity, High-Tech Enterprise status and 100+ patents, held by our Dongguan manufacturing company since 2011.",
    type: "website",
    siteName: "CHANFER Group",
    locale: "en_US",
    url: "/credentials/",
    images: ["/images/og-share.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Credentials & Compliance",
    description: "Certifications and patents held by our Dongguan manufacturing company.",
  },
};

export default function CredentialsPage() {
  const t = getDictionary("en");
  return <CredentialsView t={t.credentials} ui={t.ui} locale="en" />;
}
