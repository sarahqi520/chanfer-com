import type { Metadata } from "next";
import GroupView from "@/components/views/GroupView";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: "CHANFER Group Companies & Industry Sites" },
  description:
    "One group, two companies, six industry verticals. Dongguan manufactures; Guangzhou handles international sales and project integration.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/group/",
    languages: {
      en: "https://chanfer.com/group/",
      zh: "https://chanfer.com/zh/group/",
      "x-default": "https://chanfer.com/group/",
    },
  },
  openGraph: {
    title: "CHANFER Group Companies",
    description: "One group, two companies, six industry verticals.",
    url: "/group/",
  },
};

export default function GroupPage() {
  const t = getDictionary("en");
  return <GroupView t={t.group} ui={t.ui} locale="en" />;
}
