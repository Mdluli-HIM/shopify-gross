"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Filter,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  freshProduceProducts,
  recentlyViewedProducts,
} from "@/features/catalog/data/fresh-produce-collection";
import { ProductCard } from "@/features/home/components/product-card";
import { SiteFooter } from "@/features/home/components/site-footer";
import { DesktopHeader } from "@/features/navigation/components/desktop-header";
import { MobileBottomNavigation } from "@/features/navigation/components/mobile-bottom-navigation";
import { MobileHeader } from "@/features/navigation/components/mobile-header";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";

type SortOption =
  | "recommended"
  | "popular"
  | "price-low"
  | "price-high"
  | "saving";

const sortOptions: Array<{
  id: SortOption;
  label: string;
}> = [
  { id: "recommended", label: "Recommended" },
  { id: "popular", label: "Most popular" },
  { id: "price-low", label: "Price: low to high" },
  { id: "price-high", label: "Price: high to low" },
  { id: "saving", label: "Biggest saving" },
];

export function FreshProduceCollectionPage() {
  const [offersOnly, setOffersOnly] = useState(true);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [underFifty, setUnderFifty] = useState(false);
  const [sortOption, setSortOption] =
    useState<SortOption>("recommended");
  const [visibleCount, setVisibleCount] = useState(6);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);

  const activeFilterCount = [
    offersOnly,
    availableOnly,
    underFifty,
  ].filter(Boolean).length;

  const products = useMemo(() => {
    let nextProducts = [...freshProduceProducts];

    if (offersOnly) {
      nextProducts = nextProducts.filter(
        (product) => product.previousPrice !== undefined,
      );
    }

    if (availableOnly) {
      nextProducts = nextProducts.filter(
        (product) => product.availability === "Available today",
      );
    }

    if (underFifty) {
      nextProducts = nextProducts.filter(
        (product) => product.price < 50,
      );
    }

    if (sortOption === "price-low") {
      nextProducts.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "price-high") {
      nextProducts.sort((a, b) => b.price - a.price);
    }

    if (sortOption === "saving") {
      nextProducts.sort((a, b) => {
        const savingA =
          (a.previousPrice ?? a.price) - a.price;
        const savingB =
          (b.previousPrice ?? b.price) - b.price;

        return savingB - savingA;
      });
    }

    return nextProducts;
  }, [
    availableOnly,
    offersOnly,
    sortOption,
    underFifty,
  ]);

  const visibleProducts = products.slice(0, visibleCount);

  function clearFilters() {
    setOffersOnly(false);
    setAvailableOnly(false);
    setUnderFifty(false);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F2F7FC] pb-[82px] lg:pb-0">
      <MobileHeader />
      <DesktopHeader />

      <main>
        <div className="border-b border-[#DFE8F0] bg-[#EAF3FA] lg:bg-white">
          <div className="mx-auto max-w-[1320px] px-4 py-3 lg:px-8 lg:py-5">
            <Link
              href="/"
              className="flex w-fit items-center gap-2 text-[12px] font-bold text-[var(--primary-green)] lg:text-[13px]"
            >
              <ArrowLeft className="size-4" />
              Fresh Fruit &amp; Vegetables
            </Link>

            <div className="mt-3 lg:flex lg:items-end lg:justify-between">
              <div>
                <h1 className="text-[23px] font-extrabold leading-tight tracking-[-0.03em] text-[var(--text-primary)] lg:text-[38px]">
                  Fresh Fruit &amp; Vegetables
                </h1>

                <p className="mt-1 text-[12px] leading-5 text-[var(--text-secondary)] lg:text-[15px]">
                  Fresh produce selected for quality and everyday value.
                </p>

                <p className="mt-1 text-[11px] font-semibold text-[#8B9AAF] lg:text-[13px]">
                  84 products
                </p>
              </div>
            </div>

            <CollectionPromotion
              onShopOffers={() => {
                setOffersOnly(true);
                document
                  .getElementById("collection-products")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
            />
          </div>
        </div>

        <section
          id="collection-products"
          className="scroll-mt-4"
        >
          <div className="mx-auto max-w-[1320px] px-3 py-3 sm:px-5 lg:px-8 lg:py-8">
            <MobileToolbar
              activeFilterCount={activeFilterCount}
              offersOnly={offersOnly}
              sortOption={sortOption}
              onOpenFilters={() => setFilterSheetOpen(true)}
              onOpenSort={() => setSortSheetOpen(true)}
              onToggleOffers={() =>
                setOffersOnly((current) => !current)
              }
            />

            <ActiveFilters
              offersOnly={offersOnly}
              availableOnly={availableOnly}
              underFifty={underFifty}
              onRemoveOffers={() => setOffersOnly(false)}
              onRemoveAvailable={() => setAvailableOnly(false)}
              onRemoveUnderFifty={() => setUnderFifty(false)}
              onClear={clearFilters}
            />

            <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
              <DesktopFilterSidebar
                offersOnly={offersOnly}
                availableOnly={availableOnly}
                underFifty={underFifty}
                onOffersChange={setOffersOnly}
                onAvailableChange={setAvailableOnly}
                onUnderFiftyChange={setUnderFifty}
                onClear={clearFilters}
              />

              <div>
                <DesktopProductToolbar
                  count={products.length}
                  sortOption={sortOption}
                  onSortChange={setSortOption}
                />

                {visibleProducts.length > 0 ? (
                  <>
                    <div className="grid grid-cols-2 gap-x-2.5 gap-y-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                      {visibleProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                        />
                      ))}
                    </div>

                    {visibleCount < products.length && (
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleCount((count) => count + 6)
                        }
                        className="mt-4 h-11 w-full rounded-[10px] border border-[var(--primary-green)] bg-transparent text-[11px] font-bold text-[var(--primary-green)] transition hover:bg-[var(--bg-green-light)] lg:mt-7 lg:h-12 lg:text-[13px]"
                      >
                        Load more products
                      </button>
                    )}
                  </>
                ) : (
                  <EmptyResults onClear={clearFilters} />
                )}
              </div>
            </div>
          </div>
        </section>

        <RecentlyViewed />
      </main>

      <SiteFooter />

      <MobileBottomNavigation activeItem="discover" />

      {filterSheetOpen && (
        <FilterSheet
          offersOnly={offersOnly}
          availableOnly={availableOnly}
          underFifty={underFifty}
          onOffersChange={setOffersOnly}
          onAvailableChange={setAvailableOnly}
          onUnderFiftyChange={setUnderFifty}
          onClear={clearFilters}
          onClose={() => setFilterSheetOpen(false)}
          productCount={products.length}
        />
      )}

      {sortSheetOpen && (
        <SortSheet
          value={sortOption}
          onChange={(value) => {
            setSortOption(value);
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
    <article className="relative mt-4 min-h-[174px] overflow-hidden rounded-[16px] lg:min-h-[230px] lg:rounded-[20px]">
      <Image
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=90"
        alt="Fresh vegetables"
        fill
        priority
        unoptimized
        sizes="(max-width: 1023px) calc(100vw - 32px), 1280px"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

      <div className="relative z-10 flex min-h-[174px] items-center px-4 py-5 text-white lg:min-h-[230px] lg:px-10">
        <div className="max-w-[250px] lg:max-w-[520px]">
          <span className="inline-flex rounded-[4px] bg-[var(--accent-yellow)] px-2 py-1.5 text-[8px] font-extrabold text-[#161616] lg:text-[10px]">
            SAVE UP TO 20%
          </span>

          <h2 className="mt-3 text-[22px] font-extrabold leading-[1.02] tracking-[-0.03em] lg:text-[40px]">
            Save up to 20% on fresh produce
          </h2>

          <p className="mt-2 text-[10px] font-medium text-white/90 lg:text-[14px]">
            Fresh picks for your daily meals.
          </p>

          <button
            type="button"
            onClick={onShopOffers}
            className="mt-4 h-9 rounded-full bg-white px-5 text-[10px] font-bold text-[var(--accent-red)] lg:h-11 lg:px-7 lg:text-[12px]"
          >
            Shop Now
          </button>
        </div>
      </div>
    </article>
  );
}

function MobileToolbar({
  activeFilterCount,
  offersOnly,
  sortOption,
  onOpenFilters,
  onOpenSort,
  onToggleOffers,
}: {
  activeFilterCount: number;
  offersOnly: boolean;
  sortOption: SortOption;
  onOpenFilters: () => void;
  onOpenSort: () => void;
  onToggleOffers: () => void;
}) {
  const sortLabel =
    sortOptions.find((option) => option.id === sortOption)
      ?.label ?? "Recommended";

  return (
    <div className="sticky top-0 z-30 -mx-3 flex items-center gap-2 border-y border-[#DFE8F0] bg-[#F2F7FC]/95 px-3 py-2.5 backdrop-blur lg:hidden">
      <button
        type="button"
        onClick={onOpenFilters}
        className="flex h-9 items-center gap-2 rounded-full border border-[#D6E1EB] bg-white px-3 text-[10px] font-bold text-[var(--text-body)]"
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
        className="flex h-9 min-w-0 items-center gap-1.5 rounded-full border border-[#D6E1EB] bg-white px-3 text-[10px] font-bold text-[var(--text-body)]"
      >
        <span className="max-w-[74px] truncate">
          {sortLabel === "Recommended"
            ? "Sort by"
            : sortLabel}
        </span>
        <ChevronDown className="size-3.5 shrink-0" />
      </button>

      <button
        type="button"
        onClick={onToggleOffers}
        className={cn(
          "flex h-9 items-center gap-1.5 rounded-full border px-3 text-[10px] font-bold",
          offersOnly
            ? "border-[var(--primary-green)] bg-[var(--bg-green-light)] text-[var(--primary-green)]"
            : "border-[#D6E1EB] bg-white text-[var(--text-body)]",
        )}
      >
        {offersOnly && <Check className="size-3.5" />}
        Offers
      </button>
    </div>
  );
}

function ActiveFilters({
  offersOnly,
  availableOnly,
  underFifty,
  onRemoveOffers,
  onRemoveAvailable,
  onRemoveUnderFifty,
  onClear,
}: {
  offersOnly: boolean;
  availableOnly: boolean;
  underFifty: boolean;
  onRemoveOffers: () => void;
  onRemoveAvailable: () => void;
  onRemoveUnderFifty: () => void;
  onClear: () => void;
}) {
  const hasFilters =
    offersOnly || availableOnly || underFifty;

  if (!hasFilters) {
    return null;
  }

  return (
    <div className="scrollbar-hidden mb-3 flex items-center gap-2 overflow-x-auto lg:mb-5">
      {offersOnly && (
        <FilterChip
          label="On offer"
          onRemove={onRemoveOffers}
        />
      )}

      {availableOnly && (
        <FilterChip
          label="Available today"
          onRemove={onRemoveAvailable}
        />
      )}

      {underFifty && (
        <FilterChip
          label="Under R50"
          onRemove={onRemoveUnderFifty}
        />
      )}

      <button
        type="button"
        onClick={onClear}
        className="shrink-0 px-2 text-[10px] font-bold text-[var(--accent-red)] lg:text-[11px]"
      >
        Clear all
      </button>
    </div>
  );
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#E6F4EA] px-3 text-[10px] font-bold text-[var(--primary-green)]"
    >
      {label}
      <X className="size-3" />
    </button>
  );
}

function DesktopFilterSidebar({
  offersOnly,
  availableOnly,
  underFifty,
  onOffersChange,
  onAvailableChange,
  onUnderFiftyChange,
  onClear,
}: {
  offersOnly: boolean;
  availableOnly: boolean;
  underFifty: boolean;
  onOffersChange: (value: boolean) => void;
  onAvailableChange: (value: boolean) => void;
  onUnderFiftyChange: (value: boolean) => void;
  onClear: () => void;
}) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-5 rounded-2xl border border-[#DFE8F0] bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[16px] font-extrabold">
            <Filter className="size-4" />
            Filters
          </h2>

          <button
            type="button"
            onClick={onClear}
            className="text-[10px] font-bold text-[var(--accent-red)]"
          >
            Clear all
          </button>
        </div>

        <FilterGroup title="Availability">
          <FilterCheckbox
            label="Available today"
            checked={availableOnly}
            onChange={onAvailableChange}
          />
        </FilterGroup>

        <FilterGroup title="Offers">
          <FilterCheckbox
            label="On promotion"
            checked={offersOnly}
            onChange={onOffersChange}
          />
        </FilterGroup>

        <FilterGroup title="Price">
          <FilterCheckbox
            label="Under R50"
            checked={underFifty}
            onChange={onUnderFiftyChange}
          />
        </FilterGroup>

        <FilterGroup title="Product type">
          <StaticFilterLabel label="Fruit" />
          <StaticFilterLabel label="Vegetables" />
          <StaticFilterLabel label="Herbs" />
          <StaticFilterLabel label="Prepared produce" />
        </FilterGroup>
      </div>
    </aside>
  );
}

