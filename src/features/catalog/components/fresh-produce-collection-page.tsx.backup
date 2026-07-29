"use client";

import {
  ArrowLeft,
  Check,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import {
  freshProduceProducts,
  recentlyViewedProducts,
} from "@/features/catalog/data/fresh-produce-collection";
import {
  countActiveCollectionFilters,
  createEmptyCollectionFilters,
  createInitialCollectionFilters,
  filterFreshProduceProducts,
  getActiveFilterChips,
  getCollectionSortLabel,
  sortFreshProduceProducts,
  toggleCollectionFilter,
  type CollectionFilterState,
  type CollectionSortValue,
} from "@/features/catalog/data/fresh-produce-filtering";
import { MobileBottomNavigation } from "@/features/navigation/components/mobile-bottom-navigation";
import { MobileHeader } from "@/features/navigation/components/mobile-header";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";

import {
  MobileFilterDrawer,
  MobileSortSheet,
} from "./mobile-collection-controls";
import {
  type EmptyFilter,
  MobileCollectionEmptyState,
} from "./mobile-collection-empty-state";
import { MobileCollectionProductCard } from "./mobile-collection-product-card";
import { MobileEmptyCollectionHeader } from "./mobile-empty-collection-header";

export function FreshProduceCollectionPage() {
  const router = useRouter();

  const [filters, setFilters] =
    useState<CollectionFilterState>(
      createInitialCollectionFilters,
    );

  const [sort, setSort] =
    useState<CollectionSortValue>(
      "recommended",
    );

  const [visibleCount, setVisibleCount] =
    useState(6);

  const [filterDrawerOpen, setFilterDrawerOpen] =
    useState(false);

  const [sortSheetOpen, setSortSheetOpen] =
    useState(false);

  const filteredProducts = useMemo(
    () =>
      filterFreshProduceProducts(
        freshProduceProducts,
        filters,
      ),
    [filters],
  );

  const sortedProducts = useMemo(
    () =>
      sortFreshProduceProducts(
        filteredProducts,
        sort,
      ),
    [filteredProducts, sort],
  );

  const visibleProducts =
    sortedProducts.slice(0, visibleCount);

  const activeFilterCount =
    countActiveCollectionFilters(filters);

  const activeFilterChips =
    getActiveFilterChips(filters);

  const isEmpty =
    sortedProducts.length === 0;

  const offersSelected =
    filters.offers.includes(
      "on-promotion",
    );

  const emptyStateFilters: EmptyFilter[] =
    activeFilterChips.map((filter) => ({
      id: filter.id,
      label: filter.label,
    }));

  function applyFilters(
    nextFilters: CollectionFilterState,
  ) {
    setFilters(nextFilters);
    setVisibleCount(6);
  }

  function clearFilters() {
    setFilters(
      createEmptyCollectionFilters(),
    );
    setVisibleCount(6);
  }

  function removeFilter(filterId: string) {
    const activeFilter =
      activeFilterChips.find(
        (filter) => filter.id === filterId,
      );

    if (!activeFilter) {
      return;
    }

    setFilters((current) =>
      toggleCollectionFilter(
        current,
        activeFilter.group,
        activeFilter.value,
      ),
    );

    setVisibleCount(6);
  }

  function toggleOffers() {
    setFilters((current) =>
      toggleCollectionFilter(
        current,
        "offers",
        "on-promotion",
      ),
    );

    setVisibleCount(6);
  }

  function focusSearch() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    window.setTimeout(() => {
      document
        .querySelector<HTMLInputElement>(
          'input[aria-label="Search products and brands"]',
        )
        ?.focus();
    }, 300);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#EEF3F5] pb-[82px]">
      {isEmpty ? (
        <MobileEmptyCollectionHeader />
      ) : (
        <MobileHeader />
      )}

      <main>
        <CollectionIntroduction
          isEmpty={isEmpty}
          resultCount={sortedProducts.length}
          onShopOffers={() => {
            if (!offersSelected) {
              toggleOffers();
            }

            document
              .getElementById(
                "mobile-collection-products",
              )
              ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
          }}
        />

        {isEmpty ? (
          <MobileCollectionEmptyState
            filters={emptyStateFilters}
            sortLabel={getCollectionSortLabel(
              sort,
            )}
            onRemoveFilter={removeFilter}
            onClearFilters={clearFilters}
            onOpenFilters={() =>
              setFilterDrawerOpen(true)
            }
            onOpenSort={() =>
              setSortSheetOpen(true)
            }
            onBrowseFreshFood={() =>
              router.push("/")
            }
            onSearchProducts={focusSearch}
          />
        ) : (
          <>
            <section
              id="mobile-collection-products"
              className="scroll-mt-0"
            >
              <CollectionToolbar
                activeFilterCount={
                  activeFilterCount
                }
                offersSelected={
                  offersSelected
                }
                onOpenFilters={() =>
                  setFilterDrawerOpen(true)
                }
                onOpenSort={() =>
                  setSortSheetOpen(true)
                }
                onToggleOffers={toggleOffers}
              />

              <div className="px-2.5 pb-4 pt-1.5">
                <div className="grid grid-cols-2 gap-2.5">
                  {visibleProducts.map(
                    (product) => (
                      <MobileCollectionProductCard
                        key={product.id}
                        product={product}
                      />
                    ),
                  )}
                </div>

                {visibleCount <
                  sortedProducts.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount(
                        (current) =>
                          current + 6,
                      )
                    }
                    className="mt-3.5 h-[42px] w-full rounded-[9px] border-[1.5px] border-[var(--primary-green)] bg-transparent text-[10px] font-bold text-[var(--primary-green)] transition active:bg-[var(--bg-green-light)]"
                  >
                    Load more products
                  </button>
                )}
              </div>
            </section>

            <RecentlyViewed />
          </>
        )}
      </main>

      <MobileBottomNavigation activeItem="discover" />

      {filterDrawerOpen && (
        <MobileFilterDrawer
          appliedFilters={filters}
          products={freshProduceProducts}
          onApply={applyFilters}
          onClose={() =>
            setFilterDrawerOpen(false)
          }
        />
      )}

      {sortSheetOpen && (
        <MobileSortSheet
          selectedSort={sort}
          onSelect={(nextSort) => {
            setSort(nextSort);
            setVisibleCount(6);
          }}
          onClose={() =>
            setSortSheetOpen(false)
          }
        />
      )}
    </div>
  );
}

