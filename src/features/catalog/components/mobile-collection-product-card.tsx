"use client";

import { useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";

import type { Product } from "@/features/home/types";
import { ProductArtwork } from "@/features/home/components/product-artwork";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

type MobileCollectionProductCardProps = {
  product: Product;
};

export function MobileCollectionProductCard({
  product,
}: MobileCollectionProductCardProps) {
  const [isFavourite, setIsFavourite] = useState(false);

  const quantity = useCartStore(
    (state) => state.items[product.id]?.quantity ?? 0,
  );

  const addItem = useCartStore((state) => state.addItem);
  const increaseItem = useCartStore((state) => state.increaseItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);

  return (
    <article className="flex h-[244px] min-w-0 flex-col overflow-hidden rounded-[15px] border border-[#DCE5EB] bg-white p-[9px] shadow-[0_3px_10px_rgba(15,23,42,0.045)] min-[400px]:h-[252px]">
      <div className="relative h-[108px] shrink-0 overflow-hidden rounded-[10px] bg-[#EEF4F0] min-[400px]:h-[116px]">
        <ProductArtwork product={product} />

        <button
          type="button"
          aria-label={
            isFavourite
              ? `Remove ${product.title} from favourites`
              : `Add ${product.title} to favourites`
          }
          onClick={() => setIsFavourite((current) => !current)}
          className="absolute right-1.5 top-1.5 z-10 grid size-7 place-items-center rounded-full bg-white/95 shadow-sm"
        >
          <Heart
            aria-hidden="true"
            className={cn(
              "size-[15px] text-[var(--accent-red)] transition",
              isFavourite && "fill-[var(--accent-red)]",
            )}
            strokeWidth={2.5}
          />
        </button>
      </div>

      <div className="mt-2 flex min-h-0 flex-1 flex-col">
        <span className="w-fit rounded-[5px] bg-[#F2F7FD] px-1.5 py-1 text-[9px] font-bold leading-none text-[var(--accent-blue)]">
          {product.size}
        </span>

        <h3 className="mt-2 line-clamp-2 min-h-[32px] text-[12px] font-bold leading-[16px] tracking-[-0.01em] text-[var(--text-primary)]">
          {product.title}
        </h3>

        <p className="mt-1 flex items-center gap-1 text-[8px] font-semibold leading-none text-[var(--primary-green)]">
          <span className="size-[5px] shrink-0 rounded-full bg-[var(--primary-green)]" />

          <span className="truncate">
            {product.availability ?? "Available today"}
          </span>
        </p>

        <div className="mt-auto flex items-end justify-between gap-1.5 pt-2">
          <div className="min-w-0">
            <p className="text-[18px] font-extrabold leading-none tracking-[-0.035em] text-[var(--text-primary)]">
              {formatMoney(product.price)}
            </p>

            {product.previousPrice && (
              <p className="mt-1 text-[8px] font-bold leading-none text-[var(--accent-red)]">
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
              className="grid size-[36px] shrink-0 place-items-center rounded-full bg-[var(--primary-green)] text-white transition active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Plus
                aria-hidden="true"
                className="size-[18px]"
                strokeWidth={2.6}
              />
            </button>
          ) : (
            <div className="flex h-[36px] shrink-0 items-center rounded-full bg-[var(--primary-green)] text-white">
              <button
                type="button"
                aria-label={`Decrease ${product.title} quantity`}
                onClick={() => decreaseItem(product.id)}
                className="grid size-7 place-items-center"
              >
                <Minus className="size-3" strokeWidth={2.5} />
              </button>

              <span className="min-w-[16px] text-center text-[9px] font-extrabold">
                {quantity}
              </span>

              <button
                type="button"
                aria-label={`Increase ${product.title} quantity`}
                onClick={() => increaseItem(product.id)}
                className="grid size-7 place-items-center"
              >
                <Plus className="size-3" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
