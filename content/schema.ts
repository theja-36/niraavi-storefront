/**
 * Content schema for the store kit.
 *
 * The Build Studio generates the JSON files in this folder from its database.
 * Types describe the shape; `validateContent()` enforces the rules that types
 * cannot express (unique slugs, references, contrast, currency consistency).
 *
 * This file must stay "erasable" TypeScript (no enums, no namespaces) because
 * `npm run content:check` runs it directly with Node's type stripping.
 */

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

export type Link = { label: string; href: string };
export type Image = { src: string; alt: string };

export const FONT_PRESETS = ["editorial", "classic", "modern", "minimal"] as const;
export type FontPreset = (typeof FONT_PRESETS)[number];

export const RADIUS_PRESETS = ["none", "sm", "md", "lg"] as const;
export type RadiusPreset = (typeof RADIUS_PRESETS)[number];

export const BENEFIT_ICONS = [
  "truck",
  "returns",
  "card",
  "leaf",
  "gift",
  "shield",
  "clock",
  "heart",
  "sparkle",
  "recycle",
] as const;
export type BenefitIcon = (typeof BENEFIT_ICONS)[number];

/* ------------------------------------------------------------------ */
/* site.json                                                           */
/* ------------------------------------------------------------------ */

export type BrandColors = {
  /** Buttons, links, key accents. Must reach 4.5:1 against `background`. */
  primary: string;
  /** Text on `primary` buttons. Must reach 4.5:1 against `primary`. */
  primaryForeground: string;
  /** Sale prices, badges. Must reach 4.5:1 against `background`. */
  accent: string;
  /** Page background. */
  background: string;
  /** Body text. Must reach 4.5:1 against `background` and `surface`. */
  foreground: string;
  /** Cards, image wells, alternate sections. */
  surface: string;
  /** Secondary text. Must reach 4.5:1 against `background`. */
  muted: string;
  /** Hairlines and input borders. */
  border: string;
};

export type HeroSlide = {
  eyebrow?: string;
  title: string;
  body: string;
  image: Image;
  cta: Link;
  secondaryCta?: Link;
};

export type Testimonial = { quote: string; name: string; detail?: string; rating?: number };

export type SiteContent = {
  /** Demo sites show a slim note and never take orders or messages. */
  demo: boolean;
  demoNote: string;
  brand: {
    name: string;
    tagline: string;
    /** Optional logo image; when absent the brand name is set as a wordmark. */
    logo?: string;
    favicon: string;
    colors: BrandColors;
    font: FontPreset;
    radius: RadiusPreset;
  };
  seo: {
    title: string;
    description: string;
    /** Public root URL of the site, including any sub-path, no trailing slash. */
    url: string;
    ogImage: string;
    /** BCP 47 language tag for <html lang>. */
    lang: string;
  };
  announcement?: { text: string; href?: string };
  navigation: Link[];
  home: {
    hero: { slides: HeroSlide[] };
    featuredCollections?: { title: string; subtitle?: string; collections: string[] };
    bestsellers?: { title: string; subtitle?: string; products: string[]; cta?: Link };
    benefits?: { icon: BenefitIcon; title: string; body: string }[];
    story?: { eyebrow?: string; title: string; body: string[]; image: Image; cta?: Link };
    testimonials?: { title: string; items: Testimonial[] };
    gallery?: { title: string; subtitle?: string; images: Image[] };
    newsletter?: {
      title: string;
      body: string;
      placeholder: string;
      buttonLabel: string;
      /** Form POST target (e.g. a mailing-list provider endpoint). */
      action?: string;
      /** Used when there is no `action`: the button opens a mail to this address. */
      mailto?: string;
      successMessage?: string;
      demoMessage: string;
    };
    faq?: { title: string; items: { q: string; a: string }[] };
  };
  footer: {
    blurb: string;
    columns: { title: string; links: Link[] }[];
    social?: Link[];
    /** Payment methods accepted by the real checkout, shown as text chips. */
    payments?: string[];
    copyright: string;
  };
  contact: {
    title: string;
    intro: string;
    email: string;
    phone?: string;
    address?: string[];
    hours?: string[];
    /** Form POST target; when absent the form opens a mail to `email`. */
    formAction?: string;
    demoMessage: string;
  };
  legalLinks: Link[];
  /** Optional overrides for interface wording (see lib/labels.ts for keys). */
  labels?: Record<string, string>;
};

