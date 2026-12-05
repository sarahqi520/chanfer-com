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
          <div className="identity-grid narrow-sm">
            <div className="entity sub">
              <span className="tag">TALK TO US</span>
              <h3>Direct contact</h3>
              <div className="cn">直接联系</div>
              <p className="contact-list">
                <b>Email</b> —{" "}
                <a href={`mailto:${GROUP.email}`}>
                  {GROUP.email}
                </a>
                <br />
                <b>Tel / WeChat</b> —{" "}
                <a href={`tel:${GROUP.telHref}`}>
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
              <p className="guide-list">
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
          <div className="info-panel mt-block">
            <h3>Our companies</h3>
            <p>
              <b>Guangzhou Chanfer Intelligent Equipment Co., Ltd</b> — subsidiary, international sales &amp; project
              integration (established 2025-04-30).
              <br />
              <b>Dongguan Chanfer Intelligent Packing Technology Co., Ltd</b> — parent company, manufacturing &amp; R&amp;D
              base (founded 2011-01-21).
            </p>
            <p className="fine">
              One group, one brand, one contract, one accountable partner. &nbsp;一个集团、一个品牌、一个合同主体、一个责任方。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
