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
function newItem(
  id: string,
  name: string,
  category: ShopCategory,
  tone: ShopProduct["tone"],
  image: string
): ShopProduct {
  return { id, name, category, origin: "Kenya", size: "1 kg", price: PRICE_SOON, grower: "partner", tone, image };
}

export const PRODUCTS: ShopProduct[] = [
  /* ─── Oil crops ─── */
  { id: "macadamia-nuts", name: "Macadamia nuts", category: "oil-crops", origin: "Murang'a", size: "500 g pouch", price: "KES 1,200", grower: "zedjah", tone: "deep", image: "/images/product-macadamia-nuts.jpg" },
  { id: "hass-avocado", name: "Hass avocados", category: "oil-crops", origin: "Nyeri", size: "Crate of 12", price: "KES 540", grower: "partner", tone: "olive", image: "/images/product-hass-avocado.jpg" },
  newItem("groundnuts", "Groundnuts", "oil-crops", "olive", "/images/product-groundnuts.jpg"),

  /* ─── Roots, tubers and stems ─── */
  { id: "sweet-potato", name: "Sweet potatoes", category: "roots-tubers-stems", origin: "Meru", size: "1 sack", price: "KES 1,000-5,000", grower: "partner", tone: "warm", image: "/images/product-sweet-potatoes.jpg" },
  newItem("cassava", "Cassava", "roots-tubers-stems", "warm", "/images/product-cassava.jpg"),
  newItem("yams", "Yams", "roots-tubers-stems", "warm", "/images/product-yams.jpg"),
  newItem("arrowroot", "Arrowroot", "roots-tubers-stems", "warm", "/images/product-arrowroot.jpg"),

  /* ─── Herbs and spices ─── */
  newItem("rosemary", "Rosemary", "herbs-spices", "mint", "/images/product-rosemary.jpg"),
  newItem("dill", "Dill", "herbs-spices", "mint", "/images/product-dill.jpg"),
  newItem("sage", "Sage", "herbs-spices", "mint", "/images/product-sage.jpg"),
  newItem("mint", "Mint", "herbs-spices", "mint", "/images/product-mint.jpg"),
  newItem("cardamom", "Cardamom", "herbs-spices", "mint", "/images/product-cardamom.jpg"),
  newItem("turmeric", "Turmeric", "herbs-spices", "warm", "/images/product-turmeric.jpg"),
  newItem("ginger", "Ginger", "herbs-spices", "warm", "/images/product-ginger.jpg"),
  newItem("black-pepper", "Black pepper", "herbs-spices", "deep", "/images/product-black-pepper.jpg"),
  newItem("cloves", "Cloves", "herbs-spices", "deep", "/images/product-cloves.jpg"),
  newItem("cumin", "Cumin", "herbs-spices", "cream", "/images/product-cumin.jpg"),
  newItem("chilli", "Chilli", "herbs-spices", "deep", "/images/product-chilli.jpg"),

  /* ─── Fruit ─── */
  newItem("banana", "Bananas", "fruit", "cream", "/images/product-bananas.jpg"),
  newItem("pomegranates", "Pomegranates", "fruit", "cream", "/images/product-pomegranates.jpg"),
  newItem("oranges", "Oranges", "fruit", "cream", "/images/product-oranges.jpg"),
];

export function findProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function relatedProducts(id: string, count = 3) {
  const current = findProduct(id);
  if (!current) return PRODUCTS.slice(0, count);
  return PRODUCTS.filter((p) => p.id !== id && p.category === current.category).slice(0, count);
}
