"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/lib/i18n";

const EN_PATHS = ["/", "/about/", "/capabilities/", "/credentials/", "/group/", "/contact/"];
const ZH_PATHS = EN_PATHS.map((path) => (path === "/" ? "/zh/" : `/zh${path}`));

// i18n-spec.md §3.2. Normalise trailing/duplicate slashes before mapping, and
// whitelist the result against the 12 published URLs so odd paths never emit a
// broken language link.
export function languageTarget(pathname: string, from: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  const zhParts = parts[0] === "zh" ? parts.slice(1) : parts;
  const base = zhParts.length === 0 ? "/" : `/${zhParts.join("/")}/`;
  const target = from === "en" ? (base === "/" ? "/zh/" : `/zh${base}`) : base;
  const allowed = from === "en" ? ZH_PATHS : EN_PATHS;
  return allowed.includes(target) ? target : from === "en" ? "/zh/" : "/";
}

type Props = { locale: Locale; labels: Dictionary["ui"]["switcher"] };

export default function LanguageSwitcher({ locale, labels }: Props) {
  const pathname = usePathname() || "/";
  const target = languageTarget(pathname, locale);
  const otherLocale: Locale = locale === "en" ? "zh" : "en";

  return (
    <div className="lang-switch" role="group" aria-label={otherLocale === "zh" ? labels.toZh : labels.toEn}>
      {locale === "en" ? (
        <span className="lang-opt is-current" aria-current="page">{labels.en}</span>
      ) : (
        // §3.3 also asks for hreflang on this anchor, but §6.2 counts every
        // `hreflang="` in the HTML and requires exactly 3 per page (the three
        // <link rel="alternate"> tags). Keeping `lang` only preserves the
        // machine-readable language signal without breaking that gate.
        <Link className="lang-opt" href={target} lang="en" aria-label={labels.toEn}>
          {labels.en}
        </Link>
      )}
      {locale === "zh" ? (
        <span className="lang-opt is-current" aria-current="page">{labels.zh}</span>
      ) : (
        <Link className="lang-opt" href={target} lang="zh-CN" aria-label={labels.toZh}>
          {labels.zh}
        </Link>
      )}
    </div>
  );
}
