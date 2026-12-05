import type { Metadata } from "next";
import Script from "next/script";
import { GROUP } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact CHANFER Group",
  description:
    "Contact CHANFER Group about your packaging line. One group, one contract, one accountable partner. Tel/WeChat +86 130 6098 5132, WhatsApp +86 187 1891 6678.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact CHANFER Group",
    description: "Tell us your product and target output — we'll come back with an industry-specific solution.",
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
    name: "CHANFER Group",
    telephone: "+86-130-6098-5132",
    email: "sarah@gzchanfer.com",
  },
};

export default function ContactPage() {
  return (
    <>
      <Script id="contact-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(contactSchema)}
      </Script>

      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Contact Us</span>
          <h1>Let&apos;s talk about your line.</h1>
          <p>
            Tell us your product, target output and market — we&apos;ll come back with an industry-specific solution, not a
            generic quotation.
          </p>
          <p className="cn">告诉我们你的产品与产能目标，我们给出行业专属方案</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="identity-grid" style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="entity" style={{ borderTopColor: "var(--green)" }}>
              <span className="tag">TALK TO US</span>
              <h3>Direct contact</h3>
              <div className="cn">直接联系</div>
              <p style={{ lineHeight: 2.1 }}>
                <b>Email</b> —{" "}
                <a href={`mailto:${GROUP.email}`} style={{ color: "var(--green-d)" }}>
                  {GROUP.email}
                </a>
                <br />
                <b>Tel / WeChat</b> —{" "}
                <a href={`tel:${GROUP.telHref}`} style={{ color: "var(--green-d)" }}>
                  {GROUP.tel}
                </a>
                <br />
                <b>WhatsApp</b> — {GROUP.whatsapp}
              </p>
              <div className="meta">One point of contact from enquiry to after-sales · 一个联系人对接到底</div>
            </div>
            <div className="entity">
              <span className="tag">WHAT TO TELL US</span>
              <h3>Help us understand your project</h3>
              <div className="cn">告诉我们这些信息，回复更快</div>
              <p style={{ lineHeight: 2 }}>
                · Your product and packaging format
                <br />
                · Target output (bottles / packs per hour)
                <br />
                · Your target market and compliance needs
                <br />· Whether you need a single machine or a full line
              </p>
              <div className="meta">We&apos;ll respond with an industry-specific solution.</div>
            </div>
          </div>
          <div
            style={{
              maxWidth: 900,
              margin: "26px auto 0",
              background: "#fff",
              border: "1px solid var(--line)",
              borderRadius: 14,
              padding: "26px 30px",
              boxShadow: "var(--shadow)",
            }}
          >
            <h3 style={{ fontSize: 17, marginBottom: 12 }}>Our companies</h3>
            <p style={{ fontSize: "13.5px", color: "#4b5a6d", lineHeight: 1.9 }}>
              <b>Guangzhou Chanfer Intelligent Equipment Co., Ltd</b> — subsidiary, international sales &amp; project
              integration (established 2025-04-30).
              <br />
              <b>Dongguan Chanfer Intelligent Packing Technology Co., Ltd</b> — parent company, manufacturing &amp; R&amp;D
              base (founded 2011-01-21).
            </p>
            <p style={{ fontSize: 12, color: "var(--sub)", marginTop: 10 }}>
              One group, one brand, one contract, one accountable partner. &nbsp;一个集团、一个品牌、一个合同主体、一个责任方。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
