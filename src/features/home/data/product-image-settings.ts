export type ProductImageSetting = {
  scale: number;
  padding: number;
  objectPosition?: string;
};

const defaultSetting: ProductImageSetting = {
  scale: 1.38,
  padding: 8,
  objectPosition: "center",
};

const settings: Record<string, ProductImageSetting> = {
  "sweet-oranges": { scale: 1.5, padding: 4, objectPosition: "center" },
  "pink-lady-apples": { scale: 1.48, padding: 5, objectPosition: "center" },
  "jam-tomatoes": { scale: 1.5, padding: 5, objectPosition: "center" },
  "green-lettuce": { scale: 1.46, padding: 4, objectPosition: "center" },
  "ripe-bananas": { scale: 1.52, padding: 4, objectPosition: "center" },
  "broccoli-heads": { scale: 1.48, padding: 5, objectPosition: "center" },
  avocados: { scale: 1.5, padding: 5, objectPosition: "center" },

  "full-cream-milk": { scale: 1.52, padding: 10, objectPosition: "center" },
  "free-range-eggs": { scale: 1.5, padding: 8, objectPosition: "center" },
  "cheddar-cheese": { scale: 1.48, padding: 8, objectPosition: "center" },
  "greek-yoghurt": { scale: 1.5, padding: 10, objectPosition: "center" },
  butter: { scale: 1.48, padding: 9, objectPosition: "center" },
  amasi: { scale: 1.52, padding: 10, objectPosition: "center" },

  "white-bread": { scale: 1.5, padding: 5, objectPosition: "center" },
  "wholewheat-rolls": { scale: 1.5, padding: 5, objectPosition: "center" },
  croissants: { scale: 1.52, padding: 5, objectPosition: "center" },
  sourdough: { scale: 1.5, padding: 5, objectPosition: "center" },
  baguette: { scale: 1.48, padding: 6, objectPosition: "center" },
  rusks: { scale: 1.5, padding: 6, objectPosition: "center" },

  "chicken-breast": { scale: 1.5, padding: 4, objectPosition: "center" },
  "beef-mince": { scale: 1.52, padding: 5, objectPosition: "center" },
  "pork-chops": { scale: 1.48, padding: 5, objectPosition: "center" },
  "lamb-loin": { scale: 1.46, padding: 5, objectPosition: "center" },
  boerewors: { scale: 1.48, padding: 5, objectPosition: "center" },
  "chicken-wings": { scale: 1.48, padding: 5, objectPosition: "center" },

  "baby-spinach": { scale: 1.42, padding: 4, objectPosition: "center" },
  "red-onions": { scale: 1.44, padding: 5, objectPosition: "center" },
  "green-peppers": { scale: 1.44, padding: 5, objectPosition: "center" },
  "fresh-carrots": { scale: 1.42, padding: 5, objectPosition: "center" },
  "watermelon": { scale: 1.42, padding: 5, objectPosition: "center" },
};

export function getProductImageSetting(
  productId: string,
): ProductImageSetting {
  return settings[productId] ?? defaultSetting;
}
