export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number | null;
  image: string;
  slug: string;
  specs?: { deckSize?: string; hp?: number };
  inStock: boolean;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
}

export const ALL_PRODUCTS: Product[] = [
  // Zero Turn Mowers
  { id: "1", name: "Hustler Super Z HyperDrive 60\"", brand: "Hustler", category: "zero-turn-mowers", price: 22602, image: "/images/products/placeholder.jpg", slug: "hustler-super-z-60", specs: { deckSize: "60\"", hp: 37 }, inStock: true },
  { id: "2", name: "Hustler FasTrak 60\"", brand: "Hustler", category: "zero-turn-mowers", price: 9930, image: "/images/products/placeholder.jpg", slug: "hustler-fastrak-60", specs: { deckSize: "60\"", hp: 24 }, inStock: true },
  { id: "3", name: "Hustler Raptor XDX 54\"", brand: "Hustler", category: "zero-turn-mowers", price: 6849, image: "/images/products/placeholder.jpg", slug: "hustler-raptor-xdx-54", specs: { deckSize: "54\"", hp: 23 }, inStock: true },
  { id: "4", name: "Toro TimeCutter 50\"", brand: "Toro", category: "zero-turn-mowers", price: 4299, image: "/images/products/placeholder.jpg", slug: "toro-timecutter-50", specs: { deckSize: "50\"", hp: 24 }, inStock: true },
  { id: "5", name: "Walker Model T25i", brand: "Walker", category: "zero-turn-mowers", price: null, image: "/images/products/placeholder.jpg", slug: "walker-t25i", specs: { deckSize: "48\"", hp: 25 }, inStock: true },

  // Walk Behind Mowers
  { id: "6", name: "Toro Recycler 22\"", brand: "Toro", category: "walk-behind-mowers", price: 449, image: "/images/products/placeholder.jpg", slug: "toro-recycler-22", specs: { deckSize: "22\"" }, inStock: true },
  { id: "7", name: "Hustler TrimStar 54\"", brand: "Hustler", category: "walk-behind-mowers", price: 9588, image: "/images/products/placeholder.jpg", slug: "hustler-trimstar-54", specs: { deckSize: "54\"", hp: 22 }, inStock: true },

  // Handheld Equipment
  { id: "8", name: "ECHO SRM-2620T Trimmer", brand: "Echo", category: "handheld-equipment", price: 399.99, image: "/images/products/placeholder.jpg", slug: "echo-srm-2620t", inStock: true },
  { id: "9", name: "ECHO SRM-3020T Trimmer", brand: "Echo", category: "handheld-equipment", price: 489.99, image: "/images/products/placeholder.jpg", slug: "echo-srm-3020t", inStock: true },
  { id: "10", name: "ECHO PB-8010T Blower", brand: "Echo", category: "handheld-equipment", price: 599.99, image: "/images/products/placeholder.jpg", slug: "echo-pb-8010t", inStock: true },
  { id: "11", name: "ECHO CS-590 Chainsaw", brand: "Echo", category: "handheld-equipment", price: 449.99, image: "/images/products/placeholder.jpg", slug: "echo-cs-590", inStock: true }
];

export const CATEGORIES: Category[] = [
  { name: "Zero Turn Mowers", slug: "zero-turn-mowers", description: "High-performance mowers with zero-degree turning radius for speed and precision." },
  { name: "Walk Behind Mowers", slug: "walk-behind-mowers", description: "Reliable mowers perfect for small to medium lawns." },
  { name: "Handheld Equipment", slug: "handheld-equipment", description: "Trimmers, blowers, chainsaws and more for detailed yard work." }
];

// Featured products for homepage (subset of all products)
export const FEATURED_PRODUCTS: Product[] = ALL_PRODUCTS.filter(p =>
  ["hustler-fastrak-60", "toro-timecutter-50", "walker-t25i", "echo-srm-2620t"].includes(p.slug)
);

// Helper functions
export function getProductsByCategory(categorySlug: string): Product[] {
  return ALL_PRODUCTS.filter(p => p.category === categorySlug);
}

export function getProductsByBrand(brandSlug: string): Product[] {
  return ALL_PRODUCTS.filter(p => p.brand.toLowerCase() === brandSlug.toLowerCase());
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find(c => c.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find(p => p.slug === slug);
}

export function getUniqueBrands(): string[] {
  return Array.from(new Set(ALL_PRODUCTS.map(p => p.brand)));
}
