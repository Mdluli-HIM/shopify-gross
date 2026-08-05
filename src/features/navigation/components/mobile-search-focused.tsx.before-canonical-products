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

import type { Product } from "@/features/home/types";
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

type SearchSuggestion = {
  id: string;
  label: string;
  keywords: string[];
};

type SearchProduct = Product & {
  searchKeywords: string[];
};

const defaultRecentSearches = [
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

const searchSuggestions: SearchSuggestion[] = [
  {
    id: "avocados",
    label: "avocados",
    keywords: [
      "avo",
      "avocado",
      "avocados",
      "fresh avocado",
      "ripe avocado",
    ],
  },
  {
    id: "avocado-oil",
    label: "avocado Oil",
    keywords: [
      "avo",
      "avocado",
      "avocado oil",
      "avo oil",
      "oil",
    ],
  },
  {
    id: "bananas",
    label: "bananas",
    keywords: [
      "ba",
      "banana",
      "bananas",
      "fruit",
    ],
  },
  {
    id: "baby-products",
    label: "baby products",
    keywords: [
      "ba",
      "baby",
      "baby products",
      "nappies",
    ],
  },
  {
    id: "full-cream-milk",
    label: "full cream milk",
    keywords: [
      "milk",
      "full cream milk",
      "dairy",
    ],
  },
];

const searchableProducts: SearchProduct[] = [
  {
    id: "search-ripe-avocados",
    title: "Ripe Avocados (3 pack)",
    size: "3 pack",
    price: 29.99,
    image:
      "/images/search/ripe-avocados.svg",
    availability: "Available today",
    searchKeywords: [
      "avo",
      "avocado",
      "avocados",
      "ripe avocados",
      "fresh produce",
    ],
  },
  {
    id: "search-large-avocado",
    title: "Large Avocados (single)",
    size: "1 each",
    price: 12.99,
    image:
      "/images/search/large-avocado.svg",
    availability: "Available today",
    searchKeywords: [
      "avo",
      "avocado",
      "avocados",
      "large avocado",
      "single avocado",
    ],
  },
  {
    id: "search-avocado-oil",
    title: "Avo Oil 500ml",
    size: "500ml",
    price: 54.99,
    image:
      "/images/search/avocado-oil.svg",
    availability: "Available today",
    searchKeywords: [
      "avo",
      "avocado",
      "avocados",
      "avocado oil",
      "avo oil",
      "oil",
    ],
  },
  {
    id: "search-ripe-bananas",
    title: "Ripe Bananas",
    size: "1 kg",
    price: 12,
    previousPrice: 18,
    image:
      "/images/search/ripe-bananas.svg",
    availability: "Available today",
    searchKeywords: [
      "ba",
      "bana",
      "banana",
      "bananas",
      "ripe banana",
      "ripe bananas",
      "fresh banana",
      "fresh bananas",
      "fruit",
      "fresh produce",
    ],
  },
];


function normalizeSearchText(
  value: string,
): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeSearchToken(
  token: string,
): string {
  if (
    token.length > 3 &&
    token.endsWith("s")
  ) {
    return token.slice(0, -1);
  }

  return token;
}

function getSearchTokens(
  value: string,
): string[] {
  return normalizeSearchText(value)
    .split(" ")
    .filter(Boolean)
    .map(normalizeSearchToken);
}

function matchesSearch(
  query: string,
  values: string[],
): boolean {
  const queryTokens =
    getSearchTokens(query);

  if (queryTokens.length === 0) {
    return false;
  }

  const valueTokens =
    getSearchTokens(
      values.join(" "),
    );

  return queryTokens.every(
    (queryToken) =>
      valueTokens.some(
        (valueToken) =>
          valueToken.startsWith(
            queryToken,
          ) ||
          queryToken.startsWith(
            valueToken,
          ),
      ),
  );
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
  ] = useState<string[]>(
    defaultRecentSearches,
  );

  const normalizedQuery =
    query.trim().toLowerCase();

  const isTyping =
    normalizedQuery.length > 0;

  const suggestions = useMemo(() => {
    if (!isTyping) {
      return [];
    }

    return searchSuggestions
      .filter((suggestion) => {
        return matchesSearch(
          normalizedQuery,
          [
            suggestion.label,
            ...suggestion.keywords,
          ],
        );
      })
      .slice(0, 3);
  }, [
    isTyping,
    normalizedQuery,
  ]);

  const productResults = useMemo(() => {
    if (!isTyping) {
      return [];
    }

    return searchableProducts.filter(
      (product) => {
        return matchesSearch(
          normalizedQuery,
          [
            product.title,
            product.size,
            ...product.searchKeywords,
          ],
        );
      },
    );
  }, [
    isTyping,
    normalizedQuery,
  ]);

  function rememberSearch(
    term: string,
  ) {
    const normalizedTerm = term.trim();

    if (!normalizedTerm) {
      return;
    }

    const updatedSearches = [
      normalizedTerm,
      ...recentSearches.filter(
        (recentSearch) =>
          recentSearch.toLowerCase() !==
          normalizedTerm.toLowerCase(),
      ),
    ].slice(0, 6);

    setRecentSearches(
      updatedSearches,
    );

    window.localStorage.setItem(
      "freshdash-recent-searches",
      JSON.stringify(updatedSearches),
    );
  }

  function selectSearchTerm(
    term: string,
  ) {
    setQuery(term);
    rememberSearch(term);

    window.requestAnimationFrame(() => {
      inputRef.current?.focus({
        preventScroll: true,
      });
    });
  }

  function submitFullSearch() {
    const normalizedTerm = query.trim();

    if (!normalizedTerm) {
      return;
    }

    rememberSearch(normalizedTerm);
    inputRef.current?.blur();
    onClose();

    router.push(
      `/search?q=${encodeURIComponent(
        normalizedTerm,
      )}`,
    );
  }

  function clearQuery() {
    setQuery("");

    window.requestAnimationFrame(() => {
      inputRef.current?.focus({
        preventScroll: true,
      });
    });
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
              className="grid size-[42px] shrink-0 place-items-center rounded-full text-[var(--text-primary)] transition active:bg-[#F1F5F2]"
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
                  setQuery(event.target.value)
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
                className="min-w-0 flex-1 bg-transparent text-[16px] font-medium text-[var(--text-primary)] outline-none placeholder:text-[#91A0B5]"
              />

              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={clearQuery}
                  className="grid size-8 shrink-0 place-items-center rounded-full text-[#718198] transition active:bg-[#F1F5F2]"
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

            <p className="min-w-0 flex-1 truncate text-[13px] font-bold text-[var(--text-primary)] min-[390px]:text-[14px]">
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
        <h2 className="text-[20px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
          Popular Categories
        </h2>

        <button
          type="button"
          onClick={() =>
            onSelectTerm("Beverages")
          }
          className="mt-5 flex min-h-[92px] w-full items-center gap-4 rounded-[16px] bg-[#F1F4F2] px-4 text-left outline-none transition active:scale-[0.99] active:bg-[#E8EFEB] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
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

          <span className="text-[18px] font-extrabold text-[var(--text-primary)]">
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
  suggestions: SearchSuggestion[];
  products: SearchProduct[];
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
              key={suggestion.id}
              type="button"
              onClick={() =>
                onSelectSuggestion(
                  suggestion.label,
                )
              }
              className="flex min-h-[52px] w-full items-center gap-4 rounded-[9px] text-left outline-none transition active:bg-[#F1F6F3] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
            >
              <Search
                aria-hidden="true"
                className="size-[20px] shrink-0 text-[#718198]"
                strokeWidth={2.4}
              />

              <span className="text-[17px] font-extrabold text-[var(--primary-green)]">
                {suggestion.label}
              </span>
            </button>
          ),
        )}
      </div>

      <div className="my-5 border-t border-[#DDE5EA]" />

      <h2 className="text-[20px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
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
          <p className="text-[16px] font-extrabold text-[var(--text-primary)]">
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
  product: SearchProduct;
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
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="84px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-[15px] font-extrabold leading-[19px] text-[var(--text-primary)] min-[390px]:text-[16px] min-[390px]:leading-5">
          {product.title}
        </h3>

        <p className="mt-1 text-[17px] font-extrabold leading-none text-[var(--primary-green)] min-[390px]:text-[18px]">
          {formatMoney(product.price)}
        </p>

        {quantity > 0 && (
          <p
            aria-live="polite"
            className="mt-1 text-[10px] font-bold text-[#64748B] min-[390px]:text-[11px]"
          >
            {quantity}{" "}
            {quantity === 1
              ? "item"
              : "items"}{" "}
            in cart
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
          className="h-[46px] min-w-[66px] shrink-0 rounded-[9px] bg-[var(--primary-green)] px-3 text-[14px] font-extrabold text-white outline-none transition active:scale-[0.97] active:bg-[var(--primary-green-dark)] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)] focus-visible:ring-offset-2 min-[390px]:min-w-[76px] min-[390px]:text-[15px]"
        >
          Add
        </button>
      ) : (
        <div
          role="group"
          aria-label={`Change ${product.title} quantity`}
          className="flex h-[46px] shrink-0 items-center overflow-hidden rounded-[10px] bg-[var(--primary-green)] text-white shadow-[0_4px_12px_rgba(27,122,61,0.16)] min-[390px]:h-[48px]"
        >
          <button
            type="button"
            aria-label={`Decrease ${product.title} quantity`}
            onClick={() =>
              decreaseItem(product.id)
            }
            className="grid h-full w-[36px] place-items-center outline-none transition hover:bg-white/10 active:bg-white/20 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white min-[390px]:w-[40px]"
          >
            <Minus
              aria-hidden="true"
              className="size-[16px]"
              strokeWidth={2.8}
            />
          </button>

          <span
            aria-live="polite"
            className="min-w-[24px] text-center text-[13px] font-extrabold tabular-nums min-[390px]:min-w-[28px] min-[390px]:text-[14px]"
          >
            {quantity}
          </span>

          <button
            type="button"
            aria-label={`Increase ${product.title} quantity`}
            onClick={() =>
              increaseItem(product.id)
            }
            className="grid h-full w-[36px] place-items-center outline-none transition hover:bg-white/10 active:bg-white/20 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white min-[390px]:w-[40px]"
          >
            <Plus
              aria-hidden="true"
              className="size-[16px]"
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
      <h2 className="text-[20px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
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
            className="min-h-[42px] rounded-full bg-[#F1F4F2] px-4 py-2 text-[15px] font-bold leading-5 text-[var(--text-primary)] outline-none transition active:scale-[0.98] active:bg-[#E5ECE8] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
          >
            {term}
          </button>
        ))}
      </div>
    </section>
  );
}
