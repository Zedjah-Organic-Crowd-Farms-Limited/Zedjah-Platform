export type ShopCategory =
  | "oil-crops"
  | "roots-tubers-stems"
  | "herbs-spices"
  | "fruit";

export type ShopProduct = {
  id: string;
  name: string;
  subtitle: string;
  grower: string;
  growerLabel: string;
  category: ShopCategory;
  categoryLabel: string;
  origin: string;
  size: string;
  price: string;
  tagline: string;
  description: string;
  story: string;
  tone: "cream" | "olive" | "warm" | "mint" | "deep";
  image?: string;
  details: { label: string; value: string }[];
};

export const CATEGORY_LABELS: Record<ShopCategory, string> = {
  "oil-crops": "Oil crops",
  "roots-tubers-stems": "Roots, tubers and stems",
  "herbs-spices": "Herbs and spices",
  fruit: "Fruit",
};

const PRICE_SOON = "Price coming soon";

/* Products added without a price or pack size yet. Owner to confirm the details. */
function newItem(
  id: string,
  name: string,
  category: ShopCategory,
  tagline: string,
  tone: ShopProduct["tone"]
): ShopProduct {
  return {
    id,
    name,
    subtitle: "",
    grower: "partner",
    growerLabel: "Partner growers",
    category,
    categoryLabel: CATEGORY_LABELS[category],
    origin: "Kenya",
    size: "1 kg",
    price: PRICE_SOON,
    tagline,
    description: `${name} from our partner farmers in Kenya.`,
    story: "Grown by partner farmers in Kenya.",
    tone,
    details: [{ label: "Grown in", value: "Kenya" }],
  };
}

