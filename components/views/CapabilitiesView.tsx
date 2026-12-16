/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import ProcessIcon from "@/components/Icons";
import { capabilityDetails } from "@/lib/data";
import { zhData } from "@/lib/data.zh";
import { localHref, withoutArrow, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { t: Dictionary["capabilities"]; ui: Dictionary["ui"]; locale: Locale };

function capabilitySchema(locale: Locale) {
  const zh = locale === "zh";
  const mirror = zhData.capabilityDetails as Record<string, { name: string; cn: string }>;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: zh ? "包装整线工程能力" : "Packaging Line Engineering",
    url: zh ? "https://chanfer.com/zh/capabilities/" : "https://chanfer.com/capabilities/",
    description: "Five packaging processes specified and qualified to one group standard.",
    hasPart: capabilityDetails.map((capability) => ({
      "@type": "Thing",
      name: zh ? mirror[capability.name].name : capability.name,
      alternateName: capability.cn,
    })),
  };
}

export default function CapabilitiesView({ t, locale }: Props) {
  const zh = locale === "zh";
  const mirror = zhData.capabilityDetails as Record<
    string,
    { name: string; cn: string; items: readonly string[]; note: string }
  >;

  return (
    <>
      <script
        id="capability-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(capabilitySchema(locale)) }}
      />

      <section className="page-hero page-hero--photo page-hero--detail" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory-floor-detail.webp" alt={t.hero.alt} loading="eager" />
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
          <figure className="wide-figure">
            <img src="/images/factory-floor-wide.webp" alt={t.wideFigure.alt} loading="lazy" />
            <figcaption>
              <span className="wf-num">{t.wideFigure.num}</span>
              <span>{t.wideFigure.caption}</span>
              <em>{t.wideFigure.em}</em>
            </figcaption>
          </figure>

          <div className="cap-detail-grid">
            {capabilityDetails.map((capability) => {
              const m = zh ? mirror[capability.name] : undefined;
              const items = m ? m.items : capability.items;
              return (
                <div key={capability.name} className="cap-detail">
                  <div className="icn"><ProcessIcon glyph={capability.icon} /></div>
                  <h4>
                    {m?.name ?? capability.name}
                    {(m?.cn ?? capability.cn) !== (m?.name ?? capability.name) && (
                      <> <span className="cn-hint">{m?.cn ?? capability.cn}</span></>
                    )}
                  </h4>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="note">{m?.note ?? capability.note}</div>
                </div>
              );
            })}
            <div className="cap-detail is-cta">
              <div className="icn"><ProcessIcon glyph="＋" /></div>
              <h4>{t.ctaCard.h4}</h4>
              <p>{t.ctaCard.body}</p>
              <Link href={localHref(locale, "/contact/")} className="btn btn-primary">
                {withoutArrow(t.ctaCard.cta)} <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.qualification.kicker}</span>
            <h2>{t.qualification.h2}</h2>
            <p>{t.qualification.body}</p>
          </div>
          <div className="steps">
            {t.qualification.steps.map((step) => (
              <div key={step.num} className="step">
                <div className="num">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
          <Link href={localHref(locale, "/credentials/")} className="btn-link">
            {withoutArrow(t.qualification.link)} <span className="arrow">→</span>
          </Link>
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
