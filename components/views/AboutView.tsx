/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { GROUP, entities } from "@/lib/data";
import { fill, localHref, withoutArrow, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { t: Dictionary["about"]; ui: Dictionary["ui"]; locale: Locale };

// The 2011 founding date belongs to the Dongguan entity, never to the group.
function aboutSchema(locale: Locale) {
  const base = locale === "zh" ? "https://chanfer.com/zh/about/" : "https://chanfer.com/about/";
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: locale === "zh" ? "关于长发集团" : "About CHANFER Group",
    url: base,
    mainEntity: {
      "@type": "Organization",
      name: GROUP.name,
      url: "https://chanfer.com/",
      logo: "https://chanfer.com/images/factory.webp",
      email: GROUP.email,
      telephone: GROUP.tel,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Guangzhou",
        addressRegion: "Guangdong",
        addressCountry: "CN",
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
    },
  };
}

export default function AboutView({ t, locale }: Props) {
  const vars = { rootsSince: GROUP.rootsSince, patents: GROUP.patents };

  return (
    <>
      <script
        id="about-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema(locale)) }}
      />

      <section className="page-hero page-hero--photo page-hero--factory" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory.webp" alt={t.hero.alt} loading="eager" />
        </div>
        <div className="text-zone page-hero-text">
          <div className="wrap">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1 id="page-h1">{t.hero.h1}</h1>
            <p>{t.hero.lead}</p>
            <p className="cn">{t.hero.cn}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.position.kicker}</span>
            <h2>{t.position.h2}</h2>
            <p>{t.position.p1}</p>
            <p>{fill(t.position.p2, vars)}</p>
            <Link href={localHref(locale, "/credentials/")} className="btn-link">
              {withoutArrow(t.position.link)} <span className="arrow">→</span>
            </Link>
            <p className="cn">{t.position.cn}</p>
          </div>

          <div className="sec-head">
            <span className="kicker">{t.entitiesIntro.kicker}</span>
            <h2>{t.entitiesIntro.h2}</h2>
            <p>{t.entitiesIntro.body}</p>
            <Link href={localHref(locale, "/group/")} className="btn-link">
              {withoutArrow(t.entitiesIntro.link)} <span className="arrow">→</span>
            </Link>
          </div>

          <figure className="wide-figure wide-figure--workshop">
            <img src="/images/workshop.webp" alt={t.entitiesIntro.figure.alt} loading="lazy" />
            <figcaption>
              <span className="wf-num">{t.entitiesIntro.figure.num}</span>
              <span>{t.entitiesIntro.figure.caption}</span>
              <em>{t.entitiesIntro.figure.em}</em>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.commitments.kicker}</span>
            <h2>{t.commitments.h2}</h2>
          </div>
          <div className="steps">
            {t.commitments.steps.map((commitment) => (
              <div key={commitment.num} className="step">
                <div className="num">{commitment.num}</div>
                <h4>{commitment.title}</h4>
                <p>{commitment.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>{t.ctaBand.h2}</h2>
          <p>{t.ctaBand.body}</p>
          <Link href={localHref(locale, "/contact/")} className="btn btn-primary">
            {withoutArrow(t.ctaBand.cta)} <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
