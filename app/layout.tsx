import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://chanfer.com"),
  title: {
    default: "CHANFER Group — Packaging Solutions, Engineered Around Your Industry",
    template: "%s — CHANFER Group",
  },
  description:
    "CHANFER Group is a manufacturing-backed packaging solutions group. With roots in Dongguan since 2011, 100+ patents and 1,000+ clients worldwide, we deliver industry-specific turnkey packaging lines.",
  keywords: ["packaging solutions group", "packaging machinery manufacturer", "turnkey packaging line", "industry-specific packaging", "CHANFER"],
  robots: { index: true, follow: true },
  openGraph: {
    title: "CHANFER Group — We don't just sell machines. We understand your industry.",
    description: "A manufacturing-backed packaging solutions group with roots since 2011, 100+ patents and 1,000+ clients worldwide.",
    type: "website",
    siteName: "CHANFER Group",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CHANFER Group — Packaging Solutions, Engineered Around Your Industry",
    description: "We don't just sell machines. We understand your industry.",
  },
  alternates: { canonical: "/" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CHANFER Group",
  alternateName: ["CHANFER", "长发"],
  url: "https://chanfer.com/",
  description: "A manufacturing-backed packaging solutions group delivering industry-specific turnkey packaging lines.",
  foundingDate: "2011-01-21",
  numberOfPatents: "100+",
  industry: "Packaging Machinery & Solutions",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+86-130-6098-5132",
    email: "sarah@gzchanfer.com",
    contactType: "sales",
    availableLanguage: ["English", "Chinese", "Japanese", "German", "French", "Spanish", "Italian", "Russian", "Korean"],
  },
  subOrganization: [
    {
      "@type": "Organization",
      name: "Dongguan Chanfer Intelligent Packing Technology Co., Ltd",
      foundingDate: "2011-01-21",
    },
    {
      "@type": "Organization",
      name: "Guangzhou Chanfer Intelligent Equipment Co., Ltd",
      foundingDate: "2025-04-30",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA4_ID;
  return (
    <html lang="en">
      <body>
        <Script id="org-schema" type="application/ld+json" strategy="beforeInteractive">
          {JSON.stringify(organizationSchema)}
        </Script>
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