/* ------------------------------------------------------------------ */
/* commerce.json                                                       */
/* ------------------------------------------------------------------ */

export type CommerceContent = {
  /** ISO 4217 code; every product must use it. */
  currency: string;
  /** BCP 47 locale for Intl number formatting, e.g. en-IN, en-GB, en-US. */
  locale: string;
  checkout: {
    /** "tk": Theja's Kingdom's own cart and checkout through the store API (Store UI from GitHub); needs `storeApi`. */
    mode: "demo" | "external" | "tk";
    buttonLabel: string;
    /** mode "tk": the store API of the shop, e.g. "/api/store/<shop address>/" (same origin as the site). */
    storeApi?: string;
    /** Shown instead of checking out when mode is "demo". */
    demoMessage: string;
    /** External product page. Tokens: {id} product id, {variant} variant id, {qty}, {slug}. */
    productUrlTemplate?: string;
    /** Optional external cart URL. Token: {items} = "id:variant:qty" joined by commas. */
    cartUrlTemplate?: string;
    /** Shown under the checkout button. */
    note?: string;
  };
  shipping: {
    /** Order subtotal (major units) for free shipping; 0 disables the progress bar. */
    freeThreshold: number;
    /** Tokens: {amount}. */
    progressMessage: string;
    unlockedMessage: string;
    summary: string;
  };
  /** Stock at or below this shows "Only N left". */
  lowStockThreshold: number;
  taxNote?: string;
};

/* ------------------------------------------------------------------ */
/* collections.json / products.json                                    */
/* ------------------------------------------------------------------ */

export type Collection = {
  slug: string;
  title: string;
  description: string;
  image: Image;
};

export type Variant = {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
};

export type Review = {
  name: string;
  rating: number;
  title: string;
  body: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  /** Major units (12.5 = £12.50). With variants, the default variant's price. */
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: Image[];
  collections: string[];
  badges: string[];
  description: string;
  sections: { title: string; body: string }[];
  /** Label for the variant picker, e.g. "Size" or "Colour". */
  variantLabel?: string;
  variants: Variant[];
  /** Used when the product has no variants. */
  stock: number;
  reviews: Review[];
};

/* ------------------------------------------------------------------ */
/* pages.json                                                          */
/* ------------------------------------------------------------------ */

export type PageSection = { heading?: string; paragraphs: string[]; image?: Image };

export type PagesContent = {
  about: { title: string; intro: string; image: Image; sections: PageSection[]; cta?: Link };
  policies: { slug: string; title: string; updated: string; summary: string; sections: PageSection[] }[];
  notFound: { title: string; body: string; cta: Link };
};

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

export type AllContent = {
  site: unknown;
  commerce: unknown;
  collections: unknown;
  products: unknown;
  pages: unknown;
};

type Obj = Record<string, unknown>;

