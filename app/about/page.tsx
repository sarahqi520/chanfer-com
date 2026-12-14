/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { entities, GROUP } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "About CHANFER Group — Manufacturing-Backed Since 2011" },
  description:
    "A manufacturing-backed packaging group. Our Dongguan factory has built lines since 2011. 100+ patents, one contract, one accountable partner.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About CHANFER Group",
    description: "Manufacturing-backed since 2011. 100+ patents. One contract, one accountable partner.",
    url: "/about/",
  },
};

// The 2011 founding date belongs to the Dongguan entity, never to the group.
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About CHANFER Group",
  url: "https://chanfer.com/about/",
  mainEntity: {
    "@type": "Organization",
    name: GROUP.name,
    url: "https://chanfer.com/",
    logo: "https://chanfer.com/images/factory.webp",
    email: GROUP.email,
    telephone: GROUP.tel,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Guangzhou",
      addressRegion: "Guangdong",
      addressCountry: "CN",
    },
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

const commitments = [
  { num: "01", title: "Industry depth", desc: "Real understanding of each industry's process, not generic claims." },
  { num: "02", title: "Engineering rigour", desc: "Selection and integration standards applied to every line we build." },
  { num: "03", title: "Single responsibility", desc: "One accountable partner from enquiry to after-sales." },
  { num: "04", title: "Long-term support", desc: "Lifecycle service, spare parts and continuous optimisation." },
];

export default function AboutPage() {
  return (
    <>
      <script
        id="about-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <section className="page-hero page-hero--photo page-hero--factory" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory.webp" alt="CHANFER 东莞制造基地实景" loading="eager" />
        </div>
        <div className="text-zone page-hero-text">
          <div className="wrap">
            <span className="eyebrow">About Us</span>
            <h1 id="page-h1">Manufacturing-backed. Industry-focused.</h1>
            <p>We start with your industry and engineer the line around your process.</p>
            <p className="cn">以制造为根基的行业解决方案集团</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">Our Position</span>
            <h2>{GROUP.claim}</h2>
            <p>
              Most equipment companies sell from a catalogue. We start with your product, your constraints and your market.
              Then we engineer the line around them.
            </p>
            <p>
              Dongguan manufacturing since {GROUP.rootsSince}. {GROUP.patents} patents. Single-point responsibility from
              engineering to after-sales.
            </p>
            <Link href="/credentials/" className="btn-link">
              See our certifications and patents <span className="arrow">→</span>
            </Link>
            <p className="cn">
              CHANFER 集团以制造为根基，整合中国制造的优质设备能力，按客户行业重新组合，提供真正适配行业工艺的交钥匙解决方案。
            </p>
          </div>

          <div className="sec-head">
            <span className="kicker">One group, two entities</span>
            <h2>Two legally distinct companies. One brand.</h2>
            <p>
              Dongguan manufactures. Guangzhou sells and integrates. The manufacturing base and the international sales
              company work under one brand with one point of contact.
            </p>
            <Link href="/group/" className="btn-link">
              See the full company profiles <span className="arrow">→</span>
            </Link>
          </div>

          <figure className="wide-figure wide-figure--workshop">
            <img
              src="/images/workshop.webp"
              alt="CHANFER engineering, assembly and FAT workshop"
              loading="lazy"
            />
            <figcaption>
              <span className="wf-num">02</span>
              <span>Engineering, assembly and FAT under one roof.</span>
              <em>研发、装配与出厂测试</em>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">What We Stand For</span>
            <h2>Our commitments</h2>
          </div>
          <div className="steps">
            {commitments.map((commitment) => (
              <div key={commitment.num} className="step">
                <div className="num">{commitment.num}</div>
                <h4>{commitment.title}</h4>
                <p>{commitment.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Work with a partner who knows your industry.</h2>
          <p>Tell us about your product and production goals.</p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
