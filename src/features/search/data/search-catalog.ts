import {
  bakeryProducts,
  dairyProducts,
  freshProducts,
  meatProducts,
} from "@/features/home/data/home-data";
import { freshProduceProducts } from "@/features/catalog/data/fresh-produce-collection";
import type { Product } from "@/features/home/types";

export type SearchableProduct = Product & {
  category: string;
  keywords: string[];
};

function addSearchMetadata(
  products: Product[],
  category: string,
  keywords: string[],
): SearchableProduct[] {
  return products.map((product) => ({
    ...product,
    category,
    keywords: [
      ...keywords,
      product.title,
      product.size,
      product.availability ?? "",
    ],
  }));
}

const combinedProducts: SearchableProduct[] = [
  ...addSearchMetadata(
    freshProduceProducts,
    "Fresh Fruit & Vegetables",
    [
      "fresh",
      "fruit",
      "vegetable",
      "vegetables",
      "produce",
      "organic",
      "greens",
    ],
  ),
  ...addSearchMetadata(
    freshProducts,
    "Fresh Items",
    [
      "fresh",
      "fruit",
      "vegetable",
      "produce",
    ],
  ),
  ...addSearchMetadata(
    dairyProducts,
    "Dairy & Eggs",
    [
      "dairy",
      "milk",
      "eggs",
      "cheese",
      "yoghurt",
      "butter",
      "amasi",
    ],
  ),
  ...addSearchMetadata(
    bakeryProducts,
    "Bakery",
    [
      "bakery",
      "bread",
      "rolls",
      "croissant",
      "loaf",
      "rusks",
    ],
  ),
  ...addSearchMetadata(
    meatProducts,
    "Meat & Poultry",
    [
      "meat",
      "poultry",
      "chicken",
      "beef",
      "pork",
      "lamb",
      "boerewors",
    ],
  ),
];

export const searchableProducts = Array.from(
  new Map(
    combinedProducts.map((product) => [
      product.id,
      product,
    ]),
  ).values(),
);

function normalize(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ");
}

function normalizeToken(token: string): string {
  const normalized = normalize(token);

  if (
    normalized.length > 3 &&
    normalized.endsWith("s")
  ) {
    return normalized.slice(0, -1);
  }

  return normalized;
}

export function searchProducts(
  query: string,
): SearchableProduct[] {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return [];
  }

  const queryTokens = normalizedQuery
    .split(" ")
    .filter(Boolean)
    .map(normalizeToken);

  return searchableProducts.filter((product) => {
    const searchableText = normalize(
      [
        product.title,
        product.category,
        product.size,
        product.availability,
        ...product.keywords,
      ].join(" "),
    );

    const searchableTokens = searchableText
      .split(" ")
      .filter(Boolean)
      .map(normalizeToken);

    return queryTokens.every((queryToken) =>
      searchableTokens.some(
        (productToken) =>
          productToken.includes(queryToken) ||
          queryToken.includes(productToken),
      ),
    );
  });
}

export const popularSearches = [
  "Bananas",
  "Milk",
  "Eggs",
  "Bread",
  "Chicken",
  "Apples",
  "Coffee",
  "Vegetables",
];
