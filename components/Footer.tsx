import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { GROUP, industries } from "@/lib/data";
import { zhData } from "@/lib/data.zh";
import { fill, localHref, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { locale: Locale; ui: Dictionary["ui"] };

export default function Footer({ locale, ui }: Props) {
  const zh = locale === "zh";
  const industryMirror = zhData.industries as Record<string, { title: string; cn: string }>;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={localHref(locale, "/")} className="brand">
              <span className="mark" />
              <span>
                {ui.nav.brandMain}<small>{zh ? "集团" : "GROUP"}</small>
              </span>
            </Link>
            <p>{ui.claim}</p>
          </div>
          <div className="footer-col">
            <h4>{ui.footer.groups[0]}</h4>
            <Link href={localHref(locale, "/about/")}>{ui.footer.links.about}</Link>
            <Link href={localHref(locale, "/group/")}>{ui.footer.links.group}</Link>
            <Link href={localHref(locale, "/capabilities/")}>{ui.footer.links.capabilities}</Link>
            <Link href={localHref(locale, "/credentials/")}>{ui.footer.links.credentials}</Link>
            <Link href={localHref(locale, "/contact/")}>{ui.footer.links.contact}</Link>
          </div>
          <div className="footer-col">
            <h4>{ui.footer.groups[1]}</h4>
            {industries.map((industry) => {
              const name = zh ? industryMirror[industry.domain].title : industry.title;
              return industry.live && industry.url ? (
                <a
                  key={industry.domain}
                  href={industry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fill(ui.footer.industryNewTab, { name })}
                >
                  {name}
                </a>
              ) : (
                <span key={industry.domain} className="cn">
                  {name} · {ui.nav.statusPlanned}
                </span>
              );
            })}
          </div>
          <div className="footer-col">
            <h4>{ui.footer.groups[2]}</h4>
            <a href={`tel:${GROUP.telHref}`}>{GROUP.tel}</a>
            <a href={`mailto:${GROUP.email}`}>{GROUP.email}</a>
            <a
              href="https://wa.me/8618718916678"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fill(ui.footer.whatsappAria, { whatsapp: GROUP.whatsapp })}
            >
              WhatsApp {GROUP.whatsapp}
            </a>
            <span className="cn">{ui.footer.location}</span>
          </div>
        </div>
        <div className="footer-lang">
          <LanguageSwitcher locale={locale} labels={ui.switcher} />
        </div>
        <div className="footer-bottom">
          <span>{ui.footer.copyright}</span>
          <span>{ui.footer.responsibility}</span>
        </div>
      </div>
    </footer>
  );
}
