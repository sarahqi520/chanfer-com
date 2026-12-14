"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { industries } from "@/lib/data";

const navItems = [
  { href: "/about/", label: "About" },
  { href: "/capabilities/", label: "Capabilities" },
  { href: "/credentials/", label: "Credentials" },
  { href: "/group/", label: "Our Group" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setIndustriesOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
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
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "×" : "☰"}
        </button>
        <nav className="nav-wrap" aria-label="Primary navigation">
        <ul id="primary-navigation" className={`nav${open ? " open" : ""}`}>
          <li>
            <Link
              href="/about/"
              className={pathname === "/about/" ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <button
              type="button"
              className={`nav-trigger has-sub${industriesOpen ? " open" : ""}`}
              aria-expanded={industriesOpen}
              aria-controls="industry-menu"
              onClick={() => setIndustriesOpen((v) => !v)}
            >
              Industries <span className="caret">▾</span>
            </button>
            <ul id="industry-menu" className={`dropdown${industriesOpen ? " is-open" : ""}`}>
              {industries.map((industry) => (
                <li key={industry.domain}>
                  {industry.live && industry.url ? (
                    <a
                      href={industry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${industry.title}, ${industry.domain} — opens in a new tab`}
                      onClick={() => { setOpen(false); setIndustriesOpen(false); }}
                    >
                      {industry.title} <span>{industry.domain}</span>
                    </a>
                  ) : (
                    <span>
                      {industry.title} <span className="badge-soon">Coming soon</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </li>
          {navItems.slice(1).map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={pathname === item.href ? "active" : ""}
                onClick={() => setOpen(false)}
              >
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
        </nav>
      </div>
    </header>
  );
}
