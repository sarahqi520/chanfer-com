import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "@/app/globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GROUP, entities } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";

// Self-hosted at build time: removes the render-blocking Google Fonts @import.
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chanfer.com"),
  title: {
    default: "CHANFER Group — Industry-Specific Packaging Solutions",
    template: "%s — CHANFER Group",
  },
  description:
    "Packaging lines built around how your industry produces. Manufacturing roots since 2011, 100+ patents, 1,000+ clients. One group, one accountable partner.",
  keywords: [
    "industry-specific packaging solutions",
    "turnkey packaging line supplier",
    "packaging solutions for European brands",
    "packaging line built around your process",
  ],
  openGraph: {
    title: "CHANFER Group — Industry-Specific Packaging Solutions",
    description:
      "Packaging lines built around how your industry produces. One group, one accountable partner.",
    type: "website",
    siteName: "CHANFER Group",
    locale: "en_US",
    url: "/",
    // 1200×630 分享图，metadataBase 自动补全为绝对 URL；各子页浅合并继承此默认值
    images: [
      {
        url: "/images/og-share.webp",
        width: 1200,
        height: 630,
        alt: "CHANFER Group — manufacturing floor and industry-specific packaging solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CHANFER Group — Industry-Specific Packaging Solutions",
    description: GROUP.claim,
    images: ["/images/og-share.webp"],
  },
  alternates: {
    canonical: "/",
    languages: {
      en: "https://chanfer.com/",
      zh: "https://chanfer.com/zh/",
      "x-default": "https://chanfer.com/",
    },
  },
};

// Group-level Organization deliberately has NO foundingDate.
// The 2011 date belongs to the Dongguan parent entity only.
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA4_ID;
  const t = getDictionary("en");
  return (
    <html lang="en" className={inter.variable}>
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
        <TopBar locale="en" ui={t.ui} />
        <Header locale="en" ui={t.ui} />
        <main id="main">{children}</main>
        <Footer locale="en" ui={t.ui} />
      </body>
    </html>
  );
}
