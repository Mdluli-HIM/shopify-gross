"use client";

import { useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";

import type { Product } from "@/features/home/types";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

import { ProductArtwork } from "./product-artwork";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [isFavourite, setIsFavourite] = useState(false);

  const quantity = useCartStore(
    (state) => state.items[product.id]?.quantity ?? 0,
  );

  const addItem = useCartStore((state) => state.addItem);
  const increaseItem = useCartStore((state) => state.increaseItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);

  return (
    <article className="flex h-[292px] flex-col overflow-hidden rounded-[18px] border border-[#DDE5EE] bg-white px-[11px] pb-[12px] pt-[10px] shadow-[0_3px_12px_rgba(15,23,42,0.04)] sm:h-[302px] lg:h-[316px] lg:rounded-[20px] lg:px-[13px] lg:pb-[14px] lg:pt-[12px]">
      <div className="relative h-[132px] shrink-0 overflow-hidden rounded-[13px] bg-[#F7F8FA] sm:h-[136px] lg:h-[142px]">
        <ProductArtwork product={product} />

        <button
          type="button"
          aria-label={
            isFavourite
              ? `Remove ${product.title} from favourites`
              : `Add ${product.title} to favourites`
          }
          onClick={() => setIsFavourite((current) => !current)}
          className="absolute right-[8px] top-[8px] z-10 grid size-8 place-items-center rounded-full bg-white/88 backdrop-blur-sm"
        >
          <Heart
            className={cn(
              "size-[18px] text-[var(--accent-red)] transition",
              isFavourite && "fill-[var(--accent-red)]",
            )}
            strokeWidth={2.5}
          />
        </button>

        {product.badge && (
          <span className="absolute left-[8px] top-[8px] z-10 rounded-[4px] bg-[var(--accent-yellow)] px-1.5 py-1 text-[8px] font-extrabold uppercase text-[var(--text-dark)]">
            {product.badge}
          </span>
        )}
      </div>

      <div className="mt-[10px] flex min-h-0 flex-1 flex-col">
        <span className="w-fit rounded-[6px] bg-[#F4F8FD] px-[7px] py-[4px] text-[10px] font-bold leading-none text-[var(--accent-blue)] lg:text-[11px]">
          {product.size}
        </span>

        <h3 className="mt-[10px] line-clamp-2 min-h-[38px] text-[15px] font-extrabold leading-[19px] tracking-[-0.02em] text-[var(--text-primary)] lg:text-[16px] lg:leading-[20px]">
          {product.title}
        </h3>

        <p className="mt-[6px] flex items-center gap-[6px] text-[10px] font-semibold leading-none text-[var(--primary-green)] lg:text-[11px]">
          <span className="size-[7px] shrink-0 rounded-full bg-[var(--primary-green)]" />
          <span className="truncate">
            {product.availability ?? "Available today"}
          </span>
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-[10px]">
          <div className="min-w-0">
            <p className="text-[21px] font-extrabold leading-none tracking-[-0.035em] text-[var(--text-primary)] lg:text-[23px]">
              {formatMoney(product.price)}
            </p>

            {product.previousPrice && (
              <p className="mt-[5px] text-[10px] font-bold leading-none text-[var(--accent-red)] lg:text-[11px]">
                Was {formatMoney(product.previousPrice)}
              </p>
            )}
          </div>

          {quantity === 0 ? (
            <button
              type="button"
              aria-label={`Add ${product.title} to cart`}
              disabled={product.unavailable}
              onClick={() => addItem(product)}
              className="grid size-[42px] shrink-0 place-items-center rounded-full bg-[var(--primary-green)] text-white transition-transform hover:scale-105 hover:bg-[var(--primary-green-dark)] active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 lg:size-[44px]"
            >
              <Plus className="size-[22px]" strokeWidth={2.5} />
            </button>
          ) : (
            <div className="flex h-[42px] shrink-0 items-center rounded-full bg-[var(--primary-green)] text-white lg:h-[44px]">
              <button
                type="button"
                aria-label={`Decrease ${product.title} quantity`}
                onClick={() => decreaseItem(product.id)}
                className="grid size-[34px] place-items-center"
              >
                <Minus className="size-[14px]" strokeWidth={2.5} />
              </button>

              <span className="min-w-[18px] text-center text-[11px] font-extrabold">
                {quantity}
              </span>

              <button
                type="button"
                aria-label={`Increase ${product.title} quantity`}
                onClick={() => increaseItem(product.id)}
                className="grid size-[34px] place-items-center"
              >
                <Plus className="size-[14px]" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
