/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { IndustryIcon } from "@/components/Icons";
import { entities, industries } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "CHANFER Group Companies & Industry Sites" },
  description:
    "One group, two companies, six industry verticals. Dongguan manufactures; Guangzhou handles international sales and project integration.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/group/" },
  openGraph: {
    title: "CHANFER Group Companies",
    description: "One group, two companies, six industry verticals.",
    url: "/group/",
  },
};

const groupSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "CHANFER Group Companies & Industry Sites",
  url: "https://chanfer.com/group/",
  mainEntity: {
    "@type": "Organization",
    name: "CHANFER Group",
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

export default function GroupPage() {
  return (
    <>
      <script
        id="group-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(groupSchema) }}
      />

      <section className="page-hero page-hero--photo page-hero--array" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory-floor-array.webp" alt="CHANFER 车间设备阵列实景" loading="eager" />
        </div>
        <div className="text-zone page-hero-text">
          <div className="wrap">
            <span className="eyebrow">Our Group</span>
            <h1 id="page-h1">One group. Two companies. Six industries.</h1>
            <p>One brand across manufacturing, sales and six industry verticals.</p>
            <p className="cn">一个集团，两个实体，覆盖 6 个行业</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">The Companies</span>
            <h2>Two entities. One accountable group.</h2>
          </div>
          <div className="identity-grid">
            {entities.map((entity, i) => (
              <div key={entity.name} className={`entity${entity.sub ? " sub" : ""}`}>
                <span className="e-num">0{i + 1}</span>
                <span className="tag">{entity.tag}</span>
                <h3>{entity.name}</h3>
                <div className="cn">{entity.nameCn}</div>
                <p>{entity.desc}</p>
                <div className="meta">{entity.dateLabel}</div>
              </div>
            ))}
          </div>
          <p className="planned-note">Two entities, one brand, one point of contact.</p>

          <figure className="group-structure">
            <div className="gs-scroll">
              <img
                src="/images/chanfer-group-structure.svg"
                alt="CHANFER group structure: Dongguan parent company, Guangzhou subsidiary, and the specialist manufacturing network behind them"
                loading="lazy"
              />
            </div>
            <figcaption>
              <span className="gs-num">02</span>
              <span>One group, two entities, one manufacturing network.</span>
              <em>双实体 · 制造协作网络</em>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">Industry Solution Sites</span>
            <h2>Dedicated sites, built for each industry.</h2>
            <p>Each site speaks its industry&apos;s language, all under one group.</p>
          </div>

          <figure className="wide-figure">
            <img
              src="/images/line-straight.webp"
              alt="CHANFER packaging line configured for a specific industry"
              loading="lazy"
            />
            <figcaption>
              <span className="wf-num">03</span>
              <span>One capability map, configured per industry.</span>
              <em>按行业重组工艺路径</em>
            </figcaption>
          </figure>

          <div className="ind-grid">
            {industries.map((industry, i) => {
              const inner = (
                <>
                  <div className="ind-visual">
                    <img className="iv-photo" src={industry.photo} alt="" loading="lazy" />
                    <span className="iv-idx">0{i + 1}</span>
                    <span className="iv-status">{industry.live ? "LIVE" : "PLANNED"}</span>
                    <span className="iv-glyph"><IndustryIcon domain={industry.domain} /></span>
                  </div>
                  <div className="top">
                    <h3>{industry.domain}</h3>
                    <div className="cn">{industry.title} · {industry.cn}</div>
                  </div>
                  <div className="body"><p>{industry.desc}</p></div>
                  <div className="foot">
                    <span>{industry.domain}</span>
                    <span>
                      {industry.live ? "Visit site →" : <span className="badge-soon">Coming soon</span>}
                    </span>
                  </div>
                </>
              );
              return industry.live && industry.url ? (
                <a
                  key={industry.domain}
                  className="ind-card is-live"
                  href={industry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${industry.title}, ${industry.domain} — opens in a new tab`}
                >
                  {inner}
                </a>
              ) : (
                <div key={industry.domain} className="ind-card">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Not sure which solution fits?</h2>
          <p>Describe your product. We&apos;ll point you to the right team.</p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
