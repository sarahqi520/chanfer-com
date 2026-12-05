import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { entities } from "@/lib/data";

export const metadata: Metadata = {
  title: "About CHANFER Group",
  description:
    "CHANFER Group: a manufacturing-backed packaging solutions group with roots in Dongguan since 2011, 100+ patents and 1,000+ clients worldwide. One group, two entities, one accountable partner.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About CHANFER Group",
    description: "One group, two entities, one accountable partner. Manufacturing roots since 2011.",
    url: "/about/",
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About CHANFER Group",
  url: "https://chanfer.com/about/",
  mainEntity: { "@type": "Organization", name: "CHANFER Group", foundingDate: "2011-01-21" },
};

const commitments = [
  { num: "01", title: "Industry depth", desc: "Real understanding of each industry's process, not generic claims." },
  { num: "02", title: "Engineering rigour", desc: "Selection and integration standards applied to every line we build." },
  { num: "03", title: "Single responsibility", desc: "One accountable partner from enquiry to after-sales." },
  { num: "04", title: "Long-term support", desc: "Lifecycle service, spare parts and continuous optimisation." },
];

export default function AboutPage() {
  return (
    <>
      <Script id="about-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(aboutSchema)}
      </Script>

      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">About Us</span>
          <h1>Manufacturing-backed. Industry-focused.</h1>
          <p>
            CHANFER Group is a packaging solutions group built on a real manufacturing foundation — reorganising Chinese
            packaging equipment capability around how our customers actually produce.
          </p>
          <p className="cn">以制造为根基的行业解决方案集团</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="prose">
            <span className="sec-kicker">Our Position</span>
            <h2>We don&apos;t just sell machines. We understand your industry.</h2>
            <p>
              Most equipment companies sell machines from a catalogue. We do something different: we start with the
              customer&apos;s industry — its product characteristics, process constraints, compliance requirements and
              production reality — and engineer a solution around it.
            </p>
            <p>
              CHANFER Group delivers complete packaging lines with in-house manufacturing in Dongguan since 2011, backed by
              100+ patents. Complementary equipment is specified and qualified within our group supply chain, and we take
              single-point responsibility from engineering through commissioning and after-sales support.
            </p>
            <p className="cn" style={{ color: "#8fa0b2", fontSize: 13 }}>
              CHANFER 集团以制造为根基，整合中国制造的优质设备能力，按客户行业重新组合，提供真正适配行业工艺的交钥匙解决方案。
            </p>

            <h2>One group, two entities</h2>
            <p>
              CHANFER operates as one group with two legally distinct companies, working under a single brand with one
              contract and one accountable partner.
            </p>
          </div>
          <div className="identity-grid" style={{ marginTop: 26 }}>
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

      <section style={{ background: "#fff" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-kicker">What We Stand For</div>
            <h2>Our commitments</h2>
          </div>
          <div className="steps">
            {commitments.map((c) => (
              <div key={c.num} className="step">
                <div className="num">{c.num}</div>
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" style={{ padding: "44px 0" }}>
        <div className="wrap">
          <h2>Work with a partner who knows your industry.</h2>
          <p>Tell us about your product and production goals.</p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer
          </Link>
        </div>
      </section>
    </>
  );
}
