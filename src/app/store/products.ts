export type ShopCategory = "oil-crops" | "roots-tubers-stems" | "herbs-spices" | "fruit";

/* Only what a buyer needs: what it is, where it comes from, how much, and how big. */
export type ShopProduct = {
  id: string;
  name: string;
  category: ShopCategory;
  origin: string;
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

const PRICE_SOON = "Price coming soon";

/* Added without a price yet: origin is general until the owner confirms it. */
function newItem(id: string, name: string, category: ShopCategory, tone: ShopProduct["tone"]): ShopProduct {
  return { id, name, category, origin: "Kenya", size: "1 kg", price: PRICE_SOON, grower: "partner", tone };
}

export const PRODUCTS: ShopProduct[] = [
  /* ─── Oil crops ─── */
  { id: "macadamia-nuts", name: "Macadamia nuts", category: "oil-crops", origin: "Murang'a", size: "500 g pouch", price: "KES 1,200", grower: "zedjah", tone: "deep" },
  { id: "hass-avocado", name: "Hass avocados", category: "oil-crops", origin: "Nyeri", size: "Crate of 12", price: "KES 540", grower: "partner", tone: "olive" },
  newItem("groundnuts", "Groundnuts", "oil-crops", "olive"),

  /* ─── Roots, tubers and stems ─── */
  { id: "sweet-potato", name: "Sweet potatoes", category: "roots-tubers-stems", origin: "Meru", size: "1 sack", price: "KES 1,000-5,000", grower: "partner", tone: "warm" },
  newItem("cassava", "Cassava", "roots-tubers-stems", "warm"),
  newItem("yams", "Yams", "roots-tubers-stems", "warm"),
  newItem("arrowroot", "Arrowroot", "roots-tubers-stems", "warm"),

  /* ─── Herbs and spices ─── */
  newItem("rosemary", "Rosemary", "herbs-spices", "mint"),
  newItem("thyme", "Thyme", "herbs-spices", "mint"),
  newItem("dill", "Dill", "herbs-spices", "mint"),
  newItem("sage", "Sage", "herbs-spices", "mint"),
  newItem("mint", "Mint", "herbs-spices", "mint"),
  newItem("cardamom", "Cardamom", "herbs-spices", "mint"),
  newItem("turmeric", "Turmeric", "herbs-spices", "warm"),
  newItem("ginger", "Ginger", "herbs-spices", "warm"),
  newItem("black-pepper", "Black pepper", "herbs-spices", "deep"),
  newItem("cloves", "Cloves", "herbs-spices", "deep"),
  newItem("cumin", "Cumin", "herbs-spices", "cream"),
  newItem("chilli", "Chilli", "herbs-spices", "deep"),

  /* ─── Fruit ─── */
  { id: "banana", name: "Sun-dried bananas", category: "fruit", origin: "Embu", size: "200 g pack", price: "KES 360", grower: "partner", tone: "cream" },
  newItem("pomegranates", "Pomegranates", "fruit", "cream"),
  newItem("mangoes", "Mangoes", "fruit", "cream"),
  newItem("oranges", "Oranges", "fruit", "cream"),
  newItem("lemons", "Lemons", "fruit", "cream"),
  newItem("pawpaw", "Pawpaw", "fruit", "cream"),
];

export function findProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function relatedProducts(id: string, count = 3) {
  const current = findProduct(id);
  if (!current) return PRODUCTS.slice(0, count);
  return PRODUCTS.filter((p) => p.id !== id && p.category === current.category).slice(0, count);
}
