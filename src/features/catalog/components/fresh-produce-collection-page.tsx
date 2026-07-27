"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  freshProduceProducts,
  recentlyViewedProducts,
} from "@/features/catalog/data/fresh-produce-collection";
import { MobileBottomNavigation } from "@/features/navigation/components/mobile-bottom-navigation";
import { MobileHeader } from "@/features/navigation/components/mobile-header";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";

import {
  type EmptyFilter,
  MobileCollectionEmptyState,
} from "./mobile-collection-empty-state";
import { MobileCollectionProductCard } from "./mobile-collection-product-card";
import { MobileEmptyCollectionHeader } from "./mobile-empty-collection-header";

type SortOption =
  | "recommended"
  | "price-low"
  | "price-high"
  | "saving";

type ProductFilterMetadata = {
  organic: boolean;
  stockStatus: "in-stock" | "low-stock";
};

const productFilterMetadata: Record<
  string,
  ProductFilterMetadata
> = {
  "ripe-bananas": {
    organic: false,
    stockStatus: "in-stock",
  },
  "jam-tomatoes": {
    organic: false,
    stockStatus: "in-stock",
  },
  avocados: {
    organic: false,
    stockStatus: "in-stock",
  },
  "baby-spinach": {
    organic: true,
    stockStatus: "low-stock",
  },
  "red-onions": {
    organic: false,
    stockStatus: "in-stock",
  },
  "green-peppers": {
    organic: false,
    stockStatus: "in-stock",
  },
  "sweet-oranges": {
    organic: false,
    stockStatus: "in-stock",
  },
  "pink-lady-apples": {
    organic: false,
    stockStatus: "in-stock",
  },
  "green-lettuce": {
    organic: true,
    stockStatus: "low-stock",
  },
  "broccoli-heads": {
    organic: false,
    stockStatus: "in-stock",
  },
  "fresh-carrots": {
    organic: false,
    stockStatus: "in-stock",
  },
  watermelon: {
    organic: false,
    stockStatus: "in-stock",
  },
};

const sortOptions: Array<{
  value: SortOption;
  label: string;
}> = [
  {
    value: "recommended",
    label: "Recommended",
  },
  {
    value: "price-low",
    label: "Price: low to high",
  },
  {
    value: "price-high",
    label: "Price: high to low",
  },
  {
    value: "saving",
    label: "Biggest saving",
  },
];

