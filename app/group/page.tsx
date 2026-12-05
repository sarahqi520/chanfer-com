import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { entities, industries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Group & Businesses",
  description:
    "CHANFER Group companies and industry solution sites — Dongguan manufacturing base, Guangzhou international sales, and dedicated packaging solution sites across industries.",
  alternates: { canonical: "/group/" },
  openGraph: {
    title: "Our Group & Businesses — CHANFER Group",
    description: "One group, one brand, one accountable partner.",
    url: "/group/",
  },
};

const groupSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Our Group & Businesses",
  url: "https://chanfer.com/group/",
};

export default function GroupPage() {
  return (
    <>
      <Script id="group-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(groupSchema)}
      </Script>

      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Our Group</span>
          <h1>One group, two companies, many industries.</h1>
          <p>A single brand across manufacturing, sales and industry-specific solution sites — so you always know who you&apos;re dealing with.</p>
          <p className="cn">一个集团，两个实体，覆盖多个行业</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-kicker">The Companies</div>
            <h2>Two entities, one accountable group.</h2>
          </div>
          <div className="identity-grid">
            {entities.map((e) => (
              <div key={e.name} className={`entity${e.sub ? " sub" : ""}`}>
                <span className="tag">{e.tag}</span>
                <h3>{e.name}</h3>
                <div className="cn">{e.nameCn.replace(" · 母公司", "").replace(" · 子公司", "")}</div>
                <p>{e.desc}</p>
                <div className="meta">
                  {e.sub ? "Established 2025-04-30 · 国际销售与项目集成" : "Founded 2011-01-21 · 制造与研发基地"}
                </div>
              </div>
            ))}
          </div>
          <div className="one-line">
            One group, one brand, <b>one contract, one accountable partner.</b>
            <span>一个集团、一个品牌、一个合同主体、一个责任方</span>
          </div>
        </div>
      </section>

      <section style={{ background: "#fff" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-kicker">Industry Solution Sites</div>
            <h2>Dedicated sites, built for each industry.</h2>
            <p>
              Each site speaks its industry&apos;s language and goes deep on that industry&apos;s process, equipment and
              compliance — all under one group.
            </p>
          </div>
          <div className="ind-grid">
            {industries.map((ind) => {
              const inner = (
                <>
                  <div className="top">
                    <div className="ic">{ind.title.toUpperCase()}</div>
                    <h3>{ind.domain}</h3>
                    <div className="cn">{ind.cn}</div>
                  </div>
                  <div className="body">
                    <p>{ind.desc}</p>
                  </div>
                  <div className="foot">
                    <span>
                      {ind.live ? (
                        "Visit site"
                      ) : (
                        <span className="badge-soon">Coming soon</span>
                      )}
                    </span>
                    <span>{ind.live ? "↗" : ""}</span>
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

      <section className="cta-band" style={{ padding: "44px 0" }}>
        <div className="wrap">
          <h2>Not sure which solution fits?</h2>
          <p>Describe your product and we&apos;ll point you to the right team.</p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer
          </Link>
        </div>
      </section>
    </>
  );
}