function CollectionIntroduction({
  isEmpty,
  resultCount,
  onShopOffers,
}: {
  isEmpty: boolean;
  resultCount: number;
  onShopOffers: () => void;
}) {
  return (
    <section className="border-b border-[#DDE5EA] bg-[#F4F7F9]">
      <Link
        href="/"
        className="flex min-h-[42px] items-center gap-2 border-b border-[#DDE5EA] bg-white px-2.5 text-[11px] font-bold text-[var(--primary-green)]"
      >
        <ArrowLeft
          className="size-4"
          strokeWidth={2.4}
        />

        Fresh Fruit &amp; Vegetables
      </Link>

      <div className="px-2.5 pb-2.5 pt-2">
        <div
          className={cn(
            isEmpty &&
              "flex items-start justify-between gap-3",
          )}
        >
          <div className="min-w-0">
            <h1 className="text-[20px] font-extrabold leading-[23px] tracking-[-0.035em] text-[var(--text-primary)]">
              Fresh Fruit &amp; Vegetables
            </h1>

            <p className="mt-1 text-[10px] leading-[14px] text-[var(--text-secondary)]">
              Fresh produce selected for quality and everyday value.
            </p>

            {!isEmpty && (
              <p className="mt-0.5 text-[9px] font-semibold text-[#8A99AA]">
                {resultCount}{" "}
                {resultCount === 1
                  ? "product"
                  : "products"}
              </p>
            )}
          </div>

          {isEmpty && (
            <p className="shrink-0 pt-1 text-[12px] font-bold text-[var(--accent-red)]">
              0 products
            </p>
          )}
        </div>

        {!isEmpty && (
          <CollectionPromotion
            onShopOffers={onShopOffers}
          />
        )}
      </div>
    </section>
  );
}

