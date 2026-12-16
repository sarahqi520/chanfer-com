/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { IndustryIcon } from "@/components/Icons";
import { GROUP, capabilities, howWeWork, industries, trustBadges } from "@/lib/data";
import { zhData } from "@/lib/data.zh";
import { fill, localHref, withoutArrow, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { t: Dictionary["home"]; ui: Dictionary["ui"]; locale: Locale };

export default function HomeView({ t, ui, locale }: Props) {
  const zh = locale === "zh";
  const vars = {
    rootsSince: GROUP.rootsSince,
    patents: GROUP.patents,
    clients: GROUP.clients,
    verticals: industries.length,
  };
  const liveIndustries = industries.filter((ind) => ind.live && ind.url);
  const plannedIndustries = industries.filter((ind) => !ind.live);
  const industryMirror = zhData.industries as Record<string, { title: string; cn: string; desc: string }>;
  const howMirror = zhData.howWeWork as Record<string, { title: string; desc: string; cn: string }>;
  const badgeMirror = zhData.trustBadges as Record<string, { title: string; desc: string }>;
  const capMirror = zhData.capabilities as Record<string, { name: string; cn: string }>;

  return (
    <>
      {/* ① HERO — v2 方案 B: 裸图横幅 + 实底文字区 + 深色数据带（图字分离，图上零文字） */}
      <section className="hero hero--photo" aria-labelledby="hero-h1">
        <div className="photo-band hero-band">
          <img
            src="/images/factory-floor-hero.webp"
            alt={t.heroAlt}
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <div className="text-zone hero-text">
          <div className="wrap">
            <span className="eyebrow">{t.eyebrow}</span>
            <h1 className="hero-h1" id="hero-h1">
              {t.h1Line2 ? (
                <>
                  {t.h1}{" "}
                  <span className="h1-line2">{t.h1Line2}</span>
                </>
              ) : (
                t.h1
              )}
            </h1>
            <hr className="rule-green" />
            <p className="lead">{fill(t.lead, vars)}</p>
            <p className="cn">{t.cn}</p>
            <div className="cta-row">
              <Link href={localHref(locale, "/contact/")} className="btn btn-primary">
                {withoutArrow(t.primaryCta)} <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link href={localHref(locale, "/capabilities/")} className="btn btn-ghost">
                {withoutArrow(t.secondaryCta)} <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="data-band" aria-label={ui.aria.keyFigures}>
          {t.stats.map((stat, i) => (
            <div key={i} className="data-cell">
              <span className="data-num">0{i + 1}</span>
              <span className="data-value">{fill(stat.value, vars)}</span>
              <span className="data-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ② STATEMENT — v2 方案 B: 裸图横幅 + 实底文字区（顺序按样机 hr→h2→cn→hr→body） */}
      <section className="statement statement--photo" aria-labelledby="statement-h2">
        <div className="photo-band statement-band">
          <img src="/images/factory-floor-array.webp" alt={t.statement.alt} loading="lazy" />
        </div>
        <div className="text-zone statement-text">
          <div className="wrap">
            <hr className="rule-green" />
            <h2 className="statement-h2" id="statement-h2">
              {t.statement.h2}
              {t.statement.h2Tail ? (
                <>
                  {" "}
                  <span className="statement-tail">{t.statement.h2Tail}</span>
                </>
              ) : null}
            </h2>
            <p className="cn">{t.statement.cn}</p>
            <hr className="statement-divider" />
            <p className="statement-body">{t.statement.body}</p>
          </div>
        </div>
      </section>

      {/* ③ WHO WE ARE — one sentence + two real proof images */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.whoWeAre.kicker}</span>
            <h2>{t.whoWeAre.h2}</h2>
            <p>{fill(t.whoWeAre.body, vars)}</p>
          </div>

          <div className="proof-grid">
            {t.whoWeAre.figures.map((figure, i) => (
              <figure key={figure.num} className={`proof${i === 0 ? " proof--wide" : ""}`}>
                <img src={`/images/${i === 0 ? "factory.webp" : "workshop.webp"}`} alt={figure.alt} loading="lazy" />
                <figcaption>
                  <span className="pf-num">{figure.num}</span>
                  <span>{figure.caption}</span>
                  <em>{figure.em}</em>
                </figcaption>
              </figure>
            ))}
          </div>

          <Link href={localHref(locale, "/group/")} className="btn-link">
            {withoutArrow(t.whoWeAre.link)} <span className="arrow">→</span>
          </Link>
        </div>
      </section>

      {/* ④ HOW WE WORK — dark band with low-opacity workshop detail */}
      <section className="section-dark with-detail-photo">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker kicker--light">{t.howWeWork.kicker}</span>
            <h2>{t.howWeWork.h2}</h2>
            <p>{t.howWeWork.body}</p>
          </div>
          <div className="timeline">
            {howWeWork.map((step) => {
              const mirror = zh ? howMirror[step.num] : undefined;
              const title = mirror?.title ?? step.title;
              const desc = mirror?.desc ?? step.desc;
              const cn = mirror?.cn ?? step.cn;
              return (
                <div key={step.num} className="tl-step">
                  <div className="num">{step.num}</div>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                  {cn !== title && <span className="cn">{cn}</span>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ⑤ INDUSTRIES — two live sites, four planned text labels */}
      <section id="industries">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.industries.head.kicker}</span>
            <h2>{t.industries.head.h2}</h2>
            <p>{t.industries.head.body}</p>
          </div>

          <div className="ind-grid ind-grid--featured">
            {liveIndustries.map((ind, i) => {
              const mirror = zh ? industryMirror[ind.domain] : undefined;
              const name = mirror?.title ?? ind.title;
              const cn = mirror?.cn ?? ind.cn;
              const desc = mirror?.desc ?? ind.desc;
              return (
                <a
                  key={ind.domain}
                  className="ind-card is-live"
                  href={ind.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fill(ui.nav.industryNewTab, { name, domain: ind.domain })}
                >
                  <div className="ind-visual">
                    <img
                      className="iv-photo"
                      src={ind.photo}
                      alt={t.industries.industryAlts[ind.domain] || ""}
                      loading="lazy"
                    />
                    <span className="iv-idx">0{i + 1}</span>
                    <span className="iv-status">{t.industries.statusLive}</span>
                    <span className="iv-glyph"><IndustryIcon domain={ind.domain} /></span>
                  </div>
                  <div className="top">
                    <h3>{name}</h3>
                    {cn !== name && <div className="cn">{cn}</div>}
                  </div>
                  <div className="body"><p>{desc}</p></div>
                  <div className="foot">
                    <span>{ind.domain}</span>
                    <span>{t.industries.visit}</span>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="planned-list" aria-label={ui.aria.plannedIndustries}>
            {plannedIndustries.map((ind) => {
              const mirror = zh ? industryMirror[ind.domain] : undefined;
              const name = mirror?.title ?? ind.title;
              const cn = mirror?.cn ?? ind.cn;
              return (
                <span key={ind.domain} className="planned-item">
                  {name} {cn !== name && <span className="cn">{cn}</span>}
                  <span className="badge-soon">{t.industries.statusPlanned}</span>
                </span>
              );
            })}
          </div>
          <p className="planned-note">{t.industries.note}</p>
        </div>
      </section>

      {/* ⑥ CAPABILITY RAIL — five labels + one wide real line image */}
      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">{t.capabilityRail.head.kicker}</span>
            <h2>{t.capabilityRail.head.h2}</h2>
            <p>{t.capabilityRail.head.body}</p>
          </div>

          <figure className="wide-figure">
            <img src="/images/factory-floor-wide.webp" alt={t.capabilityRail.figure.alt} loading="lazy" />
            <figcaption>
              <span className="wf-num">{t.capabilityRail.figure.num}</span>
              <span>{t.capabilityRail.figure.caption}</span>
              <em>{t.capabilityRail.figure.em}</em>
            </figcaption>
          </figure>

          {t.capabilityRail.fact && <p className="cn">{t.capabilityRail.fact}</p>}

          <div className="cap-rail cap-rail--labels" aria-label={ui.aria.coreProcesses}>
            {capabilities.map((capability) => (
              <span key={capability.name} className="cap-label">
                {zh ? capMirror[capability.name].name : capability.name}
              </span>
            ))}
          </div>

          <div className="action-center">
            <Link href={localHref(locale, "/capabilities/")} className="btn btn-outline-dark">
              {withoutArrow(t.capabilityRail.cta)} <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ⑦ TRUST + CTA — four dividers, one conversation */}
      <section className="cta-band cta-band--trust">
        <div className="wrap">
          <div className="trust-row">
            {trustBadges.map((badge) => {
              const mirror = zh ? badgeMirror[badge.num] : undefined;
              return (
                <div key={badge.num} className="badge-trust">
                  <span className="num">{badge.num}</span>
                  <b>{mirror ? fill(mirror.title, vars) : badge.title}</b>
                  <span className="desc">{mirror?.desc ?? badge.desc}</span>
                </div>
              );
            })}
          </div>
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
