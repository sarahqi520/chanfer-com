/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { IndustryIcon } from "@/components/Icons";
import { entities, industries } from "@/lib/data";
import { zhData } from "@/lib/data.zh";
import { fill, localHref, withoutArrow, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { t: Dictionary["group"]; ui: Dictionary["ui"]; locale: Locale };

function groupSchema(locale: Locale) {
  const zh = locale === "zh";
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: zh ? "长发集团与业务" : "CHANFER Group Companies & Industry Sites",
    url: zh ? "https://chanfer.com/zh/group/" : "https://chanfer.com/group/",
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
}

export default function GroupView({ t, ui, locale }: Props) {
  const zh = locale === "zh";
  const entityMirror = zhData.entities as Record<
    string,
    { nameCn: string; cn: string; desc: string; meta: string; dateLabel: string }
  >;
  const industryMirror = zhData.industries as Record<string, { title: string; cn: string; desc: string }>;

  return (
    <>
      <script
        id="group-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(groupSchema(locale)) }}
      />

      <section className="page-hero page-hero--photo page-hero--array" aria-labelledby="page-h1">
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

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.companies.kicker}</span>
            <h2>{t.companies.h2}</h2>
          </div>
          <div className="identity-grid">
            {entities.map((entity, i) => {
              const m = zh ? entityMirror[entity.name] : undefined;
              return (
                <div key={entity.name} className={`entity${entity.sub ? " sub" : ""}`}>
                  <span className="e-num">0{i + 1}</span>
                  <span className="tag">{m?.cn ?? entity.tag}</span>
                  <h3>{entity.name}</h3>
                  <div className="cn">{m?.nameCn ?? entity.nameCn}</div>
                  <p>{m?.desc ?? entity.desc}</p>
                  <div className="meta">
                    {m
                      ? fill(m.dateLabel, { foundingDate: entity.foundingDate })
                      : entity.dateLabel}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="planned-note">{t.companies.note}</p>

          <figure className="group-structure">
            <div className="gs-scroll">
              <img
                src="/images/chanfer-group-structure.svg"
                alt={t.companies.structure.alt}
                loading="lazy"
              />
            </div>
            <figcaption>
              <span className="gs-num">{t.companies.structure.num}</span>
              <span>{t.companies.structure.caption}</span>
              <em>{t.companies.structure.em}</em>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.industrySites.kicker}</span>
            <h2>{t.industrySites.h2}</h2>
            <p>{t.industrySites.body}</p>
          </div>

          <figure className="wide-figure">
            <img src="/images/line-straight.webp" alt={t.industrySites.wideFigure.alt} loading="lazy" />
            <figcaption>
              <span className="wf-num">{t.industrySites.wideFigure.num}</span>
              <span>{t.industrySites.wideFigure.caption}</span>
              <em>{t.industrySites.wideFigure.em}</em>
            </figcaption>
          </figure>

          <div className="ind-grid">
            {industries.map((industry, i) => {
              const m = zh ? industryMirror[industry.domain] : undefined;
              const name = m?.title ?? industry.title;
              const cn = m?.cn ?? industry.cn;
              const desc = m?.desc ?? industry.desc;
              const inner = (
                <>
                  <div className="ind-visual">
                    <img
                      className="iv-photo"
                      src={industry.photo}
                      alt={t.industrySites.industryAlts[industry.domain] || ""}
                      loading="lazy"
                    />
                    <span className="iv-idx">0{i + 1}</span>
                    <span className="iv-status">
                      {industry.live ? t.industrySites.statusLive : t.industrySites.statusPlannedTag}
                    </span>
                    <span className="iv-glyph"><IndustryIcon domain={industry.domain} /></span>
                  </div>
                  <div className="top">
                    <h3>{industry.domain}</h3>
                    <div className="cn">{zh ? cn : `${name} · ${cn}`}</div>
                  </div>
                  <div className="body"><p>{desc}</p></div>
                  <div className="foot">
                    <span>{industry.domain}</span>
                    <span>
                      {industry.live ? t.industrySites.visit : <span className="badge-soon">{t.industrySites.statusPlanned}</span>}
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
                  aria-label={fill(ui.nav.industryNewTab, { name, domain: industry.domain })}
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
