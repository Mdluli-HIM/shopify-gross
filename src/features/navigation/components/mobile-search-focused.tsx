"use client";

import {
  ArrowLeft,
  Minus,
  Plus,
  Search,
  X,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { RefObject } from "react";
import {
  useMemo,
  useState,
} from "react";

import { ProductArtwork } from "@/features/home/components/product-artwork";
import {
  searchCatalog,
  type SearchCatalogProduct,
} from "@/features/search/data/search-catalog.generated";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

type MobileSearchFocusedProps = {
  open: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  deliveryLocation: string;
  onClose: () => void;
  onChangeLocation: () => void;
};

const defaultRecentSearches = [
  "Bananas",
  "Avocados",
  "Full Cream Milk",
  "Braai Pack",
  "Rooibos Tea",
];

const trendingSearches = [
  "Summer Fruits",
  "Banting Essentials",
  "Braai Day Specials",
  "Baby Products",
];

function normalizeSearchText(
  value: string,
): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(
      /[\u0300-\u036f]/g,
      "",
    )
    .replace(/&/g, " and ")
    .replace(
      /[^a-z0-9]+/g,
      " ",
    )
    .replace(/\s+/g, " ")
    .trim();
}

function stemSearchToken(
  value: string,
): string {
  if (
    value.length > 4 &&
    value.endsWith("ies")
  ) {
    return `${value.slice(0, -3)}y`;
  }

  if (
    value.length > 4 &&
    value.endsWith("oes")
  ) {
    return value.slice(0, -2);
  }

  if (
    value.length > 4 &&
    value.endsWith("es")
  ) {
    return value.slice(0, -2);
  }

  if (
    value.length > 3 &&
    value.endsWith("s")
  ) {
    return value.slice(0, -1);
  }

  return value;
}

function getSearchTokens(
  value: string,
): string[] {
  return normalizeSearchText(value)
    .split(" ")
    .filter(Boolean)
    .map(stemSearchToken);
}

function productSearchValues(
  product: SearchCatalogProduct,
): string[] {
  return [
    product.title,
    product.size,
    product.availability ?? "",
    ...product.searchKeywords,
  ];
}

