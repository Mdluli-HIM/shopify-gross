"use client";

import Link from "next/link";
import {
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Tag,
} from "lucide-react";

import { CarouselPageIndicator } from "@/components/ui/carousel-page-indicator";
import type { Product } from "@/features/home/types";
import { useCarouselPagination } from "@/hooks/use-carousel-pagination";

import { ProductCard } from "./product-card";

type ProductSectionProps = {
  title: string;
  products: Product[];
  showFilters?: boolean;
  tone?: "white" | "surface";
  viewAllHref?: string;
};

export function ProductSection({
  title,
  products,
  showFilters = false,
  tone = "white",
  viewAllHref,
}: ProductSectionProps) {
  const {
    railRef,
    activePage,
    scrollToPage,
  } = useCarouselPagination(3);

  function scrollCarousel(direction: "previous" | "next") {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    const scrollDistance = rail.clientWidth * 0.82;

    rail.scrollBy({
      left: direction === "next" ? scrollDistance : -scrollDistance,
      behavior: "smooth",
    });
  }

  return (
    <section
      className={
        tone === "surface"
          ? "bg-[var(--bg-surface)] py-4 lg:py-7"
          : "bg-white py-4 lg:py-7"
      }
    >
      <div className="mx-auto max-w-[1320px] px-3 sm:px-5 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[14px] font-extrabold text-[var(--text-primary)] lg:text-[20px]">
            {title}
          </h2>

          {viewAllHref ? (
            <Link
              href={viewAllHref}
              className="flex items-center gap-1 text-[10px] font-bold text-[var(--primary-green)] lg:text-[11px]"
            >
              View All
              <ChevronRight className="size-3.5" />
            </Link>
          ) : (
            <button
              type="button"
              className="flex items-center gap-1 text-[10px] font-bold text-[var(--primary-green)] lg:text-[11px]"
            >
              View All
              <ChevronRight className="size-3.5" />
            </button>
          )}
        </div>

        {showFilters && (
          <div className="scrollbar-hidden mt-2 flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              aria-label="Open filters"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--border-light)] bg-white"
            >
              <SlidersHorizontal className="size-3.5" />
            </button>

            <button
              type="button"
              className="flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-white px-3 text-[9px] font-bold"
            >
              <ArrowDownUp className="size-3" />
              Sort by
            </button>

            <button
              type="button"
              className="flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[var(--primary-green)] bg-[var(--bg-green-light)] px-3 text-[9px] font-bold text-[var(--primary-green)]"
            >
              <Tag className="size-3" />
              Offers
            </button>
          </div>
        )}

        <div className="relative mt-3">
          <button
            type="button"
            aria-label={`View previous ${title} products`}
            onClick={() => scrollCarousel("previous")}
            className="absolute -left-4 top-1/2 z-20 hidden size-9 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white shadow-md lg:grid"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div ref={railRef} className="product-rail">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <button
            type="button"
            aria-label={`View more ${title} products`}
            onClick={() => scrollCarousel("next")}
            className="absolute -right-4 top-1/2 z-20 hidden size-9 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white shadow-md lg:grid"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        <CarouselPageIndicator
          activePage={activePage}
          onPageChange={scrollToPage}
          pageCount={3}
          label={`${title} carousel pages`}
          className="mt-3"
        />
      </div>
    </section>
  );
}
