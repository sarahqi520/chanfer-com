import type { Metadata } from "next";
import GroupView from "@/components/views/GroupView";
import { getDictionary } from "@/lib/i18n";

const title = "集团与业务 — CHANFER Group";
const description =
  "一个集团、两家公司、覆盖 6 个行业。东莞为母公司及制造研发基地，广州为子公司，负责国际销售与项目集成。一个品牌、一个责任方。";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://chanfer.com/zh/group/",
    languages: {
      en: "https://chanfer.com/group/",
      zh: "https://chanfer.com/zh/group/",
      "x-default": "https://chanfer.com/group/",
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "CHANFER Group",
    locale: "zh_CN",
    url: "https://chanfer.com/zh/group/",
    images: ["/images/og-share.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-share.webp"],
  },
};

export default function ZhGroupPage() {
  const t = getDictionary("zh");
  return <GroupView t={t.group} ui={t.ui} locale="zh" />;
}
