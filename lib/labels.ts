import { site } from "@/lib/content";

/** Interface wording. Override any key with site.json "labels". */
const defaults = {
  addToCart: "Add to cart",
  soldOut: "Sold out",
  outOfStock: "Out of stock",
  inStock: "In stock",
  onlyLeft: "Only {n} left",
  quantity: "Quantity",
  cart: "Cart",
  yourCart: "Your cart",
  emptyCart: "Your cart is empty.",
  continueShopping: "Continue shopping",
  viewCart: "View cart",
  subtotal: "Subtotal",
  remove: "Remove",
  close: "Close",
  menu: "Menu",
  search: "Search",
  searchPlaceholder: "Search tea, teaware, gifts",
  searchResults: "{n} results for “{q}”",
  searchEmpty: "No products match “{q}”.",
  searchPrompt: "Type to search all products.",
  sortBy: "Sort by",
  sortFeatured: "Featured",
  sortPriceAsc: "Price, low to high",
  sortPriceDesc: "Price, high to low",
  sortNameAsc: "Name, A to Z",
  filter: "Filter",
  filterInStock: "In stock only",
  filterAll: "All",
  clearFilters: "Clear filters",
  productsCount: "{n} products",
  noProducts: "No products match these filters.",
  comingSoon: "Products coming soon. Please check back shortly.",
  save: "Save {p}%",
  from: "From",
  reviews: "Reviews",
  reviewsCount: "{n} reviews",
  oneReview: "1 review",
  noReviews: "No reviews yet.",
  averageRating: "{r} out of 5",
  related: "You may also like",
  description: "Description",
  allProducts: "All products",
  shopAll: "Shop all",
  buyOnStore: "Buy now",
  home: "Home",
  sendMessage: "Send message",
  name: "Name",
  email: "Email",
  message: "Message",
  skipToContent: "Skip to content",
  previousSlide: "Previous slide",
  nextSlide: "Next slide",
  added: "Added to cart",
  freeShippingLabel: "Free delivery progress",
  lastUpdated: "Last updated {d}",
};

export type LabelKey = keyof typeof defaults;
const labels: Record<LabelKey, string> = { ...defaults, ...(site.labels as Partial<Record<LabelKey, string>>) };

export function t(key: LabelKey, values?: Record<string, string | number>): string {
  const s = labels[key];
  return values ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m)) : s;
}
