import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

// Next.js 16 ships native ESLint 9 flat configs; no FlatCompat wrapper needed.
const config = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "node_modules/**",
      "next-env.d.ts",
      ".preview-shots/**",
      "qa-v2/**",
      "qa-v14/**",
      "_build_archive/**",
      "out_stale*/**",
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypeScript,
];

export default config;