function matchesSearch(
  product: SearchCatalogProduct,
  query: string,
): boolean {
  const queryTokens =
    getSearchTokens(query);

  if (queryTokens.length === 0) {
    return false;
  }

  const productTokens =
    getSearchTokens(
      productSearchValues(
        product,
      ).join(" "),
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

function productSearchRank(
  product: SearchCatalogProduct,
  query: string,
): number {
  const normalizedQuery =
    normalizeSearchText(query);

  const normalizedTitle =
    normalizeSearchText(
      product.title,
    );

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

export function MobileSearchFocused({
  open,
  inputRef,
  deliveryLocation,
  onClose,
  onChangeLocation,
}: MobileSearchFocusedProps) {
  const router = useRouter();

  const [query, setQuery] =
    useState("");

  const [
    recentSearches,
    setRecentSearches,
  ] = useState(
    defaultRecentSearches,
  );

  const isTyping =
    query.trim().length > 0;

  const productResults = useMemo(() => {
    if (!isTyping) {
      return [];
    }

    return searchCatalog
      .filter((product) =>
        matchesSearch(
          product,
          query,
        ),
      )
      .sort((first, second) => {
        const rankDifference =
          productSearchRank(
            first,
            query,
          ) -
          productSearchRank(
            second,
            query,
          );

        if (rankDifference !== 0) {
          return rankDifference;
        }

        return first.title.localeCompare(
          second.title,
        );
      })
      .slice(0, 12);
  }, [
    isTyping,
    query,
  ]);

  const suggestions = useMemo(() => {
    const seenTitles =
      new Set<string>();

    return productResults
      .filter((product) => {
        const normalizedTitle =
          normalizeSearchText(
            product.title,
          );

        if (
          seenTitles.has(
            normalizedTitle,
          )
        ) {
          return false;
        }

        seenTitles.add(
          normalizedTitle,
        );

        return true;
      })
      .slice(0, 3)
      .map((product) =>
        product.title,
      );
  }, [productResults]);

  function rememberSearch(
    term: string,
  ) {
    const cleanTerm = term.trim();

    if (!cleanTerm) {
      return;
    }

    const nextSearches = [
      cleanTerm,
      ...recentSearches.filter(
        (recentSearch) =>
          normalizeSearchText(
            recentSearch,
          ) !==
          normalizeSearchText(
            cleanTerm,
          ),
      ),
    ].slice(0, 6);

    setRecentSearches(
      nextSearches,
    );

    window.localStorage.setItem(
      "freshdash-recent-searches",
      JSON.stringify(
        nextSearches,
      ),
    );
  }

  function selectSearchTerm(
    term: string,
  ) {
    setQuery(term);
    rememberSearch(term);

    window.requestAnimationFrame(
      () => {
        inputRef.current?.focus({
          preventScroll: true,
        });
      },
    );
  }

  function submitFullSearch() {
    const cleanQuery =
      query.trim();

    if (!cleanQuery) {
      return;
    }

    rememberSearch(cleanQuery);
    inputRef.current?.blur();
    onClose();

    router.push(
      `/search?q=${encodeURIComponent(
        cleanQuery,
      )}`,
    );
  }

  function clearSearch() {
    setQuery("");

    window.requestAnimationFrame(
      () => {
        inputRef.current?.focus({
          preventScroll: true,
        });
      },
    );
  }

  function closeSearch() {
    setQuery("");
    inputRef.current?.blur();
    onClose();
  }

  return (
    <section
      aria-hidden={!open}
      aria-label="Mobile product search"
      className={cn(
        "fixed inset-x-0 top-0 z-[90] bg-white lg:hidden",
        "bottom-[calc(76px+env(safe-area-inset-bottom))]",
        "overflow-y-auto overscroll-contain",
        "transition-[opacity,transform] duration-[260ms]",
        "ease-[cubic-bezier(0.22,1,0.36,1)]",
        "motion-reduce:transition-none",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      <header className="sticky top-0 z-20 border-b border-[#E2E8ED] bg-white">
        <div className="px-3 pt-[max(10px,env(safe-area-inset-top))] min-[390px]:px-4">
          <div className="flex min-h-[72px] items-center gap-2">
            <button
              type="button"
              aria-label="Close product search"
              onClick={closeSearch}
              className="grid size-[42px] shrink-0 place-items-center rounded-full transition active:bg-[#F1F5F2]"
            >
              <ArrowLeft
                className="size-[24px]"
                strokeWidth={2.3}
              />
            </button>

            <label className="flex h-[54px] min-w-0 flex-1 items-center gap-2 rounded-full border border-[#CBD8E1] bg-white px-4 shadow-[0_3px_13px_rgba(15,23,42,0.04)] focus-within:border-[var(--primary-green)] focus-within:ring-2 focus-within:ring-[#DDF2E4]">
              <Search
                aria-hidden="true"
                className="size-[22px] shrink-0 text-[#8294AB]"
                strokeWidth={2.4}
              />

              <input
                ref={inputRef}
                type="text"
                value={query}
                aria-label="Search products and brands"
                placeholder="Search products and brands"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                enterKeyHint="search"
                onChange={(event) =>
                  setQuery(
                    event.target.value,
                  )
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter"
                  ) {
                    submitFullSearch();
                  }

                  if (
                    event.key === "Escape"
                  ) {
                    closeSearch();
                  }
                }}
                className="min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:text-[#91A0B5]"
              />

              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={clearSearch}
                  className="grid size-8 shrink-0 place-items-center rounded-full text-[#718198] active:bg-[#F1F5F2]"
                >
                  <X
                    className="size-[17px]"
                    strokeWidth={2.8}
                  />
                </button>
              )}
            </label>
          </div>

          <div className="flex min-h-[60px] items-center gap-2.5">
            <span className="grid size-[24px] shrink-0 place-items-center rounded-full border-2 border-[var(--primary-green)] text-[var(--primary-green)]">
              <span className="size-1.5 rounded-full bg-[var(--primary-green)]" />
            </span>

            <p className="min-w-0 flex-1 truncate text-[13px] font-bold min-[390px]:text-[14px]">
              Delivering to:{" "}
              <span className="font-extrabold">
                {deliveryLocation}
              </span>
            </p>

            <button
              type="button"
              onClick={onChangeLocation}
              className="shrink-0 px-1 py-2 text-[13px] font-extrabold text-[var(--primary-green)] min-[390px]:text-[14px]"
            >
              Change
            </button>
          </div>
        </div>
      </header>

      <main
        aria-live="polite"
        className="mx-auto w-full max-w-[640px] px-5 pb-10 pt-6 min-[390px]:px-6"
      >
        {isTyping ? (
          <TypingSearchState
            query={query}
            suggestions={suggestions}
            products={productResults}
            onSelectSuggestion={
              selectSearchTerm
            }
            onViewAll={
              submitFullSearch
            }
          />
        ) : (
          <FocusedSearchState
            recentSearches={
              recentSearches
            }
            onSelectTerm={
              selectSearchTerm
            }
          />
        )}
      </main>
    </section>
  );
}

function FocusedSearchState({
  recentSearches,
  onSelectTerm,
}: {
  recentSearches: string[];
  onSelectTerm: (
    term: string,
  ) => void;
}) {
  return (
    <>
      <SearchChipSection
        title="Recent Searches"
        terms={recentSearches}
        onSelect={onSelectTerm}
      />

      <SearchChipSection
        title="Trending Now"
        terms={trendingSearches}
        onSelect={onSelectTerm}
        className="mt-10"
      />

      <section className="mt-9">
        <h2 className="text-[20px] font-extrabold tracking-[-0.025em]">
          Popular Categories
        </h2>

        <button
          type="button"
          onClick={() =>
            onSelectTerm("Beverages")
          }
          className="mt-5 flex min-h-[92px] w-full items-center gap-4 rounded-[16px] bg-[#F1F4F2] px-4 text-left active:bg-[#E8EFEB]"
        >
          <span className="relative size-[62px] shrink-0 overflow-hidden rounded-[9px] bg-white">
            <Image
              src="/images/navigation/beverages.svg"
              alt="Assorted beverages"
              fill
              sizes="62px"
              className="object-cover"
            />
          </span>

          <span className="text-[18px] font-extrabold">
            Beverages
          </span>
        </button>
      </section>
    </>
  );
}

function TypingSearchState({
  query,
  suggestions,
  products,
  onSelectSuggestion,
  onViewAll,
}: {
  query: string;
  suggestions: string[];
  products: SearchCatalogProduct[];
  onSelectSuggestion: (
    term: string,
  ) => void;
  onViewAll: () => void;
}) {
  return (
    <>
      <p className="sr-only">
        Showing results for {query}
      </p>

      <div className="space-y-1">
        {suggestions.map(
          (suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() =>
                onSelectSuggestion(
                  suggestion,
                )
              }
              className="flex min-h-[52px] w-full items-center gap-4 rounded-[9px] text-left active:bg-[#F1F6F3]"
            >
              <Search
                aria-hidden="true"
                className="size-[20px] shrink-0 text-[#718198]"
                strokeWidth={2.4}
              />

              <span className="text-[17px] font-extrabold text-[var(--primary-green)]">
                {suggestion}
              </span>
            </button>
          ),
        )}
      </div>

      <div className="my-5 border-t border-[#DDE5EA]" />

      <h2 className="text-[20px] font-extrabold tracking-[-0.025em]">
        Product Results
      </h2>

      {products.length > 0 ? (
        <div className="mt-5 space-y-3">
          {products.map((product) => (
            <MobileSearchProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-[16px] font-extrabold">
            No matching products
          </p>

          <p className="mt-1 text-[13px] text-[#718198]">
            Search the full catalogue for
            “{query.trim()}”.
          </p>

          <button
            type="button"
            onClick={onViewAll}
            className="mt-5 h-[46px] rounded-full border border-[var(--primary-green)] px-6 text-[13px] font-extrabold text-[var(--primary-green)]"
          >
            View all results
          </button>
        </div>
      )}
    </>
  );
}

function MobileSearchProductCard({
  product,
}: {
  product: SearchCatalogProduct;
}) {
  const addItem = useCartStore(
    (state) => state.addItem,
  );

  const increaseItem = useCartStore(
    (state) => state.increaseItem,
  );

  const decreaseItem = useCartStore(
    (state) => state.decreaseItem,
  );

  const quantity = useCartStore(
    (state) =>
      state.items[product.id]
        ?.quantity ?? 0,
  );

  return (
    <article className="flex min-h-[112px] items-center gap-3 rounded-[15px] border border-[#DCE5EB] bg-white px-3 py-3 min-[390px]:min-h-[120px] min-[390px]:gap-4">
      <div className="relative size-[76px] shrink-0 overflow-hidden rounded-[10px] bg-[#F3F5F3] min-[390px]:size-[84px]">
        <ProductArtwork
          product={product}
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-[15px] font-extrabold leading-[19px] min-[390px]:text-[16px] min-[390px]:leading-5">
          {product.title}
        </h3>

        <p className="mt-1 text-[17px] font-extrabold leading-none text-[var(--primary-green)] min-[390px]:text-[18px]">
          {formatMoney(product.price)}
        </p>

        {product.previousPrice && (
          <p className="mt-1 text-[10px] font-semibold text-[#718198]">
            Was{" "}
            {formatMoney(
              product.previousPrice,
            )}
          </p>
        )}
      </div>

      {quantity === 0 ? (
        <button
          type="button"
          aria-label={`Add ${product.title} to cart`}
          onClick={() =>
            addItem(product)
          }
          className="h-[46px] min-w-[66px] shrink-0 rounded-[9px] bg-[var(--primary-green)] px-3 text-[14px] font-extrabold text-white active:scale-[0.97] min-[390px]:min-w-[76px]"
        >
          Add
        </button>
      ) : (
        <div
          role="group"
          aria-label={`Change ${product.title} quantity`}
          className="flex h-[46px] shrink-0 items-center overflow-hidden rounded-[10px] bg-[var(--primary-green)] text-white min-[390px]:h-[48px]"
        >
          <button
            type="button"
            aria-label={`Decrease ${product.title} quantity`}
            onClick={() =>
              decreaseItem(product.id)
            }
            className="grid h-full w-[34px] place-items-center active:bg-white/20 min-[390px]:w-[38px]"
          >
            <Minus
              className="size-4"
              strokeWidth={2.8}
            />
          </button>

          <span className="min-w-[24px] text-center text-[13px] font-extrabold tabular-nums min-[390px]:min-w-[28px]">
            {quantity}
          </span>

          <button
            type="button"
            aria-label={`Increase ${product.title} quantity`}
            onClick={() =>
              increaseItem(product.id)
            }
            className="grid h-full w-[34px] place-items-center active:bg-white/20 min-[390px]:w-[38px]"
          >
            <Plus
              className="size-4"
              strokeWidth={2.8}
            />
          </button>
        </div>
      )}
    </article>
  );
}

function SearchChipSection({
  title,
  terms,
  onSelect,
  className,
}: {
  title: string;
  terms: string[];
  onSelect: (
    term: string,
  ) => void;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="text-[20px] font-extrabold tracking-[-0.025em]">
        {title}
      </h2>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {terms.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() =>
              onSelect(term)
            }
            className="min-h-[42px] rounded-full bg-[#F1F4F2] px-4 py-2 text-[15px] font-bold active:bg-[#E5ECE8]"
          >
            {term}
          </button>
        ))}
      </div>
    </section>
  );
}