function CollectionPromotion({
  onShopOffers,
}: {
  onShopOffers: () => void;
}) {
  return (
    <article className="relative mt-3 min-h-[176px] overflow-hidden rounded-[14px]">
      <Image
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=90"
        alt="Fresh fruit and vegetables"
        fill
        priority
        unoptimized
        sizes="calc(100vw - 20px)"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

      <div className="relative z-10 flex min-h-[176px] items-center px-4 py-4 text-white">
        <div className="max-w-[242px]">
          <span className="inline-flex rounded-[4px] bg-[var(--accent-yellow)] px-2 py-1.5 text-[8px] font-extrabold leading-none text-[#171717]">
            SAVE UP TO 20%
          </span>

          <h2 className="mt-3 text-[20px] font-extrabold leading-[22px] tracking-[-0.025em]">
            Save up to 20% on fresh produce
          </h2>

          <p className="mt-2 text-[9px] font-medium leading-[13px] text-white/90">
            Fresh picks for your daily meals.
          </p>

          <button
            type="button"
            onClick={onShopOffers}
            className="mt-3.5 h-[36px] rounded-full bg-white px-5 text-[10px] font-bold text-[var(--accent-red)]"
          >
            Shop Now
          </button>
        </div>
      </div>
    </article>
  );
}

function CollectionToolbar({
  activeFilterCount,
  offersSelected,
  onOpenFilters,
  onOpenSort,
  onToggleOffers,
}: {
  activeFilterCount: number;
  offersSelected: boolean;
  onOpenFilters: () => void;
  onOpenSort: () => void;
  onToggleOffers: () => void;
}) {
  return (
    <div className="sticky top-0 z-30 flex items-center justify-center gap-2 border-b border-[#DDE5EA] bg-white/95 px-2.5 py-2 backdrop-blur">
      <button
        type="button"
        onClick={onOpenFilters}
        className="flex h-[34px] items-center gap-1.5 rounded-full border border-[#D5DEE5] bg-white px-3 text-[10px] font-bold text-[var(--text-body)]"
      >
        <SlidersHorizontal className="size-3.5" />

        Filters

        {activeFilterCount > 0 && (
          <span className="grid size-4 place-items-center rounded-full bg-[var(--primary-green)] text-[8px] text-white">
            {activeFilterCount}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={onOpenSort}
        className="flex h-[34px] items-center gap-1.5 rounded-full border border-[#D5DEE5] bg-white px-3.5 text-[10px] font-bold text-[var(--text-body)]"
      >
        Sort by

        <ChevronDown className="size-3.5" />
      </button>

      <button
        type="button"
        aria-pressed={offersSelected}
        onClick={onToggleOffers}
        className={cn(
          "flex h-[34px] items-center gap-1.5 rounded-full border px-3.5 text-[10px] font-bold",
          offersSelected
            ? "border-[var(--primary-green)] bg-[#ECF8F0] text-[var(--primary-green)]"
            : "border-[#D5DEE5] bg-white text-[var(--text-body)]",
        )}
      >
        {offersSelected && (
          <Check className="size-3.5" />
        )}

        Offers
      </button>
    </div>
  );
}

function RecentlyViewed() {
  return (
    <section className="border-t border-[#DDE5EA] bg-white pb-4 pt-3">
      <div className="px-2.5">
        <h2 className="text-[11px] font-extrabold text-[var(--text-primary)]">
          Recently Viewed
        </h2>

        <div className="scrollbar-hidden mt-2 flex gap-2 overflow-x-auto pb-1">
          {recentlyViewedProducts.map(
            (product) => (
              <article
                key={product.id}
                className="flex h-[54px] min-w-[142px] items-center gap-2 rounded-[9px] border border-[#DDE5EA] bg-white p-1.5"
              >
                <div className="relative size-[40px] shrink-0 overflow-hidden rounded-[7px] bg-[#F2F4F5]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    unoptimized
                    sizes="40px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-[8px] font-semibold leading-[10px] text-[var(--text-body)]">
                    {product.title}
                  </h3>

                  <p className="mt-0.5 text-[8px] font-extrabold text-[var(--primary-green)]">
                    {formatMoney(
                      product.price,
                    )}
                  </p>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
