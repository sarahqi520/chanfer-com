/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { IndustryIcon } from "@/components/Icons";
import {
  GROUP,
  industries,
  capabilities,
  howWeWork,
  trustBadges,
} from "@/lib/data";

export const metadata = {
  robots: { index: true, follow: true },
};

export default function HomePage() {
  const liveIndustries = industries.filter((ind) => ind.live && ind.url);
  const plannedIndustries = industries.filter((ind) => !ind.live);

  return (
    <>
      {/* ① HERO — full-bleed Dongguan workshop, SCRIM-HERO-HD */}
      <section className="hero hero--photo">
        <div className="wrap inner">
          <div className="hero-copy">
            <span className="eyebrow">CHANFER Group · Industry-Specific Packaging Solutions</span>
            <h1 className="hero-title">
              We don&apos;t just sell machines.{" "}
              <span className="hero-title__accent">We understand your industry.</span>
            </h1>
            <p className="cn">{GROUP.claimCn}</p>
            <p className="lead">
              We build packaging lines around how your industry produces — from our own base in Dongguan since {GROUP.rootsSince}.
            </p>
            <div className="hero-actions">
              <Link href="/contact/" className="btn btn-primary">
                Talk to an Engineer <span className="arrow">→</span>
              </Link>
              <Link href="/capabilities/" className="btn btn-ghost">
                Explore Our Capabilities <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </div>

        <span className="hero-fig">Fig. 01 — Dongguan workshop · CHANFER Group</span>

        <div className="wrap">
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="v">{GROUP.rootsSince}</div>
              <div className="l">Manufacturing roots</div>
              <div className="lc">制造根基</div>
            </div>
            <div className="hero-stat">
              <div className="v"><em>{GROUP.patents}</em></div>
              <div className="l">Patents</div>
              <div className="lc">自主专利</div>
            </div>
            <div className="hero-stat">
              <div className="v">{GROUP.clients}</div>
              <div className="l">Clients worldwide</div>
              <div className="lc">全球客户</div>
            </div>
            <div className="hero-stat">
              <div className="v">{industries.length}</div>
              <div className="l">Industry verticals</div>
              <div className="lc">覆盖应用领域</div>
            </div>
          </div>
        </div>
      </section>

      {/* ② STATEMENT — the only full statement on the site */}
      <section className="statement statement--photo">
        <div className="wrap">
          <h2>One group, one brand, one contract, one accountable partner.</h2>
          <p className="statement__body">
            Dongguan builds. Guangzhou sells and integrates.
            <br />
            Two legally distinct companies. One responsible party.
          </p>
          <p className="cn">一个集团、一个品牌、一个合同主体、一个责任方</p>
        </div>
      </section>

      {/* ③ WHO WE ARE — one sentence + two real proof images */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">Who We Are</span>
            <h2>Manufacturing at the core.</h2>
            <p>
              Our Dongguan factory, our engineering team and {GROUP.patents} patents sit behind every line we deliver.
            </p>
          </div>

          <div className="proof-grid">
            <figure className="proof proof--wide">
              <img
                src="/images/factory.webp"
                alt="CHANFER manufacturing base in Dongguan"
                loading="lazy"
              />
              <figcaption>
                <span className="pf-num">01</span>
                <span>Group manufacturing base · Dongguan</span>
                <em>东莞制造基地</em>
              </figcaption>
            </figure>
            <figure className="proof">
              <img
                src="/images/workshop.webp"
                alt="CHANFER assembly and testing workshop"
                loading="lazy"
              />
              <figcaption>
                <span className="pf-num">02</span>
                <span>Assembly &amp; testing workshop</span>
                <em>装配与测试车间</em>
              </figcaption>
            </figure>
          </div>

          <Link href="/group/" className="btn-link">
            How the group is structured <span className="arrow">→</span>
          </Link>
        </div>
      </section>

      {/* ④ HOW WE WORK — dark band with low-opacity workshop detail */}
      <section className="section-dark with-detail-photo">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker kicker--light">How We Work</span>
            <h2>Not a machine catalogue. An industry solution.</h2>
            <p>We start from your product and production reality.</p>
          </div>
          <div className="timeline">
            {howWeWork.map((step) => (
              <div key={step.num} className="tl-step">
                <div className="num">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
                <span className="cn">{step.cn}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑤ INDUSTRIES — two live sites, four planned text labels */}
      <section id="industries">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">Industries We Serve</span>
            <h2>Dedicated solutions, built per industry.</h2>
            <p>Each industry has its own production logic. Each gets its own solution site.</p>
          </div>

          <div className="ind-grid ind-grid--featured">
            {liveIndustries.map((ind, i) => (
              <a
                key={ind.domain}
                className="ind-card is-live"
                href={ind.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${ind.title}, ${ind.domain} — opens in a new tab`}
              >
                <div className="ind-visual">
                  <img className="iv-photo" src={ind.photo} alt="" loading="lazy" />
                  <span className="iv-idx">0{i + 1}</span>
                  <span className="iv-status">LIVE</span>
                  <span className="iv-glyph"><IndustryIcon domain={ind.domain} /></span>
                </div>
                <div className="top">
                  <h3>{ind.title}</h3>
                  <div className="cn">{ind.cn}</div>
                </div>
                <div className="body"><p>{ind.desc}</p></div>
                <div className="foot">
                  <span>{ind.domain}</span>
                  <span>Visit site →</span>
                </div>
              </a>
            ))}
          </div>

          <div className="planned-list" aria-label="Industry sites in preparation">
            {plannedIndustries.map((ind) => (
              <span key={ind.domain} className="planned-item">
                {ind.title} <span className="cn">{ind.cn}</span>
                <span className="badge-soon">Coming soon</span>
              </span>
            ))}
          </div>
          <p className="planned-note">Four more industry sites are in preparation.</p>
        </div>
      </section>

      {/* ⑥ CAPABILITY RAIL — five labels + one wide real line image */}
      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">Equipment Capability Map</span>
            <h2>One capability map. Every process.</h2>
            <p>We organise equipment by what it does. Not by brand.</p>
          </div>

          <figure className="wide-figure">
            <img
              src="/images/factory-floor-wide.webp"
              alt="Packaging equipment array on the CHANFER production floor"
              loading="lazy"
            />
            <figcaption>
              <span className="wf-num">05</span>
              <span>From filling to inspection — one continuous line</span>
              <em>灌装到检测，整线贯通</em>
            </figcaption>
          </figure>

          <div className="cap-rail cap-rail--labels" aria-label="Five core processes">
            {capabilities.map((capability) => (
              <span key={capability.name} className="cap-label">{capability.name}</span>
            ))}
          </div>

          <div className="action-center">
            <Link href="/capabilities/" className="btn btn-outline-dark">
              View the Full Capability Map <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ⑦ TRUST + CTA — four dividers, one conversation */}
      <section className="cta-band cta-band--trust">
        <div className="wrap">
          <div className="trust-row">
            {trustBadges.map((badge) => (
              <div key={badge.num} className="badge-trust">
                <span className="num">{badge.num}</span>
                <b>{badge.title}</b>
                <span className="desc">{badge.desc}</span>
              </div>
            ))}
          </div>
          <h2>Let&apos;s talk about your line.</h2>
          <p>
            Tell us your product, target output and market. We&apos;ll come back with an industry-specific solution.
          </p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
