"use client";

import {
  ChevronDown,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { cn } from "@/lib/cn";

export type EmptyFilter = {
  id: string;
  label: string;
};

type MobileCollectionEmptyStateProps = {
  filters: EmptyFilter[];
  sortLabel: string;
  onRemoveFilter: (filterId: string) => void;
  onClearFilters: () => void;
  onOpenFilters: () => void;
  onOpenSort: () => void;
  onBrowseFreshFood: () => void;
  onSearchProducts: () => void;
};

export function MobileCollectionEmptyState({
  filters,
  sortLabel,
  onRemoveFilter,
  onClearFilters,
  onOpenFilters,
  onOpenSort,
  onBrowseFreshFood,
  onSearchProducts,
}: MobileCollectionEmptyStateProps) {
  return (
    <section className="min-h-[calc(100vh-370px)] bg-[#F3F6F5] px-[18px] pb-[105px] pt-5">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onOpenFilters}
          className="flex items-center gap-1.5 text-[13px] font-extrabold text-[var(--primary-green)]"
        >
          <SlidersHorizontal
            aria-hidden="true"
            className="size-[17px]"
          />

          Filter · {filters.length}
        </button>

        <button
          type="button"
          onClick={onOpenSort}
          className="flex min-w-0 items-center gap-1.5 text-[12px] font-semibold text-[var(--text-secondary)]"
        >
          <span>Sort:</span>

          <strong className="truncate text-[var(--text-primary)]">
            {sortLabel}
          </strong>

          <ChevronDown
            aria-hidden="true"
            className="size-4 shrink-0 text-[var(--text-primary)]"
          />
        </button>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => onRemoveFilter(filter.id)}
            className="flex h-[29px] items-center gap-1 rounded-full bg-[#E5F6EA] px-3 text-[11px] font-bold text-[var(--primary-green)]"
          >
            {filter.label}

            <X
              aria-hidden="true"
              className="size-3"
              strokeWidth={2.5}
            />
          </button>
        ))}

        <button
          type="button"
          onClick={onClearFilters}
          className="h-[29px] px-2 text-[11px] font-bold text-[var(--accent-red)]"
        >
          Clear all
        </button>
      </div>

      <div className="flex flex-col items-center pt-[62px] text-center">
        <span className="grid size-[82px] place-items-center rounded-full bg-[#F7F9FA] text-[#91A4BF]">
          <ShoppingBag
            aria-hidden="true"
            className="size-[34px]"
            strokeWidth={1.8}
          />
        </span>

        <h2 className="mt-6 text-[22px] font-extrabold leading-[27px] tracking-[-0.025em] text-[var(--text-primary)]">
          No products match these filters
        </h2>

        <p className="mt-2 max-w-[340px] text-[13px] leading-5 text-[var(--text-secondary)]">
          Try adjusting your filters or browse a related collection.
        </p>
      </div>

      <div className="mt-10 space-y-3">
        <button
          type="button"
          onClick={onClearFilters}
          className="h-[56px] w-full rounded-[14px] bg-[var(--primary-green)] text-[15px] font-extrabold text-white transition active:scale-[0.99]"
        >
          Clear all filters
        </button>

        <button
          type="button"
          onClick={onBrowseFreshFood}
          className={cn(
            "h-[56px] w-full rounded-[14px]",
            "bg-white text-[15px] font-extrabold",
            "text-[var(--primary-green)]",
          )}
        >
          Browse Fresh Food
        </button>

        <button
          type="button"
          onClick={onSearchProducts}
          className={cn(
            "h-[56px] w-full rounded-[14px]",
            "bg-white text-[15px] font-extrabold",
            "text-[var(--primary-green)]",
          )}
        >
          Search products
        </button>
      </div>
    </section>
  );
}
