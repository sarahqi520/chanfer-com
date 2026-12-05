import Link from "next/link";
import { GROUP } from "@/lib/data";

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
            <p>A manufacturing-backed packaging solutions group. We don&apos;t just sell machines — we understand your industry.</p>
          </div>
          <div className="footer-col">
            <h4>Group</h4>
            <Link href="/about/">About CHANFER</Link>
            <Link href="/group/">Our Companies</Link>
            <Link href="/capabilities/">Capabilities</Link>
            <Link href="/contact/">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Industries</h4>
            <a href="https://www.chanferpack.com/" target="_blank" rel="noopener">
              Home &amp; Personal Care
            </a>
            <a href="https://chanfercard.com/" target="_blank" rel="noopener">
              Cards &amp; Board Games
            </a>
            <a href="/#industries">Pharmaceutical</a>
            <a href="/#industries">Food &amp; Beverage</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`tel:${GROUP.telHref}`}>{GROUP.tel}</a>
            <a href={`mailto:${GROUP.email}`}>{GROUP.email}</a>
            <span className="cn">WhatsApp: {GROUP.whatsapp}</span>
            <span className="cn">Guangzhou · Dongguan, China</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 CHANFER Group. Dongguan Chanfer Intelligent Packing Technology Co., Ltd · Guangzhou Chanfer Intelligent Equipment Co., Ltd
          </span>
          <span>We don&apos;t just sell machines. We understand your industry.</span>
        </div>
      </div>
    </footer>
  );
}
