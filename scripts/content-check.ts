/* Validates content/*.json against content/schema.ts rules. Run: npm run content:check */
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { validateContent } from "../content/schema.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const names = ["site", "commerce", "collections", "products", "pages"] as const;
const data: Record<string, unknown> = {};
const parseErrors: string[] = [];
for (const n of names) {
  const file = join(root, "content", `${n}.json`);
  try {
    data[n] = JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    parseErrors.push(`content/${n}.json: ${(e as Error).message}`);
  }
}

const errors = parseErrors.length
  ? parseErrors
  : validateContent(
      { site: data.site, commerce: data.commerce, collections: data.collections, products: data.products, pages: data.pages },
      (p) => existsSync(join(root, "public", decodeURIComponent(p.split(/[?#]/)[0]))),
    );

if (errors.length) {
  console.error(`content:check failed with ${errors.length} problem(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
const products = data.products as unknown[];
const collections = data.collections as unknown[];
console.log(`content:check passed (${products.length} products, ${collections.length} collections, 5 files).`);
