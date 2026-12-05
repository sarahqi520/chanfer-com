/**
 * CHANFER — process icon set
 * Unified 24px linear stroke icons. Replaces the legacy Unicode glyphs
 * (◉ ◎ ▣ ▤ ◈ ＋) used across the site, without changing any content.
 * `glyph` accepts the legacy character so existing data can pass through.
 */

type IconProps = { glyph?: string; className?: string; size?: number };

const base = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function Filling() {
  return (
    <svg {...base}>
      <path d="M9 3h6" />
      <path d="M10 3v5.2a4 4 0 0 1-1.2 2.86L6 13.8A3 3 0 0 0 5 16v2a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-2a3 3 0 0 0-1-2.2l-2.8-2.74A4 4 0 0 1 14 8.2V3" />
      <path d="M5 14h14" />
      <path d="M9.5 17.5h5" />
    </svg>
  );
}

function Capping() {
  return (
    <svg {...base}>
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <rect x="6.5" y="10" width="11" height="4.5" rx="1.4" />
      <path d="M8 14.5v3.5a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3v-3.5" />
      <path d="M9 12h6" />
    </svg>
  );
}

function Labelling() {
  return (
    <svg {...base}>
      <rect x="4" y="6" width="16" height="12" rx="2.4" />
      <path d="M8 6v12" />
      <path d="M11 10h5" />
      <path d="M11 13h3" />
      <path d="M20 9.5h1.5v5H20" />
    </svg>
  );
}

function EndOfLine() {
  return (
    <svg {...base}>
      <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z" />
      <path d="M3 7.5 12 12l9-4.5" />
      <path d="M12 12v9" />
      <path d="M7.5 5.25 16.5 9.75" />
    </svg>
  );
}

function Inspection() {
  return (
    <svg {...base}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.2 15.2 4.3 4.3" />
      <path d="m7.8 10.6 1.9 1.9 3.6-3.8" />
    </svg>
  );
}

function Plus() {
  return (
    <svg {...base}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg {...base}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const byGlyph: Record<string, () => React.ReactElement> = {
  "◉": Filling,
  "◎": Capping,
  "▣": Labelling,
  "▤": EndOfLine,
  "◈": Inspection,
  "＋": Plus,
  "+": Plus,
  "→": Arrow,
};

export default function ProcessIcon({ glyph, className, size }: IconProps) {
  const Cmp = (glyph && byGlyph[glyph]) || Filling;
  return (
    <span className={`icon-svg${className ? ` ${className}` : ""}`} style={size ? { width: size, height: size } : undefined}>
      <Cmp />
    </span>
  );
}
