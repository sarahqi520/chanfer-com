import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "@/app/globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GROUP, entities } from "@/lib/data";
import { verifyZhData } from "@/lib/data.zh";
import { getDictionary } from "@/lib/i18n";

// Build-time mirror integrity check (i18n-spec.md §6.3 #10).
verifyZhData();

// Same self-hosted Inter as the English layout: numeric/brand glyphs stay identical.
// No extra Google/CJK font is downloaded.
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chanfer.com"),
  title: {
    default: "行业专属包装解决方案 — CHANFER Group",
    template: "%s — CHANFER Group",
  },
  description:
    "按客户行业工艺设计包装整线。制造根基始于 2011 年，拥有 100+ 项专利与 1,000+ 客户。一个集团、一个品牌、一个合同主体、一个责任方。",
  keywords: ["行业专属包装方案", "包装整线", "交钥匙工程", "长发集团"],
  openGraph: {
    title: "行业专属包装解决方案 — CHANFER Group",
    description:
      "按客户行业工艺设计包装整线。制造根基始于 2011 年，拥有 100+ 项专利与 1,000+ 客户。",
    type: "website",
    siteName: "CHANFER Group",
    locale: "zh_CN",
    url: "/zh/",
    images: [
      {
        url: "/images/og-share.webp",
        width: 1200,
        height: 630,
        alt: "长发集团 — 制造车间与行业专属包装解决方案",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "行业专属包装解决方案 — CHANFER Group",
    description: "我们不只卖设备，我们懂你的行业",
    images: ["/images/og-share.webp"],
  },
  alternates: {
    canonical: "/zh/",
    languages: {
      en: "https://chanfer.com/",
      zh: "https://chanfer.com/zh/",
      "x-default": "https://chanfer.com/",
    },
  },
};

// Group-level Organization deliberately has NO foundingDate — identical to the
// English layout. Only the two legal entities carry a foundingDate.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: GROUP.name,
  alternateName: ["CHANFER", "长发"],
  url: "https://chanfer.com/",
  description: "A manufacturing-backed group delivering industry-specific turnkey packaging lines.",
  logo: {
    "@type": "ImageObject",
    url: "https://chanfer.com/images/factory.webp",
    caption: "CHANFER signage at the Dongguan manufacturing base",
  },
  image: "https://chanfer.com/images/factory-floor-hero.webp",
  email: GROUP.email,
  telephone: GROUP.tel,
  numberOfPatents: GROUP.patents,
  industry: "Packaging Machinery & Solutions",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guangzhou",
    addressRegion: "Guangdong",
    addressCountry: "CN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: GROUP.tel,
    email: GROUP.email,
    contactType: "sales",
    availableLanguage: ["English", "Chinese", "Japanese", "German", "French", "Spanish", "Italian", "Russian", "Korean"],
  },
  subOrganization: entities.map((entity) => ({
    "@type": "Organization",
    name: entity.name,
    foundingDate: entity.foundingDate,
    address: {
      "@type": "PostalAddress",
      addressLocality: entity.name.split(" ")[0],
      addressRegion: "Guangdong",
      addressCountry: "CN",
    },
  })),
};

export default function ZhRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA4_ID;
  const t = getDictionary("zh");
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main">{t.ui.skipLink}</a>
        <script
          id="org-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        <TopBar locale="zh" ui={t.ui} />
        <Header locale="zh" ui={t.ui} />
        <main id="main">{children}</main>
        <Footer locale="zh" ui={t.ui} />
      </body>
    </html>
  );
}
