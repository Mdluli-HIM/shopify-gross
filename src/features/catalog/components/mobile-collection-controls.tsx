"use client";

import {
  Check,
  ChevronDown,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import {
  cloneCollectionFilters,
  collectionSortOptions,
  type CollectionFilterGroup,
  type CollectionFilterState,
  type CollectionSortValue,
  createEmptyCollectionFilters,
  filterFreshProduceProducts,
  filterSections,
  toggleCollectionFilter,
} from "@/features/catalog/data/fresh-produce-filtering";
import type { Product } from "@/features/home/types";
import { cn } from "@/lib/cn";

type MobileFilterDrawerProps = {
  appliedFilters: CollectionFilterState;
  products: Product[];
  onApply: (
    filters: CollectionFilterState,
  ) => void;
  onClose: () => void;
};

export function MobileFilterDrawer({
  appliedFilters,
  products,
  onApply,
  onClose,
}: MobileFilterDrawerProps) {
  const [draftFilters, setDraftFilters] =
    useState<CollectionFilterState>(() =>
      cloneCollectionFilters(appliedFilters),
    );

  const [expandedSections, setExpandedSections] =
    useState<Record<CollectionFilterGroup, boolean>>({
      category: true,
      price: true,
      availability: true,
      offers: true,
      dietary: true,
      packSize: true,
    });

  useModalBodyLock();

  const previewCount = useMemo(
    () =>
      filterFreshProduceProducts(
        products,
        draftFilters,
      ).length,
    [draftFilters, products],
  );

  function clearDraftFilters() {
    setDraftFilters(
      createEmptyCollectionFilters(),
    );
  }

  function toggleSection(
    group: CollectionFilterGroup,
  ) {
    setExpandedSections((current) => ({
      ...current,
      [group]: !current[group],
    }));
  }

  function toggleOption(
    group: CollectionFilterGroup,
    value: string,
  ) {
    setDraftFilters((current) =>
      toggleCollectionFilter(
        current,
        group,
        value,
      ),
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Product filters"
      className="fixed inset-0 z-[200] flex flex-col bg-white lg:hidden"
    >
      <header className="flex h-[60px] shrink-0 items-center justify-between rounded-t-[24px] bg-[var(--bg-header)] px-5 text-white">
        <button
          type="button"
          onClick={clearDraftFilters}
          className="text-[13px] font-medium text-white/80"
        >
          Clear all
        </button>

        <h2 className="absolute left-1/2 -translate-x-1/2 text-[15px] font-extrabold">
          Filters
        </h2>

        <button
          type="button"
          aria-label="Close filters"
          onClick={onClose}
          className="grid size-8 place-items-center rounded-full text-white"
        >
          <X
            className="size-[18px]"
            strokeWidth={2.6}
          />
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
        {filterSections.map((section) => {
          const expanded =
            expandedSections[section.group];

          return (
            <section
              key={section.group}
              className="border-b border-[#E7EDF1] py-5"
            >
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() =>
                  toggleSection(section.group)
                }
                className="flex w-full items-center justify-between text-left"
              >
                <span className="text-[14px] font-extrabold text-[var(--text-primary)]">
                  {section.label}
                </span>

                <ChevronDown
                  className={cn(
                    "size-4 text-[#70839A] transition-transform",
                    expanded && "rotate-180",
                  )}
                />
              </button>

              {expanded && (
                <div className="mt-4 space-y-1">
                  {section.options.map((option) => {
                    const selected =
                      draftFilters[
                        section.group
                      ].includes(option.value);

                    return (
                      <FilterOptionRow
                        key={option.value}
                        label={option.label}
                        selected={selected}
                        onClick={() =>
                          toggleOption(
                            section.group,
                            option.value,
                          )
                        }
                      />
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <footer className="grid shrink-0 grid-cols-[132px_1fr] gap-3 border-t border-[#E1E8ED] bg-white px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-4">
        <button
          type="button"
          onClick={clearDraftFilters}
          className="h-[52px] rounded-[13px] border-[1.5px] border-[var(--primary-green)] bg-white text-[13px] font-extrabold text-[var(--primary-green)]"
        >
          Clear all
        </button>

        <button
          type="button"
          onClick={() => {
            onApply(draftFilters);
            onClose();
          }}
          className="h-[52px] rounded-[13px] bg-[var(--primary-green)] px-4 text-[13px] font-extrabold text-white"
        >
          Show {previewCount}{" "}
          {previewCount === 1
            ? "product"
            : "products"}
        </button>
      </footer>
    </div>
  );
}

function FilterOptionRow({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onClick}
      className="flex min-h-[42px] w-full items-center justify-between gap-4 text-left"
    >
      <span
        className={cn(
          "text-[13px] font-medium",
          selected
            ? "text-[var(--primary-green)]"
            : "text-[var(--text-primary)]",
        )}
      >
        {label}
      </span>

      <span
        className={cn(
          "grid size-[22px] shrink-0 place-items-center rounded-[4px] border-2",
          selected
            ? "border-[var(--primary-green)] bg-[var(--primary-green)] text-white"
            : "border-[#9FB0C5] bg-white",
        )}
      >
        {selected && (
          <Check
            className="size-[14px]"
            strokeWidth={3}
          />
        )}
      </span>
    </button>
  );
}

type MobileSortSheetProps = {
  selectedSort: CollectionSortValue;
  onSelect: (
    sort: CollectionSortValue,
  ) => void;
  onClose: () => void;
};

export function MobileSortSheet({
  selectedSort,
  onSelect,
  onClose,
}: MobileSortSheetProps) {
  useModalBodyLock();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sort products"
      className="fixed inset-0 z-[200] bg-black/50 lg:hidden"
    >
      <button
        type="button"
        aria-label="Close sort options"
        onClick={onClose}
        className="absolute inset-0"
      />

      <section className="absolute inset-x-0 bottom-0 z-10 max-h-[78vh] overflow-y-auto rounded-t-[24px] bg-white pb-[max(16px,env(safe-area-inset-bottom))] shadow-[0_-18px_50px_rgba(15,23,42,0.18)]">
        <div className="sticky top-0 z-10 bg-white px-5 pb-3 pt-2">
          <span className="mx-auto block h-1 w-11 rounded-full bg-[#D5DCE2]" />

          <h2 className="mt-5 text-[14px] font-extrabold text-[var(--text-primary)]">
            Sort by
          </h2>
        </div>

        <div className="px-5">
          {collectionSortOptions.map(
            (option) => {
              const selected =
                selectedSort === option.value;

              return (
                <button
                  type="button"
                  key={option.value}
                  onClick={() => {
                    onSelect(option.value);
                    onClose();
                  }}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 border-b border-[#E8EDF1] text-left last:border-b-0"
                >
                  <span
                    className={cn(
                      "text-[12px] font-semibold",
                      selected
                        ? "text-[var(--primary-green)]"
                        : "text-[var(--text-primary)]",
                    )}
                  >
                    {option.label}
                  </span>

                  <span
                    className={cn(
                      "grid size-[20px] shrink-0 place-items-center rounded-full border-2",
                      selected
                        ? "border-[var(--primary-green)]"
                        : "border-[#9FB0C5]",
                    )}
                  >
                    {selected && (
                      <span className="size-[10px] rounded-full bg-[var(--primary-green)]" />
                    )}
                  </span>
                </button>
              );
            },
          )}
        </div>
      </section>
    </div>
  );
}

function useModalBodyLock() {
  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, []);
}
