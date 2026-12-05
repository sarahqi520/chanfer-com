"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/about/", label: "About" },
  { href: "/capabilities/", label: "Capabilities" },
  { href: "/group/", label: "Our Group" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <span className="mark" />
            <span>
              CHANFER<small>GROUP</small>
            </span>
          </Link>
          <button
            className="menu-toggle"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
          <ul className={`nav${open ? " open" : ""}`}>
            <li>
              <Link href="/about/" className={pathname === "/about/" ? "active" : ""} onClick={() => setOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <a href="/#industries" className="has-sub" onClick={() => setOpen(false)}>
                Industries <span className="caret">▾</span>
              </a>
              <ul className="dropdown">
                <li>
                  <a href="https://www.chanferpack.com/" target="_blank" rel="noopener">
                    Home &amp; Personal Care <span>Detergent, shampoo, dishwashing</span>
                  </a>
                </li>
                <li>
                  <a href="https://chanfercard.com/" target="_blank" rel="noopener">
                    Cards &amp; Board Games <span>Trading cards, collectibles</span>
                  </a>
                </li>
                <li>
                  <a href="/#industries">
                    Food &amp; Beverage <span>Coming soon</span>
                  </a>
                </li>
                <li>
                  <a href="/#industries">
                    Pharmaceutical <span>Coming soon</span>
                  </a>
                </li>
              </ul>
            </li>
            {navItems.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={pathname === item.href ? "active" : ""} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact/" className="cta" onClick={() => setOpen(false)}>
                Talk to an Engineer
              </Link>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
