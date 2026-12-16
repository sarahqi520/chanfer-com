// Global 404. With two root layouts (route groups) Next.js needs the global
// not-found at the app root; this reproduces the English shell of the pre-i18n
// 404.html so the shipped fallback keeps its navigation, styles and schema.
import Link from "next/link";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { GROUP, entities } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";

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

export default function NotFound() {
  const t = getDictionary("en");
  return (
    <>
      <a className="skip-link" href="#main">{t.ui.skipLink}</a>
      <script
        id="org-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <TopBar locale="en" ui={t.ui} />
      <Header locale="en" ui={t.ui} />
      <main id="main">
        <section className="page-hero not-found page-hero--photo page-hero--array">
          <div className="wrap">
            <span className="eyebrow">{t.ui.notFound.eyebrow}</span>
            <h1>{t.ui.notFound.h1}</h1>
            <p>{t.ui.notFound.body}</p>
            <div className="hero-actions mt-block">
              <Link href="/" className="btn btn-primary">
                {t.ui.buttons.backHome.replace(/ →$/, "")} <span className="arrow">→</span>
              </Link>
              <Link href="/contact/" className="btn btn-ghost">
                {t.ui.buttons.contactUs.replace(/ →$/, "")} <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer locale="en" ui={t.ui} />
    </>
  );
}
