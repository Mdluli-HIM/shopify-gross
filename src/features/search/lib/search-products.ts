import type { SearchCatalogProduct } from "@/features/search/data/search-catalog.generated";

const dealTerms = new Set([
  "deal",
  "deals",
  "offer",
  "offers",
  "sale",
  "special",
  "specials",
  "discount",
  "discounts",
  "promotion",
  "promotions",
]);

export function normalizeSearchText(
  value: string,
): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stemToken(
  token: string,
): string {
  if (
    token.length > 4 &&
    token.endsWith("ies")
  ) {
    return `${token.slice(0, -3)}y`;
  }

  if (
    token.length > 4 &&
    token.endsWith("oes")
  ) {
    return token.slice(0, -2);
  }

  if (
    token.length > 3 &&
    token.endsWith("s")
  ) {
    return token.slice(0, -1);
  }

  return token;
}

function getTokens(
  value: string,
): string[] {
  return normalizeSearchText(value)
    .split(" ")
    .filter(Boolean)
    .map(stemToken);
}

function getOfferLabel(
  product: SearchCatalogProduct,
): string {
  return typeof product.offerLabel ===
    "string"
    ? product.offerLabel
    : "";
}

function isDealQuery(
  tokens: string[],
): boolean {
  return tokens.some((token) =>
    dealTerms.has(token),
  );
}

function productIsOnSpecial(
  product: SearchCatalogProduct,
): boolean {
  return (
    typeof product.previousPrice ===
      "number" ||
    getOfferLabel(product).length > 0
  );
}

function productSearchText(
  product: SearchCatalogProduct,
): string {
  return [
    product.title,
    product.size,
    product.availability ?? "",
    getOfferLabel(product),
    ...product.searchKeywords,
  ].join(" ");
}

export function productMatchesSearch(
  product: SearchCatalogProduct,
  query: string,
): boolean {
  const queryTokens =
    getTokens(query);

  if (queryTokens.length === 0) {
    return false;
  }

  if (
    isDealQuery(queryTokens) &&
    productIsOnSpecial(product)
  ) {
    return true;
  }

  const productTokens =
    getTokens(
      productSearchText(product),
    );

  return queryTokens.every(
    (queryToken) =>
      productTokens.some(
        (productToken) =>
          productToken.startsWith(
            queryToken,
          ) ||
          queryToken.startsWith(
            productToken,
          ) ||
          productToken.includes(
            queryToken,
          ),
      ),
  );
}

function getSearchRank(
  product: SearchCatalogProduct,
  query: string,
): number {
  const normalizedQuery =
    normalizeSearchText(query);

  const normalizedTitle =
    normalizeSearchText(
      product.title,
    );

  const queryTokens =
    getTokens(query);

  if (
    isDealQuery(queryTokens) &&
    productIsOnSpecial(product)
  ) {
    return 0;
  }

  if (
    normalizedTitle ===
    normalizedQuery
  ) {
    return 0;
  }

  if (
    normalizedTitle.startsWith(
      normalizedQuery,
    )
  ) {
    return 1;
  }

  if (
    normalizedTitle.includes(
      normalizedQuery,
    )
  ) {
    return 2;
  }

  return 3;
}

export function searchProducts(
  products: SearchCatalogProduct[],
  query: string,
  limit = 30,
): SearchCatalogProduct[] {
  const cleanQuery =
    query.trim();

  if (!cleanQuery) {
    return [];
  }

  return products
    .filter((product) =>
      productMatchesSearch(
        product,
        cleanQuery,
      ),
    )
    .sort((first, second) => {
      const rankDifference =
        getSearchRank(
          first,
          cleanQuery,
        ) -
        getSearchRank(
          second,
          cleanQuery,
        );

      if (rankDifference !== 0) {
        return rankDifference;
      }

      return first.title.localeCompare(
        second.title,
      );
    })
    .slice(0, limit);
}
