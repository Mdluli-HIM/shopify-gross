"use client";

import {
  ArrowLeft,
  Minus,
  Plus,
  Search,
  SearchX,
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

type SearchResultsScreenProps = {
  initialQuery: string;
};

const suggestedSearches = [
  "Bananas",
  "Milk",
  "Eggs",
  "Bread",
];

function replaceUrlQuery(
  query: string,
) {
  const url = new URL(
    window.location.href,
  );

  const cleanQuery = query.trim();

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
    `${url.pathname}${url.search}${url.hash}`,
  );
}

export function SearchResultsScreen({
  initialQuery,
}: SearchResultsScreenProps) {
  const router = useRouter();

  const [query, setQuery] =
    useState(initialQuery);

  const cleanQuery = query.trim();

  const results = useMemo(
    () =>
      searchProducts(
        searchCatalog,
        query,
        30,
      ),
    [query],
  );

  useEffect(() => {
    function handleBrowserNavigation() {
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
      handleBrowserNavigation,
    );

    return () => {
      window.removeEventListener(
        "popstate",
        handleBrowserNavigation,
      );
    };
  }, []);

  function updateQuery(
    nextQuery: string,
  ) {
    setQuery(nextQuery);
    replaceUrlQuery(nextQuery);
  }

  function clearQuery() {
    updateQuery("");
  }

  return (
    <main className="min-h-[calc(100dvh-76px)] bg-[#F7F9FA] pb-24 lg:min-h-screen">
      <header className="sticky top-0 z-30 border-b border-[#DCE5EB] bg-white">
        <div className="mx-auto flex min-h-[72px] w-full max-w-[760px] items-center gap-2 px-3 min-[390px]:px-4">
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
                updateQuery(
                  event.target.value,
                )
              }
              className="min-w-0 flex-1 bg-transparent text-[16px] font-medium text-[var(--text-primary)] outline-none placeholder:text-[#91A0B5]"
            />

            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={clearQuery}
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
      </header>

      <div className="mx-auto w-full max-w-[760px] px-4 py-7 min-[390px]:px-5">
        {!cleanQuery ? (
          <EmptySearch
            onSearch={updateQuery}
          />
        ) : results.length > 0 ? (
          <SearchResults
            query={query}
            products={results}
          />
        ) : (
          <NoSearchResults
            query={query}
            onClear={clearQuery}
            onSearch={updateQuery}
          />
        )}
      </div>
    </main>
  );
}

function EmptySearch({
  onSearch,
}: {
  onSearch: (query: string) => void;
}) {
  return (
    <section>
      <h1 className="text-[22px] font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
        Search FreshDash
      </h1>

      <p className="mt-1 text-[14px] text-[#718198]">
        Search products, categories,
        brands and specials.
      </p>

      <SuggestedSearches
        onSearch={onSearch}
      />
    </section>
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
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-extrabold tracking-[-0.03em] text-[var(--text-primary)]">
            Search Results
          </h1>

          <p className="mt-1 text-[13px] font-medium text-[#718198]">
            {products.length}{" "}
            {products.length === 1
              ? "product"
              : "products"}{" "}
            found for “{query.trim()}”
          </p>
        </div>
      </div>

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

function NoSearchResults({
  query,
  onClear,
  onSearch,
}: {
  query: string;
  onClear: () => void;
  onSearch: (query: string) => void;
}) {
  return (
    <section className="pt-16 text-center">
      <div className="mx-auto grid size-[82px] place-items-center rounded-full bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        <SearchX
          className="size-[31px] text-[#8294AB]"
          strokeWidth={2.1}
        />
      </div>

      <h1 className="mt-6 text-[19px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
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

      <SuggestedSearches
        onSearch={onSearch}
      />
    </section>
  );
}

function SuggestedSearches({
  onSearch,
}: {
  onSearch: (query: string) => void;
}) {
  return (
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {suggestedSearches.map(
        (suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() =>
              onSearch(suggestion)
            }
            className="min-h-[38px] rounded-full border border-[#D5E0E6] bg-white px-4 text-[13px] font-bold text-[var(--primary-green)] active:bg-[#F1F6F3]"
          >
            {suggestion}
          </button>
        ),
      )}
    </div>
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
          {formatMoney(product.price)}
        </p>

        {product.previousPrice && (
          <p className="text-[11px] font-semibold text-[#718198] line-through">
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
              className="size-4"
              strokeWidth={2.8}
            />
          </button>
        </div>
      )}
    </article>
  );
}
