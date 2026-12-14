/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import ProcessIcon from "@/components/Icons";
import { capabilityDetails } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Packaging Line Engineering — CHANFER Group" },
  description:
    "Packaging line engineering by process, not brand: filling to inspection, specified to one standard and qualified for your industry.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/capabilities/" },
  openGraph: {
    title: "Packaging Line Engineering — CHANFER",
    description: "One capability map. Every process. Specified to one standard.",
    url: "/capabilities/",
  },
};

const capabilitySchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Packaging Line Engineering",
  url: "https://chanfer.com/capabilities/",
  description: "Five packaging processes specified and qualified to one group standard.",
  hasPart: capabilityDetails.map((capability) => ({
    "@type": "Thing",
    name: capability.name,
    alternateName: capability.cn,
  })),
};

const qualificationSteps = [
  { num: "01", title: "Stability testing", desc: "Continuous-run testing and failure-rate data before equipment enters our network." },
  { num: "02", title: "Compliance verification", desc: "CE, FDA, EHEDG and GMP requirements checked against your market." },
  { num: "03", title: "FAT standards", desc: "Defined acceptance criteria and test procedures before shipment." },
  { num: "04", title: "After-sales cover", desc: "Spare-parts response, remote diagnostics and on-site service." },
];

export default function CapabilitiesPage() {
  return (
    <>
      <script
        id="capability-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(capabilitySchema) }}
      />

      <section className="page-hero page-hero--photo page-hero--detail" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory-floor-detail.webp" alt="CHANFER 车间设备细节实景" loading="eager" />
        </div>
        <div className="text-zone page-hero-text">
          <div className="wrap">
            <span className="eyebrow">Equipment Capability Map</span>
            <h1 id="page-h1">One capability map. Every process.</h1>
            <p>We organise equipment by what it does — not by brand — and set one standard for every process.</p>
            <p className="cn">按工艺能力组织设备，而非按品牌</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <figure className="wide-figure">
            <img
              src="/images/factory-floor-wide.webp"
              alt="Stainless steel conveyors and packaging equipment on the CHANFER production floor"
              loading="lazy"
            />
            <figcaption>
              <span className="wf-num">01</span>
              <span>Every process, specified to one standard.</span>
              <em>全工艺段统一选型标准</em>
            </figcaption>
          </figure>

          <div className="cap-detail-grid">
            {capabilityDetails.map((capability) => (
              <div key={capability.name} className="cap-detail">
                <div className="icn"><ProcessIcon glyph={capability.icon} /></div>
                <h4>
                  {capability.name} <span className="cn-hint">{capability.cn}</span>
                </h4>
                <ul>
                  {capability.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="note">{capability.note}</div>
              </div>
            ))}
            <div className="cap-detail is-cta">
              <div className="icn"><ProcessIcon glyph="＋" /></div>
              <h4>Need something else?</h4>
              <p>
                Tell us your product and process constraints. We specify and qualify the right equipment within our group
                supply network — and take responsibility for the whole line.
              </p>
              <Link href="/contact/" className="btn btn-primary">
                Talk to an Engineer <span className="arrow">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">How We Qualify Equipment</span>
            <h2>Selection is an engineering discipline.</h2>
            <p>
              We don&apos;t resell machines from a catalogue. Every machine is specified against your process and qualified
              to group standards.
            </p>
          </div>
          <div className="steps">
            {qualificationSteps.map((step) => (
              <div key={step.num} className="step">
                <div className="num">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
          <Link href="/credentials/" className="btn-link">
            See the company&apos;s own certificates <span className="arrow">→</span>
          </Link>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Let&apos;s design your line.</h2>
          <p>We&apos;ll match the right processes and equipment to your industry.</p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
