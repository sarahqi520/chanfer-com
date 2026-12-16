import type { Metadata } from "next";
import CredentialsView from "@/components/views/CredentialsView";
import { getDictionary } from "@/lib/i18n";

const title = "资质与合规 — CHANFER Group";
const description =
  "高新技术企业、ISO 9001:2015、CE 符合性与 100+ 项专利，均由东莞制造主体持有。制造根基始于 2011 年，资质可逐项核验。";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://chanfer.com/zh/credentials/",
    languages: {
      en: "https://chanfer.com/credentials/",
      zh: "https://chanfer.com/zh/credentials/",
      "x-default": "https://chanfer.com/credentials/",
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "CHANFER Group",
    locale: "zh_CN",
    url: "https://chanfer.com/zh/credentials/",
    images: ["/images/og-share.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-share.webp"],
  },
};

export default function ZhCredentialsPage() {
  const t = getDictionary("zh");
  return <CredentialsView t={t.credentials} ui={t.ui} locale="zh" />;
}
