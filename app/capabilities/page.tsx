import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import ProcessIcon from "@/components/Icons";
import { capabilityDetails } from "@/lib/data";

export const metadata: Metadata = {
  title: "Equipment Capability Map",
  description:
    "CHANFER's equipment capability map, organised by process — filling, capping, labelling, end-of-line and inspection. We select and qualify equipment to group standards for every industry.",
  alternates: { canonical: "/capabilities/" },
  openGraph: {
    title: "Equipment Capability Map — CHANFER Group",
    description: "Organised by what equipment does, not by brand. One complete capability map across every process.",
    url: "/capabilities/",
  },
};

const capabilitySchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Equipment Capability Map",
  url: "https://chanfer.com/capabilities/",
  description: "Packaging equipment capabilities organised by process.",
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
      <Script id="capability-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(capabilitySchema)}
      </Script>

      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Equipment Capability Map</span>
          <h1>One complete capability map, across every process.</h1>
          <p>
            We organise equipment by what it does — not by brand. For each process we define what it must achieve, the
            precision range, the industries it serves, available configurations and the quality bar it must clear.
          </p>
          <p className="cn">按工艺能力组织设备，而非按品牌</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="cap-detail-grid">
            {capabilityDetails.map((c) => (
              <div key={c.name} className="cap-detail">
                <div className="icn"><ProcessIcon glyph={c.icon} /></div>
                <h4>
                  {c.name} <span className="cn-hint">{c.cn}</span>
                </h4>
                <ul>
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div className="note">{c.note}</div>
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
            <div className="sec-kicker">How We Qualify Equipment</div>
            <h2>Selection is an engineering discipline.</h2>
            <p>
              We don&apos;t resell machines from a catalogue. Every piece of equipment in a CHANFER line is specified against
              your process and qualified to group standards.
            </p>
          </div>
          <div className="steps">
            {qualificationSteps.map((s) => (
              <div key={s.num} className="step">
                <div className="num">{s.num}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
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
