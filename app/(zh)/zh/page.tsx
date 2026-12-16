import type { Metadata } from "next";
import HomeView from "@/components/views/HomeView";
import { getDictionary } from "@/lib/i18n";

const title = "行业专属包装解决方案 — CHANFER Group";
const description =
  "按客户行业工艺设计包装整线。制造根基始于 2011 年，拥有 100+ 项专利与 1,000+ 客户。一个集团、一个品牌、一个合同主体、一个责任方。";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://chanfer.com/zh/",
    languages: {
      en: "https://chanfer.com/",
      zh: "https://chanfer.com/zh/",
      "x-default": "https://chanfer.com/",
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "CHANFER Group",
    locale: "zh_CN",
    url: "https://chanfer.com/zh/",
    images: ["/images/og-share.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-share.webp"],
  },
};

export default function ZhHomePage() {
  const t = getDictionary("zh");
  return <HomeView t={t.home} ui={t.ui} locale="zh" />;
}
