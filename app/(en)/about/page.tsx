import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: "About CHANFER Group — Manufacturing-Backed Since 2011" },
  description:
    "A manufacturing-backed packaging group. Our Dongguan factory has built lines since 2011. 100+ patents, one contract, one accountable partner.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/about/",
    languages: {
      en: "https://chanfer.com/about/",
      zh: "https://chanfer.com/zh/about/",
      "x-default": "https://chanfer.com/about/",
    },
  },
  openGraph: {
    title: "About CHANFER Group",
    description: "Manufacturing-backed since 2011. 100+ patents. One contract, one accountable partner.",
    url: "/about/",
  },
};

export default function AboutPage() {
  const t = getDictionary("en");
  return <AboutView t={t.about} ui={t.ui} locale="en" />;
}
