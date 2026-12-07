export type ShopCategory = "oil-crops" | "roots-tubers-stems" | "herbs-spices" | "fruit";

/* Only what a buyer needs: what it is, how big, and how much. Sizes are comma-separated g/kg options; prices are KES ranges within 200-5,000. */
export type ShopProduct = {
  id: string;
  name: string;
  category: ShopCategory;
  size: string;
  price: string;
  grower: "zedjah" | "partner";
  tone: "cream" | "olive" | "warm" | "mint" | "deep";
  image?: string;
};

export const CATEGORY_LABELS: Record<ShopCategory, string> = {
  "oil-crops": "Oil crops",
  "roots-tubers-stems": "Roots, tubers and stems",
  "herbs-spices": "Herbs and spices",
  fruit: "Fruit",
};

function item(
  id: string,
  name: string,
  category: ShopCategory,
  tone: ShopProduct["tone"],
  size: string,
  price: string,
  grower: ShopProduct["grower"] = "partner"
): ShopProduct {
  return { id, name, category, size, price, grower, tone, image: `/images/product-${IMG[id] ?? id}.jpg` };
}

/* Image file names that differ from the product id. */
const IMG: Record<string, string> = {
  "hass-avocado": "hass-avocado",
  "sweet-potato": "sweet-potatoes",
  banana: "bananas",
};

export const PRODUCTS: ShopProduct[] = [
  /* ─── Oil crops ─── */
  item("macadamia-nuts", "Macadamia nuts", "oil-crops", "deep", "g, kg", "KES 200-5,000", "zedjah"),
  item("hass-avocado", "Hass avocados", "oil-crops", "olive", "g, kg", "KES 200-5,000"),
  item("groundnuts", "Groundnuts", "oil-crops", "olive", "g, kg", "KES 200-5,000"),

  /* ─── Roots, tubers and stems ─── */
  item("sweet-potato", "Sweet potatoes", "roots-tubers-stems", "warm", "g, kg", "KES 200-5,000"),
  item("cassava", "Cassava", "roots-tubers-stems", "warm", "g, kg", "KES 200-5,000"),
  item("yams", "Yams", "roots-tubers-stems", "warm", "g, kg", "KES 200-5,000"),
  item("arrowroot", "Arrowroot", "roots-tubers-stems", "warm", "g, kg", "KES 200-5,000"),

  /* ─── Herbs and spices ─── */
  item("rosemary", "Rosemary", "herbs-spices", "mint", "g, kg", "KES 200-5,000"),
  item("dill", "Dill", "herbs-spices", "mint", "g, kg", "KES 200-5,000"),
  item("sage", "Sage", "herbs-spices", "mint", "g, kg", "KES 200-5,000"),
  item("mint", "Mint", "herbs-spices", "mint", "g, kg", "KES 200-5,000"),
  item("cardamom", "Cardamom", "herbs-spices", "mint", "g, kg", "KES 200-5,000"),
  item("turmeric", "Turmeric", "herbs-spices", "warm", "g, kg", "KES 200-5,000"),
  item("ginger", "Ginger", "herbs-spices", "warm", "g, kg", "KES 200-5,000"),
  item("black-pepper", "Black pepper", "herbs-spices", "deep", "g, kg", "KES 200-5,000"),
  item("cloves", "Cloves", "herbs-spices", "deep", "g, kg", "KES 200-5,000"),
  item("cumin", "Cumin", "herbs-spices", "cream", "g, kg", "KES 200-5,000"),
  item("chilli", "Chilli", "herbs-spices", "deep", "g, kg", "KES 200-5,000"),

  /* ─── Fruit ─── */
  item("banana", "Bananas", "fruit", "cream", "g, kg", "KES 200-5,000"),
  item("pomegranates", "Pomegranates", "fruit", "cream", "g, kg", "KES 200-5,000"),
  item("oranges", "Oranges", "fruit", "cream", "g, kg", "KES 200-5,000"),
];

export function findProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function relatedProducts(id: string, count = 3) {
  const current = findProduct(id);
  if (!current) return PRODUCTS.slice(0, count);
  return PRODUCTS.filter((p) => p.id !== id && p.category === current.category).slice(0, count);
}