export const PRODUCTS: ShopProduct[] = [
  /* ─── Oil crops ─── */
  {
    id: "macadamia-nuts",
    name: "Macadamia nuts",
    subtitle: "",
    grower: "zedjah",
    growerLabel: "Zedjah farms",
    category: "oil-crops",
    categoryLabel: CATEGORY_LABELS["oil-crops"],
    origin: "Murang'a",
    size: "500 g pouch",
    price: "KES 1,200",
    tagline: "Buttery and sweet.",
    description:
      "Macadamia nuts from our own farm above Murang'a. Dried slowly and sorted by hand, so only the best whole nuts go in the pouch.",
    story:
      "The trees grow on the slopes above Murang'a, where the cool nights help the nuts ripen well.",
    tone: "deep",
    details: [
      { label: "Grade", value: "Whole nuts" },
      { label: "Pack", value: "500 g, resealable" },
    ],
  },
  {
    id: "macadamia-oil",
    name: "Macadamia oil",
    subtitle: "Pressed in small batches",
    grower: "zedjah",
    growerLabel: "Zedjah farms",
    category: "oil-crops",
    categoryLabel: CATEGORY_LABELS["oil-crops"],
    origin: "Nairobi",
    size: "250 ml bottle",
    price: "KES 1,800",
    tagline: "A good everyday cooking oil.",
    description:
      "Pressed from our own macadamia nuts in small batches. No chemicals are used to refine it, so it keeps its natural flavour.",
    story:
      "We press in small batches so the oil stays fresh. Each bottle shows the date it was pressed.",
    tone: "cream",
    details: [
      { label: "Pressed", value: "Cold, in small batches" },
      { label: "Good for", value: "Frying, dressings, baking" },
    ],
  },
  {
    id: "hass-avocado",
    name: "Hass avocados",
    subtitle: "Picked the day you order",
    grower: "partner",
    growerLabel: "Partner growers",
    category: "oil-crops",
    categoryLabel: CATEGORY_LABELS["oil-crops"],
    origin: "Nyeri",
    size: "Crate of 12",
    price: "KES 540",
    tagline: "A crate of ripe Hass avocados.",
    description:
      "Hass avocados from a group of farms around Nyeri. Picked when they are firm and ready to ripen at home.",
    story:
      "The farms are part of a cooperative. Farmers get paid when the crop is picked, and the fruit goes straight to the shop.",
    tone: "olive",
    details: [
      { label: "Count", value: "12 avocados" },
      { label: "Ripe in", value: "4 to 6 days" },
    ],
  },
  newItem("groundnuts", "Groundnuts", "oil-crops", "Groundnuts from our growers.", "olive"),

  /* ─── Roots, tubers and stems ─── */
  {
    id: "sweet-potato",
    name: "Sweet potatoes",
    subtitle: "",
    grower: "partner",
    growerLabel: "Partner growers",
    category: "roots-tubers-stems",
    categoryLabel: CATEGORY_LABELS["roots-tubers-stems"],
    origin: "Meru",
    size: "1 sack",
    price: "KES 1,000-5,000",
    tagline: "Sweet, orange and easy to store.",
    description:
      "Sweet potatoes dug by hand from farms in Meru. They are left to dry for a week before they are sacked, so they keep well.",
    story:
      "We started growing orange sweet potatoes in Meru for the children, and now the extra harvest sells in the shop.",
    tone: "warm",
    details: [
      { label: "Varieties", value: "Vitaa, Kabode" },
      { label: "Keep", value: "4 to 6 weeks in a cool, dry place" },
    ],
  },
  newItem("cassava", "Cassava", "roots-tubers-stems", "Fresh cassava from our growers.", "warm"),
  newItem("yams", "Yams", "roots-tubers-stems", "Fresh yams from our growers.", "warm"),
  newItem("arrowroot", "Arrowroot", "roots-tubers-stems", "Arrowroot from our growers.", "warm"),

  /* ─── Herbs and spices ─── */
  newItem("rosemary", "Rosemary", "herbs-spices", "Fresh rosemary, cut to order.", "mint"),
  newItem("thyme", "Thyme", "herbs-spices", "Fresh thyme, cut to order.", "mint"),
  newItem("dill", "Dill", "herbs-spices", "Fresh dill, cut to order.", "mint"),
  newItem("sage", "Sage", "herbs-spices", "Fresh sage, cut to order.", "mint"),
  newItem("mint", "Mint", "herbs-spices", "Fresh mint, cut to order.", "mint"),
  newItem("cardamom", "Cardamom", "herbs-spices", "Aromatic cardamom from our growers.", "mint"),
  newItem("turmeric", "Turmeric", "herbs-spices", "Turmeric root from our growers.", "warm"),
  newItem("ginger", "Ginger", "herbs-spices", "Fresh ginger from our growers.", "warm"),
  newItem("black-pepper", "Black pepper", "herbs-spices", "Black pepper from our growers.", "deep"),
  newItem("cloves", "Cloves", "herbs-spices", "Whole cloves from our growers.", "deep"),
  newItem("cumin", "Cumin", "herbs-spices", "Cumin seed from our growers.", "cream"),
  newItem("chilli", "Chilli", "herbs-spices", "Chillies from our growers.", "deep"),

  /* ─── Fruit ─── */
  newItem("pomegranates", "Pomegranates", "fruit", "Pomegranates from our growers.", "cream"),
  newItem("mangoes", "Mangoes", "fruit", "Sweet mangoes from our growers.", "cream"),
  newItem("oranges", "Oranges", "fruit", "Juicy oranges from our growers.", "cream"),
  newItem("lemons", "Lemons", "fruit", "Lemons from our growers.", "cream"),
  newItem("pawpaw", "Pawpaw", "fruit", "Ripe pawpaw from our growers.", "cream"),

  {
    id: "banana",
    name: "Sun-dried bananas",
    subtitle: "No sugar added",
    grower: "partner",
    growerLabel: "Partner growers",
    category: "fruit",
    categoryLabel: CATEGORY_LABELS.fruit,
    origin: "Embu",
    size: "200 g pack",
    price: "KES 360",
    tagline: "Chewy and naturally sweet.",
    description:
      "Ripe bananas, sliced thin and dried in the sun. Nothing is added. The dark colour comes from the fruit itself.",
    story:
      "A group of women in Embu dry the extra bananas from their farms. The group keeps the money a middleman would have taken.",
    tone: "cream",
    details: [
      { label: "Ingredients", value: "Bananas only" },
      { label: "Keeps", value: "3 months, cool and sealed" },
    ],
  },
];

export function findProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function relatedProducts(id: string, count = 3) {
  const current = findProduct(id);
  if (!current) return PRODUCTS.slice(0, count);
  return PRODUCTS.filter(
    (p) => p.id !== id && (p.category === current.category || p.grower === current.grower)
  ).slice(0, count);
}
