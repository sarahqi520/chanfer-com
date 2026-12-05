import Link from "next/link";
import ProcessIcon from "@/components/Icons";
import { GROUP, industries, capabilities, howWeWork, whyUs, entities } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* hero */}
      <section className="hero">
        <div className="wrap inner">
          <div className="hero-copy">
            <span className="eyebrow">CHANFER Group · Industry-Specific Packaging Solutions</span>
            <h1>
              We don&apos;t just sell machines.
              <br />
              <em>We understand your industry.</em>
            </h1>
            <p className="cn">{GROUP.claimCn}</p>
            <p className="lead">
              From a real manufacturing base in Dongguan since 2011, we integrate the best of Chinese packaging equipment
              capabilities and reconfigure them by industry — delivering turnkey lines built around how our customers actually produce.
            </p>
            <div className="hero-actions">
              <Link href="/capabilities/" className="btn btn-primary">
                Explore Our Capabilities <span className="arrow">→</span>
              </Link>
              <Link href="/group/" className="btn btn-ghost">
                Discover the Group <span className="arrow">→</span>
              </Link>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hv-head">
              <span className="hv-title">One complete capability map</span>
              <span className="hv-live">5 CORE PROCESSES</span>
            </div>
            <div className="hv-flow">
              {capabilities.map((c) => (
                <div key={c.name} className="hv-node">
                  <div className="hv-ic"><ProcessIcon glyph={c.icon} /></div>
                  <span className="hv-lb">{c.name}</span>
                </div>
              ))}
            </div>
            <div className="hv-foot">
              <div className="hv-stat"><b>{GROUP.patents}</b><span>Patents</span></div>
              <div className="hv-stat"><b>{GROUP.rootsSince}</b><span>Manufacturing since</span></div>
              <div className="hv-stat"><b>6</b><span>Industries</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* stats */}
      <div className="stats-band">
        <div className="wrap grid">
          <div className="stat">
            <div className="v">2011</div>
            <div className="l">Manufacturing roots</div>
            <div className="lc">制造根基 · 15 年</div>
          </div>
          <div className="stat">
            <div className="v">{GROUP.patents}</div>
            <div className="l">Patents</div>
            <div className="lc">自主专利</div>
          </div>
          <div className="stat">
            <div className="v">{GROUP.clients}</div>
            <div className="l">Clients worldwide</div>
            <div className="lc">全球客户</div>
          </div>
          <div className="stat">
            <div className="v">6</div>
            <div className="l">Industry verticals</div>
            <div className="lc">覆盖应用领域</div>
          </div>
        </div>
      </div>

      {/* who we are */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-kicker">Who We Are</div>
            <h2>
              One group. Two entities. <br />
              One accountable partner.
            </h2>
            <p>
              CHANFER is a manufacturing-backed group. Our Dongguan company is the factory and R&amp;D base; our Guangzhou company
              handles international sales and project integration. You deal with one brand, one contract, one responsible party.
            </p>
          </div>
          <div className="identity-grid">
            {entities.map((e) => (
              <div key={e.name} className={`entity${e.sub ? " sub" : ""}`}>
                <span className="tag">{e.tag}</span>
                <h3>{e.name}</h3>
                <div className="cn">{e.nameCn}</div>
                <p>{e.desc}</p>
                <div className="meta">{e.meta}</div>
              </div>
            ))}
          </div>
          <div className="one-line">
            One group, one brand, <b>one contract, one accountable partner.</b>
            <span>一个集团、一个品牌、一个合同主体、一个责任方</span>
          </div>
        </div>
      </section>

      {/* how we work */}
      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head center">
            <div className="sec-kicker">How We Work</div>
            <h2>Not a machine catalogue. An industry solution.</h2>
            <p>We start from your product and production reality — not from a list of equipment.</p>
          </div>
          <div className="steps">
            {howWeWork.map((s) => (
              <div key={s.num} className="step">
                <div className="num">{s.num}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
                <span className="cn">{s.cn}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* industries */}
      <section id="industries">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-kicker">Industries We Serve</div>
            <h2>Dedicated solutions, built per industry.</h2>
            <p>
              Each industry has its own production logic, compliance demands and search language — so each gets a dedicated
              solution site and content, not a generic equipment list.
            </p>
          </div>
          <div className="ind-grid">
            {industries.map((ind) => {
              const inner = (
                <>
                  <div className="top">
                    <div className="ic">{ind.live ? "LIVE · 已上线" : "PLANNED · 规划中"}</div>
                    <h3>{ind.title}</h3>
                    <div className="cn">{ind.cn}</div>
                  </div>
                  <div className="body">
                    <p>{ind.desc}</p>
                    <div className="kw">{ind.keywords}</div>
                  </div>
                  <div className="foot">
                    <span>{ind.domain}</span>
                    <span>{ind.live ? "↗" : <span className="soon">Coming soon</span>}</span>
                  </div>
                </>
              );
              return ind.live && ind.url ? (
                <a key={ind.domain} className="ind-card" href={ind.url} target="_blank" rel="noopener">
                  {inner}
                </a>
              ) : (
                <div key={ind.domain} className="ind-card">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* capability map teaser */}
      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-kicker">Equipment Capability Map</div>
            <h2>One complete capability map, across every process.</h2>
            <p>We organise equipment by what it does — not by brand. This is the map we use to build your line.</p>
          </div>
          <div className="cap-grid">
            {capabilities.map((c) => (
              <div key={c.name} className="cap">
                <div className="icn"><ProcessIcon glyph={c.icon} /></div>
                <h4>{c.name}</h4>
                <ul>
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div className="cn">{c.cn}</div>
              </div>
            ))}
          </div>
          <div className="action-center">
            <Link href="/capabilities/" className="btn btn-outline-dark">
              View Full Capability Map <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* why us */}
      <section>
        <div className="wrap split">
          <div className="visual">
            <h3>We take responsibility for the whole line.</h3>
            <p>Not just machines. Not just a quote. An industry solution engineered, delivered and supported by one accountable group.</p>
            <p className="cn">从选型到交钥匙，一个集团对整线负全责。</p>
          </div>
          <ul className="check-list">
            {whyUs.map((w) => (
              <li key={w.b}>
                <b>{w.b}</b> — {w.d}
                <span className="cn">{w.cn}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap">
          <h2>Let&apos;s talk about your line.</h2>
          <p>Tell us your product, target output and market — we&apos;ll come back with an industry-specific solution.</p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
