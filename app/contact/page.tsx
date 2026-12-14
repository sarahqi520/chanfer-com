/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import EnquiryMailto from "@/components/EnquiryMailto";
import { GROUP, entities } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Contact CHANFER Group — Talk to an Engineer" },
  description:
    "Tell us your product, target output and market. Get an industry-specific solution. Tel/WeChat +86 130 6098 5132, WhatsApp +86 187 1891 6678.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Talk to an Engineer — CHANFER Group",
    description: "Tell us your product, target output and market. We'll come back with an industry-specific solution.",
    url: "/contact/",
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact CHANFER Group",
  url: "https://chanfer.com/contact/",
  mainEntity: {
    "@type": "Organization",
    name: GROUP.name,
    email: GROUP.email,
    telephone: GROUP.tel,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: GROUP.tel,
    email: GROUP.email,
    contactType: "sales",
  },
};

const whatToTellUs = [
  "Your product and packaging format",
  "Target output (bottles / packs per hour)",
  "Your target market and compliance needs",
  "Whether you need a single machine or a full line",
];

export default function ContactPage() {
  return (
    <>
      <script
        id="contact-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <section className="page-hero page-hero--photo page-hero--contact" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory-floor-hero.webp" alt="CHANFER 东莞车间设备阵列实景" loading="eager" />
        </div>
        <div className="text-zone page-hero-text">
          <div className="wrap">
            <span className="eyebrow">Contact Us</span>
            <h1 id="page-h1">Let&apos;s talk about your line.</h1>
            <p>
              Tell us your product, target output and market — we&apos;ll come back with an industry-specific solution, not a
              generic quotation.
            </p>
            <p className="cn">告诉我们你的产品与产能目标，我们给出行业专属方案</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="identity-grid narrow-sm">
            <div className="entity sub">
              <span className="tag">TALK TO US</span>
              <h3>Direct contact</h3>
              <div className="cn">直接联系</div>
              <p className="contact-list">
                <b>Email</b> — <a href={`mailto:${GROUP.email}`}>{GROUP.email}</a>
                <br />
                <b>Tel / WeChat</b> — <a href={`tel:${GROUP.telHref}`}>{GROUP.tel}</a>
                <br />
                <b>WhatsApp</b> —{" "}
                <a
                  href="https://wa.me/8618718916678"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${GROUP.whatsapp} — opens in a new tab`}
                >
                  {GROUP.whatsapp}
                </a>
              </p>
              <div className="meta">One point of contact from enquiry to after-sales · 一个联系人对接到底</div>
            </div>
            <div className="entity">
              <span className="tag">WHAT TO TELL US</span>
              <h3>Help us understand your project</h3>
              <div className="cn">告诉我们这些信息，回复更快</div>
              <p className="guide-list">
                {whatToTellUs.map((line) => (
                  <span key={line} className="guide-line">· {line}<br /></span>
                ))}
              </p>
              <div className="meta">We&apos;ll respond with an industry-specific solution.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap narrow">
          <EnquiryMailto />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="info-panel">
            <h3>Our companies</h3>
            <p>
              {entities.map((entity) => (
                <span key={entity.name}>
                  <b>{entity.name}</b> — {entity.sub ? "subsidiary, international sales & project integration" : "parent company, manufacturing & R&D base"} ({entity.sub ? "established" : "founded"} {entity.foundingDate}).
                  <br />
                </span>
              ))}
            </p>
            <p className="fine">Two entities under one brand. Dongguan builds; Guangzhou is your point of contact.</p>
          </div>
        </div>
      </section>
    </>
  );
}
