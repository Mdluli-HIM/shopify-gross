"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  SearchX,
  Sparkles,
} from "lucide-react";

import { DesktopCollectionProductCard } from "@/features/catalog/components/desktop-collection-product-card";
import { MobileCollectionProductCard } from "@/features/catalog/components/mobile-collection-product-card";
import { SiteFooter } from "@/features/home/components/site-footer";
import { DesktopHeader } from "@/features/navigation/components/desktop-header";
import { MobileBottomNavigation } from "@/features/navigation/components/mobile-bottom-navigation";
import {
  popularSearches,
  searchProducts,
} from "@/features/search/data/search-catalog";

import { SearchBox } from "./search-box";

type FreshDashSearchPageProps = {
  initialQuery: string;
};

export function FreshDashSearchPage({
  initialQuery,
}: FreshDashSearchPageProps) {
  const router = useRouter();
  const [submittedQuery, setSubmittedQuery] =
    useState(initialQuery);

  const products = useMemo(
    () => searchProducts(submittedQuery),
    [submittedQuery],
  );

  function runSearch(query: string) {
    setSubmittedQuery(query);

    if (!query) {
      router.push("/search", {
        scroll: false,
      });
      return;
    }

    router.push(
      `/search?q=${encodeURIComponent(query)}`,
      {
        scroll: false,
      },
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7F9] pb-[82px] lg:pb-0">
      <div className="lg:hidden">
        <header className="border-b border-[#DDE5EA] bg-white px-3 pb-3 pt-[max(12px,env(safe-area-inset-top))]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => router.back()}
              className="grid size-10 shrink-0 place-items-center rounded-full text-[var(--text-primary)]"
            >
              <ArrowLeft className="size-5" />
            </button>

            <SearchBox
              key={submittedQuery}
              variant="page"
              defaultValue={submittedQuery}
              autoFocus={!submittedQuery}
              onSearch={runSearch}
            />
          </div>
        </header>
      </div>

      <div className="hidden lg:block">
        <DesktopHeader />
      </div>

      <main className="mx-auto max-w-[1320px] px-3 py-5 sm:px-5 lg:px-8 lg:py-10">
        <div className="hidden lg:block">
          <div className="max-w-[760px]">
            <SearchBox
              key={`desktop-${submittedQuery}`}
              variant="page"
              defaultValue={submittedQuery}
              autoFocus={!submittedQuery}
              onSearch={runSearch}
              className="h-[52px]"
            />
          </div>
        </div>

        {!submittedQuery ? (
          <InitialSearchState onSearch={runSearch} />
        ) : products.length > 0 ? (
          <SearchResults
            query={submittedQuery}
            products={products}
          />
        ) : (
          <NoSearchResults
            query={submittedQuery}
            onClear={() => runSearch("")}
            onSearch={runSearch}
          />
        )}
      </main>

      <div className="hidden lg:block">
        <SiteFooter />
      </div>

      <MobileBottomNavigation activeItem="discover" />
    </div>
  );
}

function InitialSearchState({
  onSearch,
}: {
  onSearch: (query: string) => void;
}) {
  return (
    <section className="pt-2 lg:pt-10">
      <div className="rounded-[18px] border border-[#DDE5EA] bg-white p-5 lg:p-8">
        <div className="flex items-center gap-2">
          <Sparkles className="size-5 text-[var(--primary-green)]" />

          <h1 className="text-[20px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] lg:text-[28px]">
            What are you shopping for?
          </h1>
        </div>

        <p className="mt-2 text-[12px] text-[var(--text-secondary)] lg:text-[14px]">
          Search groceries, fresh produce and household essentials.
        </p>

        <div className="mt-6">
          <h2 className="text-[12px] font-extrabold text-[var(--text-primary)] lg:text-[15px]">
            Popular searches
          </h2>

          <div className="mt-3 flex flex-wrap gap-2.5">
            {popularSearches.map((search) => (
              <button
                type="button"
                key={search}
                onClick={() => onSearch(search)}
                className="h-10 rounded-full border border-[#D7E1E8] bg-[#F8FAFC] px-4 text-[11px] font-bold text-[var(--text-body)] transition hover:border-[var(--primary-green)] hover:text-[var(--primary-green)] lg:text-[12px]"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SearchResults({
  query,
  products,
}: {
  query: string;
  products: ReturnType<typeof searchProducts>;
}) {
  return (
    <section className="pt-2 lg:pt-8">
      <div className="mb-5 lg:mb-7">
        <p className="text-[11px] font-semibold text-[var(--text-secondary)] lg:text-[13px]">
          Search results for
        </p>

        <h1 className="mt-1 text-[24px] font-extrabold tracking-[-0.035em] text-[var(--text-primary)] lg:text-[36px]">
          “{query}”
        </h1>

        <p className="mt-1 text-[11px] font-semibold text-[#8795A8] lg:text-[13px]">
          {products.length}{" "}
          {products.length === 1
            ? "product"
            : "products"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:hidden">
        {products.map((product) => (
          <MobileCollectionProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      <div className="hidden grid-cols-4 gap-4 lg:grid">
        {products.map((product) => (
          <DesktopCollectionProductCard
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
    <section className="flex min-h-[520px] flex-col items-center justify-center px-4 text-center">
      <span className="grid size-[82px] place-items-center rounded-full bg-white text-[#91A4BF] shadow-sm">
        <SearchX className="size-8" />
      </span>

      <h1 className="mt-6 max-w-[500px] text-[22px] font-extrabold leading-tight tracking-[-0.025em] text-[var(--text-primary)] lg:text-[30px]">
        No products found for “{query}”
      </h1>

      <p className="mt-3 max-w-[420px] text-[13px] leading-5 text-[var(--text-secondary)] lg:text-[14px]">
        Check your spelling or try a broader search.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="mt-7 h-12 w-full max-w-[360px] rounded-full bg-[var(--primary-green)] px-6 text-[13px] font-extrabold text-white"
      >
        Clear search
      </button>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {popularSearches.slice(0, 4).map((search) => (
          <button
            type="button"
            key={search}
            onClick={() => onSearch(search)}
            className="h-9 rounded-full border border-[#D7E1E8] bg-white px-4 text-[10px] font-bold text-[var(--primary-green)]"
          >
            {search}
          </button>
        ))}
      </div>
    </section>
  );
}
