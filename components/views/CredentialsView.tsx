/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Link from "next/link";
import CertLightbox from "@/components/CertLightbox";
import { GROUP, certifications } from "@/lib/data";
import { zhData } from "@/lib/data.zh";
import { fill, localHref, withoutArrow, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { t: Dictionary["credentials"]; ui: Dictionary["ui"]; locale: Locale };

function credentialsSchema(locale: Locale) {
  const zh = locale === "zh";
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: zh ? "资质与合规" : "Credentials & Compliance",
    url: zh ? "https://chanfer.com/zh/credentials/" : "https://chanfer.com/credentials/",
    description:
      "ISO 9001:2015, CE conformity, High-Tech Enterprise status and 100+ patents, held by our Dongguan manufacturing company.",
  };
}

export default function CredentialsView({ t, ui, locale }: Props) {
  const zh = locale === "zh";
  const mirror = zhData.certifications as Record<
    string,
    { name: string; cn: string; caption: string; alt: string }
  >;
  const vars = { rootsSince: GROUP.rootsSince };
  const feature = certifications[0];
  const rowCerts = certifications.slice(1);
  const cert = (id: string) => (zh ? mirror[id] : undefined);
  const certTitle = (id: string, fallback: string) => cert(id)?.name ?? fallback;
  const certCaption = (id: string, fallback: string) => cert(id)?.caption ?? fallback;
  const certAlt = (id: string, fallback: string) => cert(id)?.alt ?? fallback;

  return (
    <>
      <script
        id="credentials-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(credentialsSchema(locale)) }}
      />

      {/* ① PAGE HERO — v2 方案 B: 裸图横幅 + 实底文字区 */}
      <section className="page-hero page-hero--photo page-hero--credentials" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory-floor-array.webp" alt={t.hero.alt} loading="eager" />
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

      {/* ② CERTIFICATIONS — framed evidence wall on --bg (paper-white must float) */}
      <section aria-labelledby="cert-title">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.certWall.kicker}</span>
            <h2 id="cert-title">{t.certWall.h2}</h2>
            <p className="cn">{t.certWall.holder}</p>
          </div>

          <div className="cert-wall">
            {/* Row A — landscape feature + one statement (no fact list) */}
            <figure className="cert-card cert-card--feature">
              <button
                type="button"
                className="cert-card__frame"
                data-cert-lightbox
                data-cert-src={feature.image}
                data-cert-alt={certAlt(feature.id, feature.alt)}
                data-cert-title={certTitle(feature.id, feature.name)}
                data-cert-caption={certCaption(feature.id, feature.caption)}
                aria-label={fill(ui.lightbox.viewCertificate, { alt: certAlt(feature.id, feature.alt) })}
              >
                <img
                  src={feature.image}
                  alt={certAlt(feature.id, feature.alt)}
                  loading="eager"
                  width="1920"
                  height="1484"
                />
              </button>
              <figcaption className="cert-card__cap">
                <span className="cert-idx">01</span>
                <span className="cert-name">{certCaption(feature.id, feature.caption)}</span>
              </figcaption>
            </figure>

            <div className="cert-statement">
              <span className="cert-statement__num">{t.certWall.num}</span>
              <p className="lead">{t.statement}</p>
            </div>

            {/* Row B — portrait certificates, equal width, one caption line each */}
            <div className="cert-row" style={{ "--cert-cols": rowCerts.length } as CSSProperties}>
              {rowCerts.map((rowCert, i) => (
                <figure key={rowCert.id} className="cert-card">
                  <button
                    type="button"
                    className="cert-card__frame"
                    data-cert-lightbox
                    data-cert-src={rowCert.image}
                    data-cert-alt={certAlt(rowCert.id, rowCert.alt)}
                    data-cert-title={certTitle(rowCert.id, rowCert.name)}
                    data-cert-caption={certCaption(rowCert.id, rowCert.caption)}
                    aria-label={fill(ui.lightbox.viewCertificate, { alt: certAlt(rowCert.id, rowCert.alt) })}
                  >
                    <img
                      src={rowCert.image}
                      alt={certAlt(rowCert.id, rowCert.alt)}
                      loading="lazy"
                      width="1144"
                      height="1600"
                    />
                  </button>
                  <figcaption className="cert-card__cap">
                    <span className="cert-idx">0{i + 2}</span>
                    <span className="cert-name">{certCaption(rowCert.id, rowCert.caption)}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <CertLightbox locale={locale} ui={ui.lightbox} />
        </div>
      </section>

      {/* ③④ ENGINEERING TEAM + EQUIPMENT — share ONE light section (two sec-heads) */}
      <section>
        <div className="wrap">
          {/* ③ Engineering Team — wide workshop figure */}
          <div className="sec-head">
            <span className="kicker">{t.engineeringTeam.kicker}</span>
            <h2>{t.engineeringTeam.h2}</h2>
            <p>{fill(t.engineeringTeam.body, vars)}</p>
            <p className="cn">{t.engineeringTeam.cn}</p>
          </div>

          <figure className="wide-figure">
            <img src="/images/credential-workshop.webp" alt={t.engineeringTeam.figure.alt} loading="lazy" />
            <figcaption>
              <span className="wf-num">{t.engineeringTeam.figure.num}</span>
              <span>{t.engineeringTeam.figure.caption}</span>
              <em>{t.engineeringTeam.figure.em}</em>
            </figcaption>
          </figure>

          {/* ④ Equipment in the Field — split, image left / text right */}
          <div className="sec-head">
            <span className="kicker">{t.inTheField.kicker}</span>
            <h2>{t.inTheField.h2}</h2>
            <p>{t.inTheField.body}</p>
            <p className="cn">{t.inTheField.cn}</p>
          </div>

          <div className="split">
            <figure className="split-photo">
              <img src="/images/factory-floor-detail.webp" alt={t.inTheField.alt} loading="lazy" />
            </figure>
            <div>
              <h3>{t.inTheField.h3}</h3>
              <p className="lead">{t.inTheField.lead}</p>
              <Link href={localHref(locale, "/about/")} className="btn-link">
                {withoutArrow(t.inTheField.link)} <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ⑤ CTA — reuse v1.4 cta-band--trust, no image */}
      <section className="cta-band cta-band--trust">
        <div className="wrap">
          <h2>{t.ctaBand.h2}</h2>
          <p>{t.ctaBand.body}</p>
          <Link href={localHref(locale, "/contact/")} className="btn btn-primary">
            {withoutArrow(t.ctaBand.cta)} <span className="arrow">→</span>
          </Link>
          <p className="cn">{t.ctaBand.cn}</p>
        </div>
      </section>
    </>
  );
}
