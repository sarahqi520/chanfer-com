"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { industries } from "@/lib/data";
import { zhData } from "@/lib/data.zh";
import { fill, localHref, withoutArrow, type Dictionary, type Locale } from "@/lib/i18n";

type Props = { locale: Locale; ui: Dictionary["ui"] };

export default function Header({ locale, ui }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const zh = locale === "zh";
  const industryMirror = zhData.industries as Record<string, { title: string; cn: string }>;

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

  const navItems = [
    { path: "/capabilities/", label: ui.nav.capabilities },
    { path: "/credentials/", label: ui.nav.credentials },
    { path: "/group/", label: ui.nav.group },
    { path: "/contact/", label: ui.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href={localHref(locale, "/")} className="brand" onClick={() => setOpen(false)}>
          <span className="mark" />
          <span>
            {ui.nav.brandMain ?? "CHANFER"}<small>{zh ? "集团" : "GROUP"}</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? ui.nav.aria.menuClose : ui.nav.aria.menuOpen}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "×" : "☰"}
        </button>
        <nav className="nav-wrap" aria-label={ui.nav.aria.primary}>
        <ul id="primary-navigation" className={`nav${open ? " open" : ""}`}>
          <li>
            <Link
              href={localHref(locale, "/about/")}
              className={pathname === localHref(locale, "/about/") ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {ui.nav.about}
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
              {ui.nav.industries} <span className="caret">▾</span>
            </button>
            <ul id="industry-menu" className={`dropdown${industriesOpen ? " is-open" : ""}`}>
              {industries.map((industry) => {
                const name = zh ? industryMirror[industry.domain].title : industry.title;
                return (
                  <li key={industry.domain}>
                    {industry.live && industry.url ? (
                      <a
                        href={industry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={fill(ui.nav.industryNewTab, { name, domain: industry.domain })}
                        onClick={() => { setOpen(false); setIndustriesOpen(false); }}
                      >
                        {name} <span>{industry.domain}</span>
                      </a>
                    ) : (
                      <span>
                        {name} <span className="badge-soon">{ui.nav.statusPlanned}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                href={localHref(locale, item.path)}
                className={pathname === localHref(locale, item.path) ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="nav-lang">
            <LanguageSwitcher locale={locale} labels={ui.switcher} />
          </li>
          <li>
            <Link href={localHref(locale, "/contact/")} className="cta" onClick={() => setOpen(false)}>
              {withoutArrow(ui.nav.cta)}
            </Link>
          </li>
        </ul>
        </nav>
      </div>
    </header>
  );
}
