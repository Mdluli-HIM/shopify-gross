"use client";

import {
  ArrowLeft,
  Minus,
  Plus,
  Search,
  SearchX,
  Sparkles,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { ProductArtwork } from "@/features/home/components/product-artwork";
import {
  searchCatalog,
  type SearchCatalogProduct,
} from "@/features/search/data/search-catalog.generated";
import { searchProducts } from "@/features/search/lib/search-products";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

type SearchPageClientProps = {
  initialQuery: string;
};

const popularSearches = [
  "Bananas",
  "Milk",
  "Eggs",
  "Bread",
  "Chicken",
  "Apples",
  "Carrots",
  "Vegetables",
];

function updateBrowserUrl(
  query: string,
) {
  const url = new URL(
    window.location.href,
  );

  const cleanQuery =
    query.trim();

  if (cleanQuery) {
    url.searchParams.set(
      "q",
      cleanQuery,
    );
  } else {
    url.searchParams.delete("q");
  }

  window.history.replaceState(
    window.history.state,
    "",
    `${url.pathname}${url.search}`,
  );
}

export function SearchPageClient({
  initialQuery,
}: SearchPageClientProps) {
  const router = useRouter();

  const [query, setQuery] =
    useState(initialQuery);

  const cleanQuery =
    query.trim();

  const results = useMemo(
    () =>
      searchProducts(
        searchCatalog,
        query,
        30,
      ),
    [query],
  );

  const suggestions = useMemo(
    () =>
      results
        .slice(0, 4)
        .map((product) =>
          product.title,
        ),
    [results],
  );

  useEffect(() => {
    updateBrowserUrl(query);
  }, [query]);

  useEffect(() => {
    function handlePopState() {
      const params =
        new URLSearchParams(
          window.location.search,
        );

      setQuery(
        params.get("q") ?? "",
      );
    }

    window.addEventListener(
      "popstate",
      handlePopState,
    );

    return () => {
      window.removeEventListener(
        "popstate",
        handlePopState,
      );
    };
  }, []);

  function selectSearch(
    value: string,
  ) {
    setQuery(value);
  }

  return (
    <main className="min-h-[calc(100dvh-76px)] bg-[#F5F8FA] pb-24">
      <header className="sticky top-0 z-30 border-b border-[#DCE5EB] bg-white">
        <div className="mx-auto flex min-h-[72px] w-full max-w-[720px] items-center gap-2 px-3 min-[390px]:px-4">
          <button
            type="button"
            aria-label="Go back"
            onClick={() =>
              router.back()
            }
            className="grid size-[42px] shrink-0 place-items-center rounded-full text-[var(--text-primary)] transition active:bg-[#F1F4F2]"
          >
            <ArrowLeft
              className="size-[23px]"
              strokeWidth={2.4}
            />
          </button>

          <label className="flex h-[52px] min-w-0 flex-1 items-center gap-2 rounded-full border border-[#CBD8E1] bg-white px-4 shadow-[0_3px_13px_rgba(15,23,42,0.04)] focus-within:border-[var(--primary-green)] focus-within:ring-2 focus-within:ring-[#DDF2E4]">
            <Search
              aria-hidden="true"
              className="size-[21px] shrink-0 text-[#8294AB]"
              strokeWidth={2.4}
            />

            <input
              type="text"
              value={query}
              autoFocus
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
              className="min-w-0 flex-1 bg-transparent text-[16px] font-medium text-[var(--text-primary)] outline-none placeholder:text-[#91A0B5]"
            />

            {query.length > 0 && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() =>
                  setQuery("")
                }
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
      </header>

      <div className="mx-auto w-full max-w-[720px] px-4 py-6 min-[390px]:px-5">
        {!cleanQuery ? (
          <SearchWelcome
            onSearch={selectSearch}
          />
        ) : (
          <>
            {suggestions.length > 0 && (
              <SearchSuggestions
                suggestions={
                  suggestions
                }
                onSearch={
                  selectSearch
                }
              />
            )}

            {results.length > 0 ? (
              <SearchResults
                query={query}
                products={results}
              />
            ) : (
              <NoResults
                query={query}
                onClear={() =>
                  setQuery("")
                }
                onSearch={
                  selectSearch
                }
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}

function SearchWelcome({
  onSearch,
}: {
  onSearch: (value: string) => void;
}) {
  return (
    <section className="rounded-[18px] border border-[#DCE5EB] bg-white p-5">
      <div className="flex items-center gap-2">
        <Sparkles
          aria-hidden="true"
          className="size-[21px] text-[var(--primary-green)]"
          strokeWidth={2.3}
        />

        <h1 className="text-[19px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
          What are you shopping for?
        </h1>
      </div>

      <p className="mt-2 text-[13px] leading-5 text-[#718198]">
        Search groceries, fresh
        produce and household
        essentials.
      </p>

      <p className="mt-7 text-[13px] font-extrabold text-[var(--text-primary)]">
        Popular searches
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {popularSearches.map(
          (item) => (
            <button
              key={item}
              type="button"
              onClick={() =>
                onSearch(item)
              }
              className="min-h-[40px] rounded-full border border-[#D5E0E6] bg-[#F8FAFB] px-4 text-[14px] font-bold text-[var(--text-primary)] active:bg-[#EDF3EF]"
            >
              {item}
            </button>
          ),
        )}
      </div>
    </section>
  );
}

function SearchSuggestions({
  suggestions,
  onSearch,
}: {
  suggestions: string[];
  onSearch: (value: string) => void;
}) {
  return (
    <div className="mb-5 border-b border-[#DCE5EB] pb-4">
      {suggestions.map(
        (suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() =>
              onSearch(suggestion)
            }
            className="flex min-h-[48px] w-full items-center gap-3 rounded-[9px] text-left active:bg-[#EFF5F1]"
          >
            <Search
              aria-hidden="true"
              className="size-[19px] shrink-0 text-[#718198]"
              strokeWidth={2.3}
            />

            <span className="text-[15px] font-extrabold text-[var(--primary-green)]">
              {suggestion}
            </span>
          </button>
        ),
      )}
    </div>
  );
}

function SearchResults({
  query,
  products,
}: {
  query: string;
  products: SearchCatalogProduct[];
}) {
  return (
    <section>
      <h1 className="text-[21px] font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
        Product Results
      </h1>

      <p className="mt-1 text-[13px] text-[#718198]">
        {products.length}{" "}
        {products.length === 1
          ? "product"
          : "products"}{" "}
        found for “{query.trim()}”
      </p>

      <div className="mt-5 space-y-3">
        {products.map((product) => (
          <SearchProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

function NoResults({
  query,
  onClear,
  onSearch,
}: {
  query: string;
  onClear: () => void;
  onSearch: (value: string) => void;
}) {
  return (
    <section className="pt-14 text-center">
      <div className="mx-auto grid size-[78px] place-items-center rounded-full bg-white shadow-[0_8px_28px_rgba(15,23,42,0.06)]">
        <SearchX
          aria-hidden="true"
          className="size-[30px] text-[#8294AB]"
          strokeWidth={2.1}
        />
      </div>

      <h1 className="mt-6 text-[18px] font-extrabold text-[var(--text-primary)]">
        No products found for
        “{query.trim()}”
      </h1>

      <p className="mt-2 text-[13px] text-[#718198]">
        Check your spelling or try a
        broader search.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="mt-7 h-[50px] w-full rounded-full bg-[var(--primary-green)] px-6 text-[15px] font-extrabold text-white active:scale-[0.99]"
      >
        Clear search
      </button>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {popularSearches
          .slice(0, 4)
          .map((item) => (
            <button
              key={item}
              type="button"
              onClick={() =>
                onSearch(item)
              }
              className="min-h-[38px] rounded-full border border-[#D5E0E6] bg-white px-4 text-[13px] font-bold text-[var(--primary-green)]"
            >
              {item}
            </button>
          ))}
      </div>
    </section>
  );
}

function SearchProductCard({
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
    <article className="flex min-h-[116px] items-center gap-3 rounded-[16px] border border-[#DCE5EB] bg-white p-3 min-[390px]:gap-4">
      <div className="relative size-[80px] shrink-0 overflow-hidden rounded-[11px] bg-[#F1F4F2] min-[390px]:size-[88px]">
        <ProductArtwork
          product={product}
        />
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="line-clamp-2 text-[15px] font-extrabold leading-5 text-[var(--text-primary)] min-[390px]:text-[16px]">
          {product.title}
        </h2>

        <p className="mt-1 text-[17px] font-extrabold text-[var(--primary-green)]">
          {formatMoney(
            product.price,
          )}
        </p>

        {typeof product.previousPrice ===
          "number" && (
          <p className="mt-1 text-[11px] font-semibold text-[#718198] line-through">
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
          className="h-[46px] min-w-[68px] shrink-0 rounded-[9px] bg-[var(--primary-green)] px-3 text-[14px] font-extrabold text-white active:scale-[0.97]"
        >
          Add
        </button>
      ) : (
        <div
          role="group"
          aria-label={`Change ${product.title} quantity`}
          className="flex h-[46px] shrink-0 items-center overflow-hidden rounded-[10px] bg-[var(--primary-green)] text-white"
        >
          <button
            type="button"
            aria-label={`Decrease ${product.title} quantity`}
            onClick={() =>
              decreaseItem(product.id)
            }
            className="grid h-full w-[34px] place-items-center active:bg-white/20"
          >
            <Minus
              aria-hidden="true"
              className="size-4"
              strokeWidth={2.8}
            />
          </button>

          <span className="min-w-[24px] text-center text-[13px] font-extrabold tabular-nums">
            {quantity}
          </span>

          <button
            type="button"
            aria-label={`Increase ${product.title} quantity`}
            onClick={() =>
              increaseItem(product.id)
            }
            className="grid h-full w-[34px] place-items-center active:bg-white/20"
          >
            <Plus
              aria-hidden="true"
              className="size-4"
              strokeWidth={2.8}
            />
          </button>
        </div>
      )}
    </article>
  );
}
