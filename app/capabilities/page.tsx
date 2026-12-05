import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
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
          <div className="cap-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {capabilityDetails.map((c) => (
              <div key={c.name} className="cap" style={{ textAlign: "left", padding: 26 }}>
                <div className="icn" style={{ margin: "0 0 14px" }}>
                  {c.icon}
                </div>
                <h4 style={{ fontSize: 17, marginBottom: 4 }}>
                  {c.name} <span style={{ fontSize: 11, color: "#9aa9b8", fontWeight: 500 }}>{c.cn}</span>
                </h4>
                <ul style={{ fontSize: "12.5px", lineHeight: 2 }}>
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div style={{ fontSize: 11, color: "var(--green-d)", marginTop: 12 }}>{c.note}</div>
              </div>
            ))}
            <div className="cap" style={{ textAlign: "left", padding: 26, background: "var(--navy)", color: "#fff", borderColor: "var(--navy)" }}>
              <div className="icn" style={{ margin: "0 0 14px", background: "rgba(30,214,160,.15)", color: "var(--green)" }}>
                ＋
              </div>
              <h4 style={{ fontSize: 17, marginBottom: 10 }}>Need something else?</h4>
              <p style={{ fontSize: "12.5px", color: "#b7c9d6", marginBottom: 16 }}>
                Tell us your product and process constraints. We specify and qualify the right equipment within our group
                supply network — and take responsibility for the whole line.
              </p>
              <Link href="/contact/" className="btn btn-primary" style={{ padding: "9px 18px", fontSize: 12 }}>
                Talk to an Engineer
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "#fff" }}>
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

      <section className="cta-band" style={{ padding: "44px 0" }}>
        <div className="wrap">
          <h2>Let&apos;s design your line.</h2>
          <p>We&apos;ll match the right processes and equipment to your industry.</p>
          <Link href="/contact/" className="btn btn-primary">
            Talk to an Engineer
          </Link>
        </div>
      </section>
    </>
  );
}
