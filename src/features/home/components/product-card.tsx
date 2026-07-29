"use client";

import { useState } from "react";
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
} from "lucide-react";

import type { Product } from "@/features/home/types";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

import { ProductArtwork } from "./product-artwork";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({
  product,
}: ProductCardProps) {
  const [isFavourite, setIsFavourite] =
    useState(false);

  const quantity = useCartStore(
    (state) =>
      state.items[product.id]?.quantity ?? 0,
  );

  const addItem = useCartStore(
    (state) => state.addItem,
  );

  const increaseItem = useCartStore(
    (state) => state.increaseItem,
  );

  const decreaseItem = useCartStore(
    (state) => state.decreaseItem,
  );

  const isUnavailable =
    product.unavailable === true ||
    product.availableForSale === false;

  return (
    <article className="group flex h-[286px] w-full min-w-0 flex-col overflow-hidden rounded-[15px] border border-[#DCE5EB] bg-white p-[9px] shadow-[0_3px_12px_rgba(15,23,42,0.045)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.09)] sm:h-[300px] sm:p-[10px] lg:h-[398px] lg:rounded-[19px] lg:p-[13px]">
      <div className="relative h-[122px] shrink-0 overflow-hidden rounded-[10px] bg-[#EEF4F0] sm:h-[136px] lg:h-[202px] lg:rounded-[14px]">
        <ProductArtwork product={product} />

        {product.offerLabel && (
          <span className="absolute left-2.5 top-2.5 z-20 rounded-[5px] bg-[var(--accent-yellow)] px-2 py-1.5 text-[8px] font-extrabold leading-none text-[#171717] lg:px-2.5 lg:text-[9px]">
            {product.offerLabel}
          </span>
        )}

        <button
          type="button"
          aria-label={
            isFavourite
              ? `Remove ${product.title} from favourites`
              : `Add ${product.title} to favourites`
          }
          onClick={() =>
            setIsFavourite(
              (current) => !current,
            )
          }
          className="absolute right-2 top-2 z-20 grid size-7 place-items-center rounded-full bg-white/95 text-[var(--accent-red)] shadow-sm transition hover:scale-105 lg:right-3 lg:top-3 lg:size-10"
        >
          <Heart
            aria-hidden="true"
            className={cn(
              "size-[14px] lg:size-[20px]",
              isFavourite &&
                "fill-[var(--accent-red)]",
            )}
            strokeWidth={2.5}
          />
        </button>
      </div>

      <div className="mt-2 flex min-h-0 flex-1 flex-col lg:mt-3">
        <span className="w-fit rounded-[5px] bg-[#F1F6FF] px-1.5 py-1 text-[8px] font-extrabold leading-none text-[var(--accent-blue)] lg:px-2.5 lg:py-1.5 lg:text-[10px]">
          {product.size}
        </span>

        <h3 className="mt-2 line-clamp-2 min-h-[32px] text-[12px] font-bold leading-[16px] tracking-[-0.01em] text-[var(--text-primary)] lg:mt-3 lg:min-h-[44px] lg:text-[16px] lg:leading-[21px]">
          {product.title}
        </h3>

        <p
          className={cn(
            "mt-1 flex items-center gap-1.5 text-[8px] font-semibold lg:mt-2 lg:text-[11px]",
            isUnavailable
              ? "text-[var(--accent-red)]"
              : "text-[var(--primary-green)]",
          )}
        >
          <span
            className={cn(
              "size-[5px] shrink-0 rounded-full lg:size-[7px]",
              isUnavailable
                ? "bg-[var(--accent-red)]"
                : "bg-[var(--primary-green)]",
            )}
          />

          {isUnavailable
            ? "Out of stock"
            : product.availability ??
              "Available today"}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-2 lg:pt-4">
          <div
            className={cn(
              "min-w-0",
              isUnavailable && "opacity-50",
            )}
          >
            <p className="text-[20px] font-extrabold leading-none tracking-[-0.04em] text-[var(--text-primary)] lg:text-[29px]">
              {formatMoney(product.price)}
            </p>

            {product.previousPrice && (
              <p className="mt-1 text-[8px] font-bold leading-none text-[var(--accent-red)] lg:mt-2 lg:text-[11px]">
                Was{" "}
                {formatMoney(
                  product.previousPrice,
                )}
              </p>
            )}
          </div>

          <ProductCardAction
            product={product}
            quantity={quantity}
            isUnavailable={isUnavailable}
            onAdd={() => addItem(product)}
            onIncrease={() =>
              increaseItem(product.id)
            }
            onDecrease={() =>
              decreaseItem(product.id)
            }
          />
        </div>
      </div>
    </article>
  );
}

function ProductCardAction({
  product,
  quantity,
  isUnavailable,
  onAdd,
  onIncrease,
  onDecrease,
}: {
  product: Product;
  quantity: number;
  isUnavailable: boolean;
  onAdd: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
}) {
  if (isUnavailable) {
    return (
      <button
        type="button"
        disabled
        aria-label={`${product.title} is out of stock`}
        className="grid size-[36px] shrink-0 cursor-not-allowed place-items-center rounded-full bg-slate-300 text-white lg:size-[46px]"
      >
        <Plus className="size-4 lg:size-5" />
      </button>
    );
  }

  if (product.requiresVariantSelection) {
    return (
      <button
        type="button"
        aria-label={`Choose options for ${product.title}`}
        className="flex h-[36px] shrink-0 items-center gap-0.5 rounded-full bg-[var(--primary-green)] px-2.5 text-[8px] font-bold text-white lg:h-[46px] lg:gap-1 lg:px-4 lg:text-[10px]"
      >
        Options

        <ChevronRight className="size-3 lg:size-4" />
      </button>
    );
  }

  if (quantity > 0) {
    return (
      <div className="flex h-[36px] shrink-0 items-center rounded-full bg-[var(--primary-green)] text-white lg:h-[46px]">
        <button
          type="button"
          aria-label={`Decrease ${product.title} quantity`}
          onClick={onDecrease}
          className="grid h-full w-7 place-items-center lg:w-10"
        >
          <Minus
            className="size-3 lg:size-4"
            strokeWidth={2.6}
          />
        </button>

        <span className="min-w-[18px] text-center text-[8px] font-extrabold lg:min-w-[26px] lg:text-[11px]">
          {quantity}
        </span>

        <button
          type="button"
          aria-label={`Increase ${product.title} quantity`}
          onClick={onIncrease}
          className="grid h-full w-7 place-items-center lg:w-10"
        >
          <Plus
            className="size-3 lg:size-4"
            strokeWidth={2.6}
          />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label={`Add ${product.title} to cart`}
      onClick={onAdd}
      className="grid size-[36px] shrink-0 place-items-center rounded-full bg-[var(--primary-green)] text-white shadow-[0_4px_12px_rgba(27,122,61,0.18)] transition hover:scale-105 hover:bg-[var(--primary-green-dark)] active:scale-95 lg:size-[46px]"
    >
      <Plus
        aria-hidden="true"
        className="size-[17px] lg:size-[22px]"
        strokeWidth={2.6}
      />
    </button>
  );
}
