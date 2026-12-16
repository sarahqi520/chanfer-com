import type { Metadata } from "next";
import CapabilitiesView from "@/components/views/CapabilitiesView";
import { getDictionary } from "@/lib/i18n";

const title = "包装整线工程能力 — CHANFER Group";
const description =
  "按工艺而非品牌组织设备。灌装、锁盖、贴标、后段包装、检测五大工艺统一选型标准，按客户行业资质验证并交付整线，由一家集团对整线负责。";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://chanfer.com/zh/capabilities/",
    languages: {
      en: "https://chanfer.com/capabilities/",
      zh: "https://chanfer.com/zh/capabilities/",
      "x-default": "https://chanfer.com/capabilities/",
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "CHANFER Group",
    locale: "zh_CN",
    url: "https://chanfer.com/zh/capabilities/",
    images: ["/images/og-share.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-share.webp"],
  },
};

export default function ZhCapabilitiesPage() {
  const t = getDictionary("zh");
  return <CapabilitiesView t={t.capabilities} ui={t.ui} locale="zh" />;
}
