"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { CarouselPageIndicator } from "@/components/ui/carousel-page-indicator";
import { quickShops } from "@/features/home/data/home-data";
import { useCarouselPagination } from "@/hooks/use-carousel-pagination";

export function QuickShops() {
  const {
    railRef,
    activePage,
    canScroll,
    scrollToPage,
    scrollByPage,
  } = useCarouselPagination(3);

  return (
    <section className="bg-white pb-7 pt-7 sm:pb-8 sm:pt-8 lg:pb-12 lg:pt-10">
      <div className="mx-auto w-full max-w-[1320px] px-[18px] sm:px-7 lg:px-8">
        <div className="mb-7 flex items-center justify-between gap-4 lg:mb-9">
          <h2 className="text-[18px] font-extrabold leading-none tracking-[-0.025em] text-[var(--text-primary)] lg:text-[20px]">
            Quick Shops
          </h2>

          <button
            type="button"
            className="flex shrink-0 items-center gap-1.5 text-[14px] font-bold text-[var(--primary-green)] transition hover:text-[var(--primary-green-dark)] lg:text-[16px]"
          >
            View All
            <ChevronRight
              aria-hidden="true"
              className="size-4 lg:size-5"
              strokeWidth={2.8}
            />
          </button>
        </div>

        <div className="relative">
          {canScroll && (
            <button
              type="button"
              aria-label="View previous Quick Shops"
              onClick={() => scrollByPage("previous")}
              disabled={activePage === 0}
              className="absolute -left-6 top-[44px] z-20 hidden size-12 place-items-center rounded-full border border-slate-200 bg-white text-[var(--text-primary)] shadow-[0_8px_22px_rgba(15,23,42,0.14)] transition hover:scale-105 disabled:pointer-events-none disabled:opacity-0 lg:grid xl:top-[48px]"
            >
              <ChevronLeft className="size-5" strokeWidth={2.6} />
            </button>
          )}

          <div ref={railRef} className="quick-shop-rail">
            {quickShops.map((shop) => (
              <button
                type="button"
                key={shop.id}
                className="group flex min-w-0 flex-col items-center"
              >
                <span className="relative block size-[74px] overflow-hidden rounded-full border border-slate-200 bg-slate-100 shadow-[0_4px_14px_rgba(15,23,42,0.06)] sm:size-[84px] md:size-[94px] lg:size-[112px] xl:size-[124px]">
                  <Image
                    src={shop.image}
                    alt={shop.title}
                    fill
                    quality={95}
                    sizes="(max-width: 479px) 74px, (max-width: 767px) 84px, (max-width: 1023px) 94px, (max-width: 1279px) 112px, 124px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.06]"
                  />
                </span>

                <span className="mt-3 line-clamp-2 min-h-[34px] max-w-[86px] text-center text-[12px] font-bold leading-[15px] text-[var(--text-primary)] sm:max-w-[96px] md:max-w-[106px] lg:mt-4 lg:min-h-[40px] lg:max-w-[132px] lg:text-[14px] lg:leading-[18px]">
                  {shop.title}
                </span>
              </button>
            ))}
          </div>

          {canScroll && (
            <button
              type="button"
              aria-label="View more Quick Shops"
              onClick={() => scrollByPage("next")}
              disabled={activePage === 2}
              className="absolute -right-6 top-[44px] z-20 hidden size-12 place-items-center rounded-full border border-slate-200 bg-white text-[var(--text-primary)] shadow-[0_8px_22px_rgba(15,23,42,0.14)] transition hover:scale-105 disabled:pointer-events-none disabled:opacity-0 lg:grid xl:top-[48px]"
            >
              <ChevronRight className="size-5" strokeWidth={2.6} />
            </button>
          )}
        </div>

        <CarouselPageIndicator
          activePage={activePage}
          onPageChange={scrollToPage}
          pageCount={3}
          label="Quick Shop carousel pages"
          disabled={!canScroll}
          className="mt-5 lg:mt-6"
        />
      </div>
    </section>
  );
}
