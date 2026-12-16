import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";
import { getDictionary } from "@/lib/i18n";

const title = "关于长发集团 — CHANFER Group";
const description =
  "以制造为根基的包装解决方案集团。东莞工厂自 2011 年起建设整线，拥有 100+ 项专利；单一合同、单一责任方。一个集团，两个实体。";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://chanfer.com/zh/about/",
    languages: {
      en: "https://chanfer.com/about/",
      zh: "https://chanfer.com/zh/about/",
      "x-default": "https://chanfer.com/about/",
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "CHANFER Group",
    locale: "zh_CN",
    url: "https://chanfer.com/zh/about/",
    images: ["/images/og-share.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-share.webp"],
  },
};

export default function ZhAboutPage() {
  const t = getDictionary("zh");
  return <AboutView t={t.about} ui={t.ui} locale="zh" />;
}
