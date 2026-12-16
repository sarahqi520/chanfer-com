import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";
import { getDictionary } from "@/lib/i18n";

const title = "联系我们 — CHANFER Group";
const description =
  "告诉我们产品、目标产能与目标市场，我们会给出行业专属方案。电话与微信 +86 130 6098 5132，邮箱 sarah@gzchanfer.com。";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://chanfer.com/zh/contact/",
    languages: {
      en: "https://chanfer.com/contact/",
      zh: "https://chanfer.com/zh/contact/",
      "x-default": "https://chanfer.com/contact/",
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "CHANFER Group",
    locale: "zh_CN",
    url: "https://chanfer.com/zh/contact/",
    images: ["/images/og-share.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-share.webp"],
  },
};

export default function ZhContactPage() {
  const t = getDictionary("zh");
  return <ContactView t={t.contact} ui={t.ui} locale="zh" />;
}