class Checker {
  errors: string[] = [];
  fail(path: string, msg: string) {
    this.errors.push(`${path}: ${msg}`);
  }
  obj(v: unknown, path: string): Obj {
    if (typeof v !== "object" || v === null || Array.isArray(v)) {
      this.fail(path, "must be an object");
      return {};
    }
    return v as Obj;
  }
  arr(v: unknown, path: string, min = 0): unknown[] {
    if (!Array.isArray(v)) {
      this.fail(path, "must be an array");
      return [];
    }
    if (v.length < min) this.fail(path, `needs at least ${min} item(s)`);
    return v;
  }
  str(v: unknown, path: string, opts: { optional?: boolean; allowEmpty?: boolean } = {}): string {
    if (v === undefined && opts.optional) return "";
    if (typeof v !== "string") {
      this.fail(path, "must be a string");
      return "";
    }
    if (!opts.allowEmpty && v.trim() === "") this.fail(path, "must not be empty");
    if (/lorem ipsum/i.test(v)) this.fail(path, "contains placeholder lorem ipsum");
    return v;
  }
  num(v: unknown, path: string, opts: { optional?: boolean; min?: number; max?: number; int?: boolean } = {}): number {
    if (v === undefined && opts.optional) return NaN;
    if (typeof v !== "number" || !Number.isFinite(v)) {
      this.fail(path, "must be a number");
      return NaN;
    }
    if (opts.min !== undefined && v < opts.min) this.fail(path, `must be >= ${opts.min}`);
    if (opts.max !== undefined && v > opts.max) this.fail(path, `must be <= ${opts.max}`);
    if (opts.int && !Number.isInteger(v)) this.fail(path, "must be a whole number");
    return v;
  }
  bool(v: unknown, path: string): boolean {
    if (typeof v !== "boolean") this.fail(path, "must be true or false");
    return v === true;
  }
  oneOf<T extends string>(v: unknown, list: readonly T[], path: string): T {
    if (typeof v !== "string" || !(list as readonly string[]).includes(v)) {
      this.fail(path, `must be one of: ${list.join(", ")}`);
    }
    return v as T;
  }
  color(v: unknown, path: string): string {
    const s = this.str(v, path);
    if (s && !/^#[0-9a-fA-F]{6}$/.test(s)) this.fail(path, "must be a 6-digit hex colour like #1f2a24");
    return s;
  }
  /** Local path under public/ (starts with "/") or a safe internal link. */
  localPath(v: unknown, path: string): string {
    const s = this.str(v, path);
    if (s && !s.startsWith("/")) this.fail(path, `must be a local path starting with "/" (got "${s}")`);
    if (s.startsWith("//")) this.fail(path, "must not be protocol-relative");
    return s;
  }
  href(v: unknown, path: string): string {
    const s = this.str(v, path);
    if (s && !(s.startsWith("/") || s.startsWith("#") || /^(https?:|mailto:|tel:)/.test(s))) {
      this.fail(path, `must start with "/", "#", https:, mailto: or tel: (got "${s}")`);
    }
    return s;
  }
  link(v: unknown, path: string): Link {
    const o = this.obj(v, path);
    return { label: this.str(o.label, `${path}.label`), href: this.href(o.href, `${path}.href`) };
  }
  image(v: unknown, path: string): Image {
    const o = this.obj(v, path);
    return { src: this.localPath(o.src, `${path}.src`), alt: this.str(o.alt, `${path}.alt`, { allowEmpty: true }) };
  }
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Validates all content. Returns a list of human-readable errors (empty = valid).
 * `fileExists` lets the caller check that referenced public/ files exist.
 */
export function validateContent(all: AllContent, fileExists?: (publicPath: string) => boolean): string[] {
  const c = new Checker();
  const files: string[] = [];
  const img = (v: unknown, path: string) => {
    const i = c.image(v, path);
    if (i.src) files.push(`${path} -> ${i.src}`);
    return i;
  };

  /* ---------------- commerce ---------------- */
  const commerce = c.obj(all.commerce, "commerce");
  const currency = c.str(commerce.currency, "commerce.currency");
  if (currency && !/^[A-Z]{3}$/.test(currency)) c.fail("commerce.currency", "must be an ISO 4217 code like GBP");
  const locale = c.str(commerce.locale, "commerce.locale");
  try {
    if (currency && locale) new Intl.NumberFormat(locale, { style: "currency", currency }).format(1);
  } catch {
    c.fail("commerce", `Intl cannot format currency "${currency}" for locale "${locale}"`);
  }
  const checkout = c.obj(commerce.checkout, "commerce.checkout");
  const mode = c.oneOf(checkout.mode, ["demo", "external", "tk"] as const, "commerce.checkout.mode");
  const storeApi = c.str(checkout.storeApi, "commerce.checkout.storeApi", { optional: true, allowEmpty: true });
  if (mode === "tk" && !/^\/api\/store\/[a-z0-9][a-z0-9-]{1,40}\/$/.test(storeApi ?? "")) {
    c.fail("commerce.checkout.storeApi", 'must be "/api/store/<shop address>/" when mode is "tk"');
  }
  c.str(checkout.buttonLabel, "commerce.checkout.buttonLabel");
  c.str(checkout.demoMessage, "commerce.checkout.demoMessage");
  c.str(checkout.note, "commerce.checkout.note", { optional: true });
  const tpl = c.str(checkout.productUrlTemplate, "commerce.checkout.productUrlTemplate", { optional: true, allowEmpty: true });
  const cartTpl = c.str(checkout.cartUrlTemplate, "commerce.checkout.cartUrlTemplate", { optional: true, allowEmpty: true });
  if (mode === "external") {
    if (!tpl) c.fail("commerce.checkout.productUrlTemplate", 'is required when mode is "external"');
    else if (!/^https:\/\//.test(tpl) || !tpl.includes("{id}")) {
      c.fail("commerce.checkout.productUrlTemplate", 'must be an https:// URL containing "{id}"');
    }
    if (cartTpl && (!/^https:\/\//.test(cartTpl) || !cartTpl.includes("{items}"))) {
      c.fail("commerce.checkout.cartUrlTemplate", 'must be an https:// URL containing "{items}"');
    }
  }
  const shipping = c.obj(commerce.shipping, "commerce.shipping");
  c.num(shipping.freeThreshold, "commerce.shipping.freeThreshold", { min: 0 });
  const pm = c.str(shipping.progressMessage, "commerce.shipping.progressMessage");
  if (pm && !pm.includes("{amount}")) c.fail("commerce.shipping.progressMessage", 'must contain "{amount}"');
  c.str(shipping.unlockedMessage, "commerce.shipping.unlockedMessage");
  c.str(shipping.summary, "commerce.shipping.summary");
  c.num(commerce.lowStockThreshold, "commerce.lowStockThreshold", { min: 0, int: true });
  c.str(commerce.taxNote, "commerce.taxNote", { optional: true });

  /* ---------------- collections ---------------- */
  const collections = c.arr(all.collections, "collections", 0);   // a new store may have no collection yet
  const collectionSlugs = new Set<string>();
  collections.forEach((raw, i) => {
    const p = `collections[${i}]`;
    const o = c.obj(raw, p);
    const slug = c.str(o.slug, `${p}.slug`);
    if (slug && !SLUG.test(slug)) c.fail(`${p}.slug`, "must be lowercase-kebab-case");
    if (slug === "all") c.fail(`${p}.slug`, '"all" is reserved for the all-products page');
    if (collectionSlugs.has(slug)) c.fail(`${p}.slug`, `duplicate slug "${slug}"`);
    collectionSlugs.add(slug);
    c.str(o.title, `${p}.title`);
    c.str(o.description, `${p}.description`);
    img(o.image, `${p}.image`);
  });

  /* ---------------- products ---------------- */
  const products = c.arr(all.products, "products", 0);   // a new store may have no listed product yet ("coming soon")
  const productSlugs = new Set<string>();
  const productIds = new Set<string>();
  products.forEach((raw, i) => {
    const o = c.obj(raw, `products[${i}]`);
    const p = `products[${i}] (${typeof o.slug === "string" ? o.slug : "?"})`;
    const id = c.str(o.id, `${p}.id`);
    if (productIds.has(id)) c.fail(`${p}.id`, `duplicate id "${id}"`);
    productIds.add(id);
    const slug = c.str(o.slug, `${p}.slug`);
    if (slug && !SLUG.test(slug)) c.fail(`${p}.slug`, "must be lowercase-kebab-case");
    if (productSlugs.has(slug)) c.fail(`${p}.slug`, `duplicate slug "${slug}"`);
    productSlugs.add(slug);
    c.str(o.name, `${p}.name`);
    c.str(o.subtitle, `${p}.subtitle`);
    const price = c.num(o.price, `${p}.price`, { min: 0 });
    const cap = c.num(o.compareAtPrice, `${p}.compareAtPrice`, { optional: true, min: 0 });
    if (!Number.isNaN(cap) && cap <= price) c.fail(`${p}.compareAtPrice`, "must be higher than price (or be omitted)");
    const cur = c.str(o.currency, `${p}.currency`);
    if (cur && currency && cur !== currency) c.fail(`${p}.currency`, `is "${cur}" but commerce.currency is "${currency}"`);
    c.arr(o.images, `${p}.images`, 1).forEach((im, j) => img(im, `${p}.images[${j}]`));
    c.arr(o.collections, `${p}.collections`).forEach((s, j) => {
      const sv = c.str(s, `${p}.collections[${j}]`);
      if (sv && !collectionSlugs.has(sv)) c.fail(`${p}.collections[${j}]`, `unknown collection "${sv}"`);
    });
    c.arr(o.badges, `${p}.badges`).forEach((b, j) => c.str(b, `${p}.badges[${j}]`));
    c.str(o.description, `${p}.description`);
    c.arr(o.sections, `${p}.sections`).forEach((s, j) => {
      const so = c.obj(s, `${p}.sections[${j}]`);
      c.str(so.title, `${p}.sections[${j}].title`);
      c.str(so.body, `${p}.sections[${j}].body`);
    });
    c.str(o.variantLabel, `${p}.variantLabel`, { optional: true });
    const variantIds = new Set<string>();
    const variants = c.arr(o.variants, `${p}.variants`);
    variants.forEach((v, j) => {
      const vp = `${p}.variants[${j}]`;
      const vo = c.obj(v, vp);
      const vid = c.str(vo.id, `${vp}.id`);
      if (variantIds.has(vid)) c.fail(`${vp}.id`, `duplicate variant id "${vid}"`);
      variantIds.add(vid);
      c.str(vo.name, `${vp}.name`);
      const vprice = c.num(vo.price, `${vp}.price`, { min: 0 });
      const vcap = c.num(vo.compareAtPrice, `${vp}.compareAtPrice`, { optional: true, min: 0 });
      if (!Number.isNaN(vcap) && vcap <= vprice) c.fail(`${vp}.compareAtPrice`, "must be higher than price (or be omitted)");
      c.num(vo.stock, `${vp}.stock`, { min: 0, int: true });
    });
    if (variants.length > 0) {
      const first = c.obj(variants[0], `${p}.variants[0]`);
      if (first.price !== o.price) c.fail(`${p}.price`, "must equal the first variant's price");
    }
    c.num(o.stock, `${p}.stock`, { min: 0, int: true });
    c.arr(o.reviews, `${p}.reviews`).forEach((r, j) => {
      const rp = `${p}.reviews[${j}]`;
      const ro = c.obj(r, rp);
      c.str(ro.name, `${rp}.name`);
      c.num(ro.rating, `${rp}.rating`, { min: 1, max: 5, int: true });
      c.str(ro.title, `${rp}.title`);
      c.str(ro.body, `${rp}.body`);
      const d = c.str(ro.date, `${rp}.date`);
      if (d && !/^\d{4}-\d{2}-\d{2}$/.test(d)) c.fail(`${rp}.date`, "must be YYYY-MM-DD");
    });
  });

  /* ---------------- site ---------------- */
  const site = c.obj(all.site, "site");
  const demo = c.bool(site.demo, "site.demo");
  c.str(site.demoNote, "site.demoNote");
  const brand = c.obj(site.brand, "site.brand");
  c.str(brand.name, "site.brand.name");
  c.str(brand.tagline, "site.brand.tagline");
  if (brand.logo !== undefined) {
    const l = c.localPath(brand.logo, "site.brand.logo");
    if (l) files.push(`site.brand.logo -> ${l}`);
  }
  const fav = c.localPath(brand.favicon, "site.brand.favicon");
  if (fav) files.push(`site.brand.favicon -> ${fav}`);
  c.oneOf(brand.font, FONT_PRESETS, "site.brand.font");
  c.oneOf(brand.radius, RADIUS_PRESETS, "site.brand.radius");
  const colors = c.obj(brand.colors, "site.brand.colors");
  const col: Record<string, string> = {};
  for (const k of ["primary", "primaryForeground", "accent", "background", "foreground", "surface", "muted", "border"]) {
    col[k] = c.color(colors[k], `site.brand.colors.${k}`);
  }
  const hex = (s: string) => /^#[0-9a-fA-F]{6}$/.test(s);
  const pairs: [string, string, number][] = [
    ["foreground", "background", 4.5],
    ["foreground", "surface", 4.5],
    ["muted", "background", 4.5],
    ["primary", "background", 4.5],
    ["primaryForeground", "primary", 4.5],
    ["accent", "background", 4.5],
  ];
  for (const [a, b, min] of pairs) {
    if (hex(col[a]) && hex(col[b])) {
      const r = contrastRatio(col[a], col[b]);
      if (r < min) c.fail(`site.brand.colors`, `${a} on ${b} has contrast ${r.toFixed(2)}:1, needs ${min}:1 (WCAG AA)`);
    }
  }

  const seo = c.obj(site.seo, "site.seo");
  c.str(seo.title, "site.seo.title");
  const desc = c.str(seo.description, "site.seo.description");
  if (desc.length > 170) c.fail("site.seo.description", "should be 170 characters or fewer");
  const url = c.str(seo.url, "site.seo.url");
  if (url && (!/^https?:\/\/[^\s]+$/.test(url) || url.endsWith("/"))) {
    c.fail("site.seo.url", "must be an absolute http(s) URL without a trailing slash");
  }
  const og = c.localPath(seo.ogImage, "site.seo.ogImage");
  if (og) files.push(`site.seo.ogImage -> ${og}`);
  c.str(seo.lang, "site.seo.lang");

  if (site.announcement !== undefined) {
    const a = c.obj(site.announcement, "site.announcement");
    c.str(a.text, "site.announcement.text");
    if (a.href !== undefined) c.href(a.href, "site.announcement.href");
  }
  c.arr(site.navigation, "site.navigation", 1).forEach((l, i) => c.link(l, `site.navigation[${i}]`));

  const home = c.obj(site.home, "site.home");
  const hero = c.obj(home.hero, "site.home.hero");
  c.arr(hero.slides, "site.home.hero.slides", 1).forEach((s, i) => {
    const p = `site.home.hero.slides[${i}]`;
    const o = c.obj(s, p);
    c.str(o.eyebrow, `${p}.eyebrow`, { optional: true });
    c.str(o.title, `${p}.title`);
    c.str(o.body, `${p}.body`);
    img(o.image, `${p}.image`);
    c.link(o.cta, `${p}.cta`);
    if (o.secondaryCta !== undefined) c.link(o.secondaryCta, `${p}.secondaryCta`);
  });
  if (home.featuredCollections !== undefined) {
    const f = c.obj(home.featuredCollections, "site.home.featuredCollections");
    c.str(f.title, "site.home.featuredCollections.title");
    c.arr(f.collections, "site.home.featuredCollections.collections", 1).forEach((s, i) => {
      const sv = c.str(s, `site.home.featuredCollections.collections[${i}]`);
      if (sv && !collectionSlugs.has(sv)) c.fail(`site.home.featuredCollections.collections[${i}]`, `unknown collection "${sv}"`);
    });
  }
  if (home.bestsellers !== undefined) {
    const b = c.obj(home.bestsellers, "site.home.bestsellers");
    c.str(b.title, "site.home.bestsellers.title");
    c.arr(b.products, "site.home.bestsellers.products", 1).forEach((s, i) => {
      const sv = c.str(s, `site.home.bestsellers.products[${i}]`);
      if (sv && !productSlugs.has(sv)) c.fail(`site.home.bestsellers.products[${i}]`, `unknown product slug "${sv}"`);
    });
    if (b.cta !== undefined) c.link(b.cta, "site.home.bestsellers.cta");
  }
  if (home.benefits !== undefined) {
    c.arr(home.benefits, "site.home.benefits").forEach((b, i) => {
      const o = c.obj(b, `site.home.benefits[${i}]`);
      c.oneOf(o.icon, BENEFIT_ICONS, `site.home.benefits[${i}].icon`);
      c.str(o.title, `site.home.benefits[${i}].title`);
      c.str(o.body, `site.home.benefits[${i}].body`);
    });
  }
  if (home.story !== undefined) {
    const s = c.obj(home.story, "site.home.story");
    c.str(s.title, "site.home.story.title");
    c.arr(s.body, "site.home.story.body", 1).forEach((t, i) => c.str(t, `site.home.story.body[${i}]`));
    img(s.image, "site.home.story.image");
    if (s.cta !== undefined) c.link(s.cta, "site.home.story.cta");
  }
  if (home.testimonials !== undefined) {
    const t = c.obj(home.testimonials, "site.home.testimonials");
    c.str(t.title, "site.home.testimonials.title");
    c.arr(t.items, "site.home.testimonials.items", 1).forEach((it, i) => {
      const o = c.obj(it, `site.home.testimonials.items[${i}]`);
      c.str(o.quote, `site.home.testimonials.items[${i}].quote`);
      c.str(o.name, `site.home.testimonials.items[${i}].name`);
      c.num(o.rating, `site.home.testimonials.items[${i}].rating`, { optional: true, min: 1, max: 5, int: true });
    });
  }
  if (home.gallery !== undefined) {
    const g = c.obj(home.gallery, "site.home.gallery");
    c.str(g.title, "site.home.gallery.title");
    c.arr(g.images, "site.home.gallery.images", 1).forEach((im, i) => img(im, `site.home.gallery.images[${i}]`));
  }
  if (home.newsletter !== undefined) {
    const n = c.obj(home.newsletter, "site.home.newsletter");
    for (const k of ["title", "body", "placeholder", "buttonLabel", "demoMessage"]) c.str(n[k], `site.home.newsletter.${k}`);
    const action = c.str(n.action, "site.home.newsletter.action", { optional: true });
    if (action && !/^https:\/\//.test(action)) c.fail("site.home.newsletter.action", "must be an https:// URL");
    const mailto = c.str(n.mailto, "site.home.newsletter.mailto", { optional: true });
    if (!demo && !action && !mailto) c.fail("site.home.newsletter", 'needs "action" or "mailto" when the site is not a demo');
  }
  if (home.faq !== undefined) {
    const f = c.obj(home.faq, "site.home.faq");
    c.str(f.title, "site.home.faq.title");
    c.arr(f.items, "site.home.faq.items", 1).forEach((it, i) => {
      const o = c.obj(it, `site.home.faq.items[${i}]`);
      c.str(o.q, `site.home.faq.items[${i}].q`);
      c.str(o.a, `site.home.faq.items[${i}].a`);
    });
  }

  const footer = c.obj(site.footer, "site.footer");
  c.str(footer.blurb, "site.footer.blurb");
  c.str(footer.copyright, "site.footer.copyright");
  c.arr(footer.columns, "site.footer.columns").forEach((col2, i) => {
    const o = c.obj(col2, `site.footer.columns[${i}]`);
    c.str(o.title, `site.footer.columns[${i}].title`);
    c.arr(o.links, `site.footer.columns[${i}].links`).forEach((l, j) => c.link(l, `site.footer.columns[${i}].links[${j}]`));
  });
  if (footer.social !== undefined) c.arr(footer.social, "site.footer.social").forEach((l, i) => c.link(l, `site.footer.social[${i}]`));
  if (footer.payments !== undefined) c.arr(footer.payments, "site.footer.payments").forEach((p, i) => c.str(p, `site.footer.payments[${i}]`));

  const contact = c.obj(site.contact, "site.contact");
  c.str(contact.title, "site.contact.title");
  c.str(contact.intro, "site.contact.intro");
  const email = c.str(contact.email, "site.contact.email");
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) c.fail("site.contact.email", "must be an email address");
  c.str(contact.demoMessage, "site.contact.demoMessage");
  const fa = c.str(contact.formAction, "site.contact.formAction", { optional: true });
  if (fa && !/^https:\/\//.test(fa)) c.fail("site.contact.formAction", "must be an https:// URL");

  c.arr(site.legalLinks, "site.legalLinks").forEach((l, i) => c.link(l, `site.legalLinks[${i}]`));
  if (site.labels !== undefined) {
    const lab = c.obj(site.labels, "site.labels");
    for (const [k, v] of Object.entries(lab)) c.str(v, `site.labels.${k}`);
  }

  /* ---------------- pages ---------------- */
  const pages = c.obj(all.pages, "pages");
  const section = (s: unknown, p: string) => {
    const o = c.obj(s, p);
    c.str(o.heading, `${p}.heading`, { optional: true });
    c.arr(o.paragraphs, `${p}.paragraphs`, 1).forEach((t, i) => c.str(t, `${p}.paragraphs[${i}]`));
    if (o.image !== undefined) img(o.image, `${p}.image`);
  };
  const about = c.obj(pages.about, "pages.about");
  c.str(about.title, "pages.about.title");
  c.str(about.intro, "pages.about.intro");
  img(about.image, "pages.about.image");
  c.arr(about.sections, "pages.about.sections", 1).forEach((s, i) => section(s, `pages.about.sections[${i}]`));
  if (about.cta !== undefined) c.link(about.cta, "pages.about.cta");
  const policySlugs = new Set<string>();
  c.arr(pages.policies, "pages.policies", 1).forEach((raw, i) => {
    const p = `pages.policies[${i}]`;
    const o = c.obj(raw, p);
    const slug = c.str(o.slug, `${p}.slug`);
    if (slug && !SLUG.test(slug)) c.fail(`${p}.slug`, "must be lowercase-kebab-case");
    if (policySlugs.has(slug)) c.fail(`${p}.slug`, `duplicate slug "${slug}"`);
    policySlugs.add(slug);
    c.str(o.title, `${p}.title`);
    c.str(o.updated, `${p}.updated`);
    c.str(o.summary, `${p}.summary`);
    c.arr(o.sections, `${p}.sections`, 1).forEach((s, j) => section(s, `${p}.sections[${j}]`));
  });
  const nf = c.obj(pages.notFound, "pages.notFound");
  c.str(nf.title, "pages.notFound.title");
  c.str(nf.body, "pages.notFound.body");
  c.link(nf.cta, "pages.notFound.cta");

  /* ---------------- internal links ---------------- */
  const routes = new Set<string>(["/", "/collections/all", "/search", "/cart", "/about", "/contact"]);
  collectionSlugs.forEach((s) => routes.add(`/collections/${s}`));
  productSlugs.forEach((s) => routes.add(`/products/${s}`));
  policySlugs.forEach((s) => routes.add(`/policies/${s}`));
  const checkHref = (href: string, path: string) => {
    if (!href.startsWith("/")) return;
    const clean = href.split(/[?#]/)[0];
    if (clean.length > 1 && clean.endsWith("/")) {
      c.fail(path, `"${href}" must not end with "/" (the preview host redirects trailing slashes)`);
      return;
    }
    if (!routes.has(clean)) c.fail(path, `links to "${href}", which is not a page of this site`);
  };
  const walk = (v: unknown, path: string) => {
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === "object") {
      const o = v as Obj;
      if (typeof o.href === "string") checkHref(o.href, `${path}.href`);
      for (const [k, x] of Object.entries(o)) if (k !== "href") walk(x, `${path}.${k}`);
    }
  };
  walk(all.site, "site");
  walk(all.pages, "pages");

  if (fileExists) {
    for (const f of files) {
      const p = f.split(" -> ")[1];
      if (!fileExists(p)) c.fail(f.split(" -> ")[0], `file public${p} does not exist`);
    }
  }

  return c.errors;
}
