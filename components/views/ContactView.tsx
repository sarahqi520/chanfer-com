/* eslint-disable @next/next/no-img-element */
import EnquiryMailto from "@/components/EnquiryMailto";
import { GROUP, entities } from "@/lib/data";
import { fill, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { t: Dictionary["contact"]; ui: Dictionary["ui"]; locale: Locale };

function contactSchema(locale: Locale) {
  const zh = locale === "zh";
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: zh ? "联系长发集团" : "Contact CHANFER Group",
    url: zh ? "https://chanfer.com/zh/contact/" : "https://chanfer.com/contact/",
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
}

// Dictionary lines may mark the company name with <b>; render it as an element,
// never as raw markup.
function CompanyLine({ line }: { line: string }) {
  const chunks = line.split("<b>");
  if (chunks.length === 1) return <span>{line}<br /></span>;
  const [before, rest] = [chunks[0], chunks.slice(1).join("<b>")];
  const [bold, after] = rest.split("</b>");
  return (
    <span>
      {before}<b>{bold}</b>{after ?? ""}
      <br />
    </span>
  );
}

export default function ContactView({ t, ui, locale }: Props) {
  const vars = {
    dgName: entities[0].name,
    gzName: entities[1].name,
    dgDate: entities[0].foundingDate,
    gzDate: entities[1].foundingDate,
  };

  return (
    <>
      <script
        id="contact-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema(locale)) }}
      />

      <section className="page-hero page-hero--photo page-hero--contact" aria-labelledby="page-h1">
        <div className="photo-band page-hero-band">
          <img src="/images/factory-floor-hero.webp" alt={t.hero.alt} loading="eager" />
        </div>
        <div className="text-zone page-hero-text">
          <div className="wrap">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1 id="page-h1">{t.hero.h1}</h1>
            <p>{t.hero.lead}</p>
            <p className="cn">{t.hero.cn}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="identity-grid narrow-sm">
            <div className="entity sub">
              <span className="tag">{t.directContact.tag}</span>
              <h3>{t.directContact.h3}</h3>
              <div className="cn">{t.directContact.cn}</div>
              <p className="contact-list">
                <b>{t.directContact.labels.email}</b> — <a href={`mailto:${GROUP.email}`}>{GROUP.email}</a>
                <br />
                <b>{t.directContact.labels.tel}</b> — <a href={`tel:${GROUP.telHref}`}>{GROUP.tel}</a>
                <br />
                <b>{t.directContact.labels.whatsapp}</b> —{" "}
                <a
                  href="https://wa.me/8618718916678"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fill(t.directContact.whatsappAria, { whatsapp: GROUP.whatsapp })}
                >
                  {GROUP.whatsapp}
                </a>
              </p>
              <div className="meta">{t.directContact.note}</div>
            </div>
            <div className="entity">
              <span className="tag">{t.whatToTellUs.tag}</span>
              <h3>{t.whatToTellUs.h3}</h3>
              <div className="cn">{t.whatToTellUs.cn}</div>
              <p className="guide-list">
                {t.whatToTellUs.items.map((line) => (
                  <span key={line} className="guide-line">· {line}<br /></span>
                ))}
              </p>
              <div className="meta">{t.whatToTellUs.note}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="wrap narrow">
          <EnquiryMailto locale={locale} ui={ui.enquiry} />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="info-panel">
            <h3>{t.companies.h3}</h3>
            <p>
              {t.companies.lines.map((line, i) => (
                <CompanyLine key={i} line={fill(line, vars)} />
              ))}
            </p>
            <p className="fine">{t.companies.fine}</p>
          </div>
        </div>
      </section>
    </>
  );
}
