import type { Metadata } from "next";
import CapabilitiesView from "@/components/views/CapabilitiesView";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: "Packaging Line Engineering — CHANFER Group" },
  description:
    "Packaging line engineering by process, not brand: filling to inspection, specified to one standard and qualified for your industry.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/capabilities/",
    languages: {
      en: "https://chanfer.com/capabilities/",
      zh: "https://chanfer.com/zh/capabilities/",
      "x-default": "https://chanfer.com/capabilities/",
    },
  },
  openGraph: {
    title: "Packaging Line Engineering — CHANFER",
    description: "One capability map. Every process. Specified to one standard.",
    url: "/capabilities/",
  },
};

export default function CapabilitiesPage() {
  const t = getDictionary("en");
  return <CapabilitiesView t={t.capabilities} ui={t.ui} locale="en" />;
}
