import type { Metadata } from "next";
import HomeView from "@/components/views/HomeView";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
    languages: {
      en: "https://chanfer.com/",
      zh: "https://chanfer.com/zh/",
      "x-default": "https://chanfer.com/",
    },
  },
};

export default function HomePage() {
  const t = getDictionary("en");
  return <HomeView t={t.home} ui={t.ui} locale="en" />;
}
