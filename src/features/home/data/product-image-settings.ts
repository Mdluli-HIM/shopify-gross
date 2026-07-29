import type { Product } from "@/features/home/types";

export type ProductImageMode = "cover" | "packshot";

export type ProductImagePresentation = {
  mode: ProductImageMode;
  scale: number;
  padding: string;
  objectPosition: string;
};

const defaultCoverPresentation: ProductImagePresentation = {
  mode: "cover",
  scale: 1.03,
  padding: "0px",
  objectPosition: "center",
};

const defaultPackshotPresentation: ProductImagePresentation = {
  mode: "packshot",
  scale: 1.08,
  padding: "7%",
  objectPosition: "center",
};

const productImageSettings: Record<
  string,
  Partial<ProductImagePresentation>
> = {
  /**
   * Fresh produce photography.
   * These images should fill the entire product stage.
   */
  "sweet-oranges": {
    mode: "cover",
    scale: 1.06,
    objectPosition: "center",
  },

  "pink-lady-apples": {
    mode: "cover",
    scale: 1.06,
    objectPosition: "center",
  },

  "royal-gala-apples": {
    mode: "cover",
    scale: 1.06,
    objectPosition: "center",
  },

  "green-lettuce": {
    mode: "cover",
    scale: 1.08,
    objectPosition: "center",
  },

  "ripe-bananas": {
    mode: "cover",
    scale: 1.07,
    objectPosition: "center",
  },

  bananas: {
    mode: "cover",
    scale: 1.07,
    objectPosition: "center",
  },

  "broccoli-heads": {
    mode: "cover",
    scale: 1.08,
    objectPosition: "center",
  },

  avocados: {
    mode: "cover",
    scale: 1.06,
    objectPosition: "center",
  },

  "hass-avocados": {
    mode: "cover",
    scale: 1.06,
    objectPosition: "center",
  },

  "red-onions": {
    mode: "cover",
    scale: 1.06,
    objectPosition: "center",
  },

  "green-peppers": {
    mode: "cover",
    scale: 1.06,
    objectPosition: "center",
  },

  watermelon: {
    mode: "cover",
    scale: 1.06,
    objectPosition: "center",
  },

  /**
   * Illustrations and packaged products.
   * These remain fully visible inside a clean retail stage.
   */
  "jam-tomatoes": {
    mode: "packshot",
    scale: 1.15,
    padding: "4%",
  },

  tomatoes: {
    mode: "packshot",
    scale: 1.15,
    padding: "4%",
  },

  "baby-spinach": {
    mode: "packshot",
    scale: 1.1,
    padding: "6%",
  },

  "fresh-carrots": {
    mode: "packshot",
    scale: 1.12,
    padding: "5%",
  },
};

const packshotKeywords = [
  "milk",
  "egg",
  "cheese",
  "yoghurt",
  "yogurt",
  "butter",
  "cream",
  "juice",
  "bread",
  "loaf",
  "roll",
  "croissant",
  "rusk",
  "bottle",
  "carton",
  "packet",
  "tray",
  "box",
  "spinach",
];

function isLikelyPackshot(product: Product): boolean {
  const title = product.title.toLowerCase();

  return packshotKeywords.some((keyword) =>
    title.includes(keyword),
  );
}

export function getProductImagePresentation(
  product: Product,
): ProductImagePresentation {
  const override = productImageSettings[product.id];

  if (override) {
    const base =
      override.mode === "packshot"
        ? defaultPackshotPresentation
        : defaultCoverPresentation;

    return {
      ...base,
      ...override,
    };
  }

  return isLikelyPackshot(product)
    ? defaultPackshotPresentation
    : defaultCoverPresentation;
}
