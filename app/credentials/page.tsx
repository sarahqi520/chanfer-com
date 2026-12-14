/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import CertLightbox from "@/components/CertLightbox";
import { certifications, GROUP } from "@/lib/data";

export const metadata: Metadata = {
  // absolute: layout's "%s — CHANFER Group" template must not double-append.
  title: { absolute: "Credentials & Compliance — CHANFER Group" },
  description:
    "ISO 9001:2015, CE conformity, High-Tech Enterprise status and 100+ patents, held by our Dongguan manufacturing company since 2011.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://chanfer.com/credentials/" },
  openGraph: {
    title: "Credentials & Compliance",
    description:
      "ISO 9001:2015, CE conformity, High-Tech Enterprise status and 100+ patents, held by our Dongguan manufacturing company since 2011.",
    type: "website",
    siteName: "CHANFER Group",
    locale: "en_US",
    url: "/credentials/",
    images: ["/images/og-share.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Credentials & Compliance",
    description: "Certifications and patents held by our Dongguan manufacturing company.",
  },
};

// CollectionPage — group-level Organization (with NO foundingDate) is injected
// once by layout.tsx. Never add a foundingDate here.
const credentialsSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Credentials & Compliance",
  url: "https://chanfer.com/credentials/",
  description:
    "ISO 9001:2015, CE conformity, High-Tech Enterprise status and 100+ patents, held by our Dongguan manufacturing company.",
};

const feature = certifications[0];
const rowCerts = certifications.slice(1);

export default function CredentialsPage() {
  return (
    <>
      <script
        id="credentials-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(credentialsSchema) }}
      />

      {/* ① PAGE HERO — v2 方案 B: 裸图横幅 + 实底文字区 */}
      <section className="page-hero page-hero--photo page-hero--credentials" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory-floor-array.webp" alt="CHANFER 车间设备阵列实景" loading="eager" />
        </div>
        <div className="text-zone page-hero-text">
          <div className="wrap">
            <span className="eyebrow">Credentials</span>
            <h1 id="page-h1">The credentials behind the line.</h1>
            <p>These credentials belong to our Dongguan manufacturing company — the team that builds your line.</p>
            <p className="cn">资质与工程团队 · 东莞制造根基 2011</p>
          </div>
        </div>
      </section>

      {/* ② CERTIFICATIONS — framed evidence wall on --bg (paper-white must float) */}
      <section aria-labelledby="cert-title">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">Certifications &amp; Compliance</span>
            <h2 id="cert-title">Four reasons to check the paperwork.</h2>
            <p className="cn">资质权利人：东莞市长发智能包装科技有限公司 · 母公司/工厂</p>
          </div>

          <div className="cert-wall">
            {/* Row A — landscape feature + one statement (no fact list) */}
            <figure className="cert-card cert-card--feature">
              <button
                type="button"
                className="cert-card__frame"
                data-cert-lightbox
                data-cert-src={feature.image}
                data-cert-alt={feature.alt}
                data-cert-title={feature.name}
                data-cert-caption={feature.caption}
                aria-label={`View certificate: ${feature.alt}`}
              >
                <img src={feature.image} alt={feature.alt} loading="eager" width="1920" height="1484" />
              </button>
              <figcaption className="cert-card__cap">
                <span className="cert-idx">01</span>
                <span className="cert-name">{feature.caption}</span>
              </figcaption>
            </figure>

            <div className="cert-statement">
              <span className="cert-statement__num">04</span>
              <p className="lead">Every credential below is held by our parent manufacturing company in Dongguan.</p>
            </div>

            {/* Row B — portrait certificates, equal width, one caption line each */}
            <div className="cert-row" style={{ "--cert-cols": rowCerts.length } as CSSProperties}>
              {rowCerts.map((cert, i) => (
                <figure key={cert.id} className="cert-card">
                  <button
                    type="button"
                    className="cert-card__frame"
                    data-cert-lightbox
                    data-cert-src={cert.image}
                    data-cert-alt={cert.alt}
                    data-cert-title={cert.name}
                    data-cert-caption={cert.caption}
                    aria-label={`View certificate: ${cert.alt}`}
                  >
                    <img src={cert.image} alt={cert.alt} loading="lazy" width="1144" height="1600" />
                  </button>
                  <figcaption className="cert-card__cap">
                    <span className="cert-idx">0{i + 2}</span>
                    <span className="cert-name">{cert.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <CertLightbox />
        </div>
      </section>

      {/* ③④ ENGINEERING TEAM + EQUIPMENT — share ONE light section (two sec-heads) */}
      <section>
        <div className="wrap">
          {/* ③ Engineering Team — wide workshop figure */}
          <div className="sec-head">
            <span className="kicker">Engineering Team</span>
            <h2>The people who build your line.</h2>
            <p>
              Our engineers work in our own factory in Dongguan. Manufacturing roots there since {GROUP.rootsSince} — 15 years
              of building packaging lines. They specify, assemble and test before anything ships. From process design to FAT,
              one engineering team stays with your project.
            </p>
            <p className="cn">从设计到出厂测试，东莞工程团队负责</p>
          </div>

          <figure className="wide-figure">
            <img
              src="/images/credential-workshop.webp"
              alt="CHANFER engineers assembling and testing packaging lines in the Dongguan factory"
              loading="lazy"
            />
            <figcaption>
              <span className="wf-num">03</span>
              <span>Engineers assembling and testing a packaging line in Dongguan.</span>
              <em>东莞工程团队装配与测试</em>
            </figcaption>
          </figure>

          {/* ④ Equipment in the Field — split, image left / text right */}
          <div className="sec-head">
            <span className="kicker">In the Field</span>
            <h2>Built to run, not just to ship.</h2>
            <p>
              Our lines work through long production shifts. They are specified for your output target and installed on your
              floor. Support stays with you after commissioning.
            </p>
            <p className="cn">设备在客户产线持续运行 · 不点名客户</p>
          </div>

          <div className="split">
            <figure className="split-photo">
              <img
                src="/images/factory-floor-detail.webp"
                alt="CHANFER packing machine running on a production floor"
                loading="lazy"
              />
            </figure>
            <div>
              <h3>A line that stays with you.</h3>
              <p className="lead">
                Specified for your output, installed on your floor, supported after commissioning.
              </p>
              <Link href="/about/" className="btn-link">
                How our engineering team works <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ⑤ CTA — reuse v1.4 cta-band--trust, no image */}
      <section className="cta-band cta-band--trust">
        <div className="wrap">
          <h2>Talk to the team that builds it.</h2>
          <p>Tell us your product and target output. We&apos;ll come back with an industry-specific solution.</p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer <span className="arrow">→</span>
          </Link>
          <p className="cn">把产品和产能目标告诉我们，工程师回复方案</p>
        </div>
      </section>
    </>
  );
}
