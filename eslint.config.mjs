import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    // Static export with unoptimized images: plain <img> through asset() is intended.
    rules: { "@next/next/no-img-element": "off" },
  },
  { ignores: ["node_modules/**", ".next/**", "out/**", ".screens/**", "next-env.d.ts"] },
];

export default config;
