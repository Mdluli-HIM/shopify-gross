"use client";

import { cn } from "@/lib/cn";

type CarouselPageIndicatorProps = {
  activePage: number;
  onPageChange: (page: number) => void;
  pageCount?: number;
  className?: string;
  label?: string;
  disabled?: boolean;
};

export function CarouselPageIndicator({
  activePage,
  onPageChange,
  pageCount = 3,
  className,
  label = "Carousel pages",
  disabled = false,
}: CarouselPageIndicatorProps) {
  return (
    <div
      className={cn("flex items-center justify-center", className)}
      role="group"
      aria-label={label}
    >
      {Array.from({ length: pageCount }).map((_, page) => {
        const isActive = page === activePage;

        return (
          <button
            key={page}
            type="button"
            aria-label={`Go to page ${page + 1}`}
            aria-current={isActive ? "page" : undefined}
            disabled={disabled}
            onClick={() => onPageChange(page)}
            className={cn(
              "group grid size-8 place-items-center rounded-full lg:size-9",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-[var(--primary-green)] focus-visible:ring-offset-1",
              disabled ? "cursor-default" : "cursor-pointer",
            )}
          >
            <span
              className={cn(
                "size-[9px] rounded-full transition-all duration-200 lg:size-[10px]",
                isActive
                  ? "scale-110 bg-[#333333]"
                  : "bg-[#D1D5DB] group-hover:bg-[#9CA3AF]",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
