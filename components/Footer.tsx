import Link from "next/link";
import { GROUP, industries } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <span className="mark" />
              <span>
                CHANFER<small>GROUP</small>
              </span>
            </Link>
            <p>{GROUP.claim}</p>
          </div>
          <div className="footer-col">
            <h4>Group</h4>
            <Link href="/about/">About CHANFER</Link>
            <Link href="/group/">Our Companies</Link>
            <Link href="/capabilities/">Capabilities</Link>
            <Link href="/credentials/">Credentials</Link>
            <Link href="/contact/">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Industries</h4>
            {industries.map((industry) =>
              industry.live && industry.url ? (
                <a
                  key={industry.domain}
                  href={industry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${industry.title} — opens in a new tab`}
                >
                  {industry.title}
                </a>
              ) : (
                <span key={industry.domain} className="cn">
                  {industry.title} · Coming soon
                </span>
              ),
            )}
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`tel:${GROUP.telHref}`}>{GROUP.tel}</a>
            <a href={`mailto:${GROUP.email}`}>{GROUP.email}</a>
            <a
              href="https://wa.me/8618718916678"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${GROUP.whatsapp} — opens in a new tab`}
            >
              WhatsApp {GROUP.whatsapp}
            </a>
            <span className="cn">Guangzhou · Dongguan, China</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 CHANFER Group. Dongguan Chanfer Intelligent Packing Technology Co., Ltd · Guangzhou Chanfer Intelligent Equipment Co., Ltd
          </span>
          <span>One group, one brand, one contract, one accountable partner.</span>
        </div>
      </div>
    </footer>
  );
}