function DesktopProductToolbar({
  count,
  sortOption,
  onSortChange,
}: {
  count: number;
  sortOption: SortOption;
  onSortChange: (value: SortOption) => void;
}) {
  return (
    <div className="mb-5 hidden items-center justify-between lg:flex">
      <p className="text-[13px] font-semibold text-[var(--text-secondary)]">
        Showing {count} products
      </p>

      <label className="flex items-center gap-3 text-[12px] font-bold">
        Sort by
        <select
          value={sortOption}
          onChange={(event) =>
            onSortChange(event.target.value as SortOption)
          }
          className="h-10 rounded-full border border-[#D6E1EB] bg-white px-4 text-[12px] outline-none"
        >
          {sortOptions.map((option) => (
            <option
              key={option.id}
              value={option.id}
            >
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5 border-t border-[#E7EDF2] pt-4">
      <h3 className="text-[12px] font-extrabold">
        {title}
      </h3>

      <div className="mt-3 space-y-3">{children}</div>
    </div>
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
        onChange={(event) => onChange(event.target.checked)}
        className="size-4 accent-[var(--primary-green)]"
      />
      {label}
    </label>
  );
}

function StaticFilterLabel({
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

function FilterSheet({
  offersOnly,
  availableOnly,
  underFifty,
  onOffersChange,
  onAvailableChange,
  onUnderFiftyChange,
  onClear,
  onClose,
  productCount,
}: {
  offersOnly: boolean;
  availableOnly: boolean;
  underFifty: boolean;
  onOffersChange: (value: boolean) => void;
  onAvailableChange: (value: boolean) => void;
  onUnderFiftyChange: (value: boolean) => void;
  onClear: () => void;
  onClose: () => void;
  productCount: number;
}) {
  return (
    <div className="fixed inset-0 z-[100] bg-black/45 lg:hidden">
      <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[24px] bg-white pb-[max(16px,env(safe-area-inset-bottom))]">
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E3EAF0] bg-white px-5 py-4">
          <button
            type="button"
            onClick={onClear}
            className="text-[11px] font-bold text-[var(--accent-red)]"
          >
            Clear all
          </button>

          <h2 className="text-[17px] font-extrabold">
            Filters
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="grid size-9 place-items-center rounded-full bg-[#F2F6F9]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-5 pb-24">
          <FilterGroup title="Category">
            <StaticFilterLabel label="Fruit" />
            <StaticFilterLabel label="Vegetables" />
            <StaticFilterLabel label="Herbs" />
            <StaticFilterLabel label="Prepared produce" />
          </FilterGroup>

          <FilterGroup title="Availability">
            <FilterCheckbox
              label="Available today"
              checked={availableOnly}
              onChange={onAvailableChange}
            />
          </FilterGroup>

          <FilterGroup title="Offers">
            <FilterCheckbox
              label="On promotion"
              checked={offersOnly}
              onChange={onOffersChange}
            />
          </FilterGroup>

          <FilterGroup title="Price">
            <FilterCheckbox
              label="Under R50"
              checked={underFifty}
              onChange={onUnderFiftyChange}
            />

            <StaticFilterLabel label="R50–R100" />
            <StaticFilterLabel label="Above R100" />
          </FilterGroup>

          <FilterGroup title="Product attributes">
            <StaticFilterLabel label="Organic" />
            <StaticFilterLabel label="Locally sourced" />
            <StaticFilterLabel label="Ready to eat" />
          </FilterGroup>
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

function SortSheet({
  value,
  onChange,
  onClose,
}: {
  value: SortOption;
  onChange: (value: SortOption) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] bg-black/45 lg:hidden">
      <button
        type="button"
        aria-label="Close sort options"
        className="absolute inset-0"
        onClick={onClose}
      />

      <div className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-extrabold">
            Sort products
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-[#F2F6F9]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-4">
          {sortOptions.map((option) => (
            <button
              type="button"
              key={option.id}
              onClick={() => onChange(option.id)}
              className="flex w-full items-center justify-between border-b border-[#E8EEF3] py-4 text-left text-[13px] font-semibold"
            >
              {option.label}

              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full border",
                  value === option.id
                    ? "border-[var(--primary-green)] bg-[var(--primary-green)] text-white"
                    : "border-[#CBD5E1]",
                )}
              >
                {value === option.id && (
                  <Check className="size-3" />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function EmptyResults({
  onClear,
}: {
  onClear: () => void;
}) {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[#DFE8F0] bg-white px-6 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-[#F1F6F9] text-[var(--text-secondary)]">
        <SearchX className="size-7" />
      </span>

      <h2 className="mt-5 text-[19px] font-extrabold">
        No products match these filters
      </h2>

      <p className="mt-2 max-w-[320px] text-[12px] leading-5 text-[var(--text-secondary)]">
        Clear your filters or try a different combination.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="mt-5 h-11 rounded-full bg-[var(--primary-green)] px-6 text-[12px] font-bold text-white"
      >
        Clear filters
      </button>
    </div>
  );
}

function RecentlyViewed() {
  return (
    <section className="border-t border-[#DFE8F0] bg-white py-4 lg:py-8">
      <div className="mx-auto max-w-[1320px] px-4 lg:px-8">
        <h2 className="text-[12px] font-extrabold text-[var(--text-primary)] lg:text-[18px]">
          Recently Viewed
        </h2>

        <div className="scrollbar-hidden mt-3 flex gap-2 overflow-x-auto lg:gap-4">
          {recentlyViewedProducts.map((product) => (
            <article
              key={product.id}
              className="flex min-w-[150px] items-center gap-2 rounded-[10px] border border-[#DFE8F0] bg-white p-2 lg:min-w-[220px] lg:p-3"
            >
              <div className="relative size-11 shrink-0 overflow-hidden rounded-[8px] bg-[#F5F7F9] lg:size-14">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  unoptimized
                  sizes="56px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-[9px] font-semibold text-[var(--text-body)] lg:text-[11px]">
                  {product.title}
                </h3>

                <p className="mt-0.5 text-[9px] font-extrabold text-[var(--primary-green)] lg:text-[11px]">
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