export function FreshProduceCollectionPage() {
  const router = useRouter();

  const [organicOnly, setOrganicOnly] = useState(false);
  const [underTwentyFive, setUnderTwentyFive] =
    useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [priceDropsOnly, setPriceDropsOnly] = useState(true);

  const [sortOption, setSortOption] =
    useState<SortOption>("recommended");

  const [visibleCount, setVisibleCount] = useState(6);
  const [filterSheetOpen, setFilterSheetOpen] =
    useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);

  const products = useMemo(() => {
    let result = [...freshProduceProducts];

    if (organicOnly) {
      result = result.filter(
        (product) =>
          productFilterMetadata[product.id]?.organic === true,
      );
    }

    if (underTwentyFive) {
      result = result.filter(
        (product) => product.price < 25,
      );
    }

    if (availableOnly) {
      result = result.filter(
        (product) =>
          product.availability === "Available today",
      );
    }

    if (inStockOnly) {
      result = result.filter(
        (product) =>
          productFilterMetadata[product.id]?.stockStatus ===
          "in-stock",
      );
    }

    if (priceDropsOnly) {
      result = result.filter(
        (product) => product.previousPrice !== undefined,
      );
    }

    if (sortOption === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortOption === "saving") {
      result.sort((a, b) => {
        const savingA =
          (a.previousPrice ?? a.price) - a.price;
        const savingB =
          (b.previousPrice ?? b.price) - b.price;

        return savingB - savingA;
      });
    }

    return result;
  }, [
    availableOnly,
    inStockOnly,
    organicOnly,
    priceDropsOnly,
    sortOption,
    underTwentyFive,
  ]);

  const visibleProducts = products.slice(0, visibleCount);
  const isEmpty = products.length === 0;

  const activeFilters: EmptyFilter[] = [
    organicOnly
      ? {
          id: "organic",
          label: "Organic",
        }
      : null,
    underTwentyFive
      ? {
          id: "under-25",
          label: "Under R25",
        }
      : null,
    availableOnly
      ? {
          id: "available",
          label: "Available today",
        }
      : null,
    inStockOnly
      ? {
          id: "in-stock",
          label: "In stock",
        }
      : null,
    priceDropsOnly
      ? {
          id: "price-drops",
          label: "Price drops",
        }
      : null,
  ].filter((filter): filter is EmptyFilter => filter !== null);

  const sortLabel =
    sortOptions.find(
      (option) => option.value === sortOption,
    )?.label ?? "Recommended";

  function resetVisibleProducts() {
    setVisibleCount(6);
  }

  function clearFilters() {
    setOrganicOnly(false);
    setUnderTwentyFive(false);
    setAvailableOnly(false);
    setInStockOnly(false);
    setPriceDropsOnly(false);
    resetVisibleProducts();
  }

  function removeFilter(filterId: string) {
    if (filterId === "organic") {
      setOrganicOnly(false);
    }

    if (filterId === "under-25") {
      setUnderTwentyFive(false);
    }

    if (filterId === "available") {
      setAvailableOnly(false);
    }

    if (filterId === "in-stock") {
      setInStockOnly(false);
    }

    if (filterId === "price-drops") {
      setPriceDropsOnly(false);
    }

    resetVisibleProducts();
  }

  function focusProductSearch() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    window.setTimeout(() => {
      const input =
        document.querySelector<HTMLInputElement>(
          'input[aria-label="Search products and brands"]',
        );

      input?.focus();
    }, 350);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#EEF3F5] pb-[82px]">
      {isEmpty ? (
        <MobileEmptyCollectionHeader />
      ) : (
        <MobileHeader />
      )}

      <main>
        <section className="border-b border-[#DDE5EA] bg-[#F4F7F9]">
          <Link
            href="/"
            className="flex min-h-[48px] items-center gap-2 border-b border-[#DDE5EA] bg-white px-[18px] text-[13px] font-bold text-[var(--primary-green)]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4"
              strokeWidth={2.4}
            />

            Fresh Fruit &amp; Vegetables
          </Link>

          <div
            className={cn(
              "px-[18px]",
              isEmpty ? "pb-5 pt-5" : "pb-2.5 pt-2",
            )}
          >
            <div
              className={cn(
                isEmpty &&
                  "flex items-start justify-between gap-4",
              )}
            >
              <div className="min-w-0">
                <h1
                  className={cn(
                    "font-extrabold tracking-[-0.035em] text-[var(--text-primary)]",
                    isEmpty
                      ? "text-[24px] leading-[28px]"
                      : "text-[20px] leading-[23px]",
                  )}
                >
                  Fresh Fruit &amp; Vegetables
                </h1>

                <p
                  className={cn(
                    "text-[var(--text-secondary)]",
                    isEmpty
                      ? "mt-2 max-w-[350px] text-[13px] leading-[19px]"
                      : "mt-1 text-[10px] leading-[14px]",
                  )}
                >
                  {isEmpty
                    ? "Crisp farm-fresh greens, organic berries, and seasonal local harvests delivered to your doorstep."
                    : "Fresh produce selected for quality and everyday value."}
                </p>

                {!isEmpty && (
                  <p className="mt-0.5 text-[9px] font-semibold text-[#8A99AA]">
                    84 products
                  </p>
                )}
              </div>

              {isEmpty && (
                <p className="shrink-0 pt-1 text-[13px] font-bold text-[var(--accent-red)]">
                  0 products
                </p>
              )}
            </div>

            {!isEmpty && (
              <CollectionPromotion
                onShopOffers={() => {
                  setPriceDropsOnly(true);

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
            )}
          </div>
        </section>

        {isEmpty ? (
          <MobileCollectionEmptyState
            filters={activeFilters}
            sortLabel={sortLabel}
            onRemoveFilter={removeFilter}
            onClearFilters={clearFilters}
            onOpenFilters={() => setFilterSheetOpen(true)}
            onOpenSort={() => setSortSheetOpen(true)}
            onBrowseFreshFood={() => router.push("/")}
            onSearchProducts={focusProductSearch}
          />
        ) : (
          <>
            <section
              id="mobile-collection-products"
              className="scroll-mt-0"
            >
              <CollectionToolbar
                priceDropsOnly={priceDropsOnly}
                activeFilterCount={activeFilters.length}
                onOpenFilters={() =>
                  setFilterSheetOpen(true)
                }
                onOpenSort={() => setSortSheetOpen(true)}
                onToggleOffers={() => {
                  setPriceDropsOnly((current) => !current);
                  resetVisibleProducts();
                }}
              />

              <div className="px-2.5 pb-4 pt-1.5">
                <div className="grid grid-cols-2 gap-2.5">
                  {visibleProducts.map((product) => (
                    <MobileCollectionProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>

                {visibleCount < products.length && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount(
                        (current) => current + 6,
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

      <MobileBottomNavigation activeItem="home" />

      {filterSheetOpen && (
        <MobileFilterSheet
          organicOnly={organicOnly}
          underTwentyFive={underTwentyFive}
          availableOnly={availableOnly}
          inStockOnly={inStockOnly}
          priceDropsOnly={priceDropsOnly}
          productCount={products.length}
          onOrganicChange={(value) => {
            setOrganicOnly(value);
            resetVisibleProducts();
          }}
          onUnderTwentyFiveChange={(value) => {
            setUnderTwentyFive(value);
            resetVisibleProducts();
          }}
          onAvailableChange={(value) => {
            setAvailableOnly(value);
            resetVisibleProducts();
          }}
          onInStockChange={(value) => {
            setInStockOnly(value);
            resetVisibleProducts();
          }}
          onPriceDropsChange={(value) => {
            setPriceDropsOnly(value);
            resetVisibleProducts();
          }}
          onClear={clearFilters}
          onClose={() => setFilterSheetOpen(false)}
        />
      )}

      {sortSheetOpen && (
        <MobileSortSheet
          value={sortOption}
          onChange={(value) => {
            setSortOption(value);
            resetVisibleProducts();
            setSortSheetOpen(false);
          }}
          onClose={() => setSortSheetOpen(false)}
        />
      )}
    </div>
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
        sizes="calc(100vw - 36px)"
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
  priceDropsOnly,
  activeFilterCount,
  onOpenFilters,
  onOpenSort,
  onToggleOffers,
}: {
  priceDropsOnly: boolean;
  activeFilterCount: number;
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

        {activeFilterCount > 1 && (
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
        onClick={onToggleOffers}
        className={cn(
          "flex h-[34px] items-center gap-1.5 rounded-full border px-3.5 text-[10px] font-bold",
          priceDropsOnly
            ? "border-[var(--primary-green)] bg-[#ECF8F0] text-[var(--primary-green)]"
            : "border-[#D5DEE5] bg-white text-[var(--text-body)]",
        )}
      >
        {priceDropsOnly && (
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
          {recentlyViewedProducts.map((product) => (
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
                <h3 className="line-clamp-2 text-[8px] font-semibold leading-[10px]">
                  {product.title}
                </h3>

                <p className="mt-0.5 text-[8px] font-extrabold text-[var(--primary-green)]">
                  {formatMoney(product.price)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileFilterSheet({
  organicOnly,
  underTwentyFive,
  availableOnly,
  inStockOnly,
  priceDropsOnly,
  productCount,
  onOrganicChange,
  onUnderTwentyFiveChange,
  onAvailableChange,
  onInStockChange,
  onPriceDropsChange,
  onClear,
  onClose,
}: {
  organicOnly: boolean;
  underTwentyFive: boolean;
  availableOnly: boolean;
  inStockOnly: boolean;
  priceDropsOnly: boolean;
  productCount: number;
  onOrganicChange: (value: boolean) => void;
  onUnderTwentyFiveChange: (value: boolean) => void;
  onAvailableChange: (value: boolean) => void;
  onInStockChange: (value: boolean) => void;
  onPriceDropsChange: (value: boolean) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] bg-black/45">
      <button
        type="button"
        aria-label="Close filters"
        onClick={onClose}
        className="absolute inset-0"
      />

      <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[24px] bg-white pb-[90px]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E3EAF0] bg-white px-5 py-4">
          <button
            type="button"
            onClick={onClear}
            className="text-[10px] font-bold text-[var(--accent-red)]"
          >
            Clear all
          </button>

          <h2 className="text-[17px] font-extrabold">
            Filters
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-[#F1F5F8]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-5">
          <FilterSection title="Dietary">
            <FilterCheckbox
              label="Organic"
              checked={organicOnly}
              onChange={onOrganicChange}
            />
          </FilterSection>

          <FilterSection title="Price">
            <FilterCheckbox
              label="Under R25"
              checked={underTwentyFive}
              onChange={onUnderTwentyFiveChange}
            />

            <StaticCheckbox label="R25–R50" />
            <StaticCheckbox label="R50–R100" />
            <StaticCheckbox label="Above R100" />
          </FilterSection>

          <FilterSection title="Availability">
            <FilterCheckbox
              label="Available today"
              checked={availableOnly}
              onChange={onAvailableChange}
            />

            <FilterCheckbox
              label="In stock"
              checked={inStockOnly}
              onChange={onInStockChange}
            />

            <StaticCheckbox label="Low stock" />
          </FilterSection>

          <FilterSection title="Offers">
            <FilterCheckbox
              label="Price drops"
              checked={priceDropsOnly}
              onChange={onPriceDropsChange}
            />

            <StaticCheckbox label="On promotion" />
            <StaticCheckbox label="Multibuy deals" />
          </FilterSection>
        </div>

        <div className="fixed inset-x-0 bottom-0 border-t border-[#E3EAF0] bg-white p-4 pb-[max(16px,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={onClose}
            className="h-12 w-full rounded-full bg-[var(--primary-green)] text-[13px] font-extrabold text-white"
          >
            Show {productCount} products
          </button>
        </div>
      </div>
    </div>
  );
}

function MobileSortSheet({
  value,
  onChange,
  onClose,
}: {
  value: SortOption;
  onChange: (value: SortOption) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] bg-black/45">
      <button
        type="button"
        aria-label="Close sort options"
        onClick={onClose}
        className="absolute inset-0"
      />

      <div className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-extrabold">
            Sort products
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-[#F1F5F8]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-4">
          {sortOptions.map((option) => {
            const selected = value === option.value;

            return (
              <button
                type="button"
                key={option.value}
                onClick={() => onChange(option.value)}
                className="flex w-full items-center justify-between border-b border-[#E8EEF3] py-4 text-left text-[13px] font-semibold"
              >
                {option.label}

                <span
                  className={cn(
                    "grid size-5 place-items-center rounded-full border",
                    selected
                      ? "border-[var(--primary-green)] bg-[var(--primary-green)] text-white"
                      : "border-[#CBD5E1]",
                  )}
                >
                  {selected && (
                    <Check className="size-3" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-[#E5EBF0] py-4">
      <h3 className="text-[12px] font-extrabold">
        {title}
      </h3>

      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-[11px] font-semibold text-[var(--text-body)]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) =>
          onChange(event.target.checked)
        }
        className="size-4 accent-[var(--primary-green)]"
      />

      {label}
    </label>
  );
}

function StaticCheckbox({
  label,
}: {
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-[11px] font-semibold text-[var(--text-body)]">
      <input
        type="checkbox"
        className="size-4 accent-[var(--primary-green)]"
      />

      {label}
    </label>
  );
}

