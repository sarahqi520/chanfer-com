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
      {/* ① HERO — v2 方案 B: 裸图横幅 + 实底文字区 + 深色数据带（图字分离，图上零文字） */}
      <section className="hero hero--photo" aria-labelledby="hero-h1">
        <div className="photo-band hero-band">
          <img
            src="/images/factory-floor-hero.webp"
            alt="CHANFER 东莞车间设备阵列实景"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <div className="text-zone hero-text">
          <div className="wrap">
            <span className="eyebrow">CHANFER Group · Industry-Specific Packaging Solutions</span>
            <h1 className="hero-h1" id="hero-h1">
              We don&apos;t just sell machines.{" "}
              <span className="h1-line2">We understand your industry.</span>
            </h1>
            <hr className="rule-green" />
            <p className="lead">
              We build packaging lines around how your industry produces — from our own base in Dongguan since {GROUP.rootsSince}.
            </p>
            <p className="cn">{GROUP.claimCn}</p>
            <div className="cta-row">
              <Link href="/contact/" className="btn btn-primary">
                Talk to an Engineer <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/capabilities/" className="btn btn-ghost">
                Explore Our Capabilities <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="data-band" aria-label="Key figures">
          <div className="data-cell"><span className="data-num">01</span><span className="data-value">{GROUP.rootsSince}</span><span className="data-label">Manufacturing roots</span></div>
          <div className="data-cell"><span className="data-num">02</span><span className="data-value">{GROUP.patents}</span><span className="data-label">Patents</span></div>
          <div className="data-cell"><span className="data-num">03</span><span className="data-value">{GROUP.clients}</span><span className="data-label">Clients worldwide</span></div>
          <div className="data-cell"><span className="data-num">04</span><span className="data-value">{industries.length}</span><span className="data-label">Industry verticals</span></div>
        </div>
      </section>

      {/* ② STATEMENT — v2 方案 B: 裸图横幅 + 实底文字区（顺序按样机 hr→h2→cn→hr→body） */}
      <section className="statement statement--photo" aria-labelledby="statement-h2">
        <div className="photo-band statement-band">
          <img
            src="/images/factory-floor-array.webp"
            alt="CHANFER 车间绿白设备阵列实景"
            loading="lazy"
          />
        </div>
        <div className="text-zone statement-text">
          <div className="wrap">
            <hr className="rule-green" />
            <h2 className="statement-h2" id="statement-h2">
              One group, one brand, one contract,{" "}
              <span className="statement-tail">one accountable partner.</span>
            </h2>
            <p className="cn">一个集团、一个品牌、一个合同主体、一个责任方</p>
            <hr className="statement-divider" />
            <p className="statement-body">
              Dongguan builds. Guangzhou sells and integrates. Two legally distinct companies. One responsible party.
            </p>
          </div>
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
