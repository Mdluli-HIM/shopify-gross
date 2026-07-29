"use client";

import { useMemo, useState } from "react";
import {
  Bell,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  X,
} from "lucide-react";

import { ProductArtwork } from "@/features/home/components/product-artwork";
import type {
  Product,
  ProductCardState,
  ProductVariant,
} from "@/features/home/types";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

type DesktopCollectionProductCardProps = {
  product: Product;
  forcedState?: ProductCardState;
  demoQuantity?: number;
};

export function DesktopCollectionProductCard({
  product,
  forcedState,
  demoQuantity = 1,
}: DesktopCollectionProductCardProps) {
  const [isFavourite, setIsFavourite] = useState(false);
  const [variantPickerOpen, setVariantPickerOpen] =
    useState(false);
  const [selectedVariantId, setSelectedVariantId] =
    useState<string | null>(null);
  const [localDemoQuantity, setLocalDemoQuantity] =
    useState(demoQuantity);

  const cartItems = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const increaseItem = useCartStore(
    (state) => state.increaseItem,
  );
  const decreaseItem = useCartStore(
    (state) => state.decreaseItem,
  );

  const selectedVariant = useMemo(
    () =>
      product.variants?.find(
        (variant) => variant.id === selectedVariantId,
      ) ?? null,
    [product.variants, selectedVariantId],
  );

  const selectedCartId = selectedVariant
    ? `${product.id}:${selectedVariant.id}`
    : product.id;

  const storedQuantity =
    cartItems[selectedCartId]?.quantity ?? 0;

  const quantity =
    forcedState === "added"
      ? localDemoQuantity
      : storedQuantity;

  const displaySize =
    selectedVariant?.title ?? product.size;

  const displayPrice =
    selectedVariant?.price ?? product.price;

  const displayPreviousPrice =
    selectedVariant?.previousPrice ??
    product.previousPrice;

  const isAvailable =
    product.availableForSale !== false &&
    product.unavailable !== true;

  const resolvedState: ProductCardState =
    forcedState ??
    (!isAvailable
      ? "out-of-stock"
      : quantity > 0
        ? "added"
        : product.requiresVariantSelection
          ? "choose-variant"
          : product.cardState === "on-offer"
            ? "on-offer"
            : "default");

  function addStandardProduct() {
    addItem({
      ...product,
      cardState: "default",
    });
  }

  function increaseQuantity() {
    if (forcedState === "added") {
      setLocalDemoQuantity((current) => current + 1);
      return;
    }

    increaseItem(selectedCartId);
  }

  function decreaseQuantity() {
    if (forcedState === "added") {
      setLocalDemoQuantity((current) =>
        Math.max(0, current - 1),
      );
      return;
    }

    decreaseItem(selectedCartId);
  }

  function addSelectedVariant(variant: ProductVariant) {
    const variantProduct: Product = {
      ...product,
      id: `${product.id}:${variant.id}`,
      size: variant.title,
      price: variant.price,
      previousPrice: variant.previousPrice,
      availableForSale: variant.availableForSale,
      unavailable: !variant.availableForSale,
      requiresVariantSelection: false,
      variants: undefined,
      cardState: "default",
    };

    setSelectedVariantId(variant.id);
    addItem(variantProduct);
    setVariantPickerOpen(false);
  }

  return (
    <>
      <article className="flex h-[314px] min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#DCE5EC] bg-white p-3 shadow-[0_4px_16px_rgba(15,23,42,0.045)]">
        <div className="relative h-[150px] shrink-0 overflow-hidden rounded-[12px] bg-[#EEF4F0]">
          <div
            className={cn(
              "absolute inset-0 transition",
              resolvedState === "out-of-stock" &&
                "opacity-40 grayscale-[25%]",
            )}
          >
            <ProductArtwork product={product} />
          </div>

          {resolvedState === "on-offer" && (
            <span className="absolute left-2 top-2 z-10 rounded-[5px] bg-[var(--accent-yellow)] px-2 py-1.5 text-[8px] font-extrabold leading-none text-[#171717]">
              {product.offerLabel ?? "ON OFFER"}
            </span>
          )}

          {resolvedState === "added" && (
            <span className="absolute left-2 top-2 z-10 flex items-center gap-1 rounded-full bg-[var(--primary-green)] px-2.5 py-1.5 text-[8px] font-extrabold text-white">
              <Check className="size-3" />
              Added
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
              setIsFavourite((current) => !current)
            }
            className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full bg-white/95 shadow-sm"
          >
            <Heart
              className={cn(
                "size-[17px] text-[var(--accent-red)]",
                isFavourite &&
                  "fill-[var(--accent-red)]",
              )}
              strokeWidth={2.5}
            />
          </button>
        </div>

        <div
          className={cn(
            "mt-2.5 flex min-h-0 flex-1 flex-col",
            resolvedState === "out-of-stock" &&
              "text-slate-400",
          )}
        >
          <span className="w-fit rounded-[5px] bg-[#F3F7FD] px-2 py-1 text-[9px] font-bold leading-none text-[var(--accent-blue)]">
            {resolvedState === "choose-variant"
              ? "Choose size"
              : displaySize}
          </span>

          <h3 className="mt-2 line-clamp-2 min-h-[36px] text-[14px] font-bold leading-[18px] tracking-[-0.015em] text-[var(--text-primary)]">
            {product.title}
          </h3>

          <p
            className={cn(
              "mt-1.5 flex items-center gap-1.5 text-[9px] font-semibold",
              resolvedState === "out-of-stock"
                ? "text-[var(--accent-red)]"
                : "text-[var(--primary-green)]",
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                resolvedState === "out-of-stock"
                  ? "bg-[var(--accent-red)]"
                  : "bg-[var(--primary-green)]",
              )}
            />

            {resolvedState === "out-of-stock"
              ? "Out of stock"
              : product.availability ??
                "Available today"}
          </p>

          <div className="mt-auto flex items-end justify-between gap-2 pt-2">
            <div
              className={cn(
                resolvedState === "out-of-stock" &&
                  "opacity-50",
              )}
            >
              <p className="text-[21px] font-extrabold leading-none tracking-[-0.035em] text-[var(--text-primary)]">
                {formatMoney(displayPrice)}
              </p>

              {displayPreviousPrice && (
                <p className="mt-1.5 text-[9px] font-bold leading-none text-[var(--accent-red)]">
                  Was {formatMoney(displayPreviousPrice)}
                </p>
              )}
            </div>

            <CardAction
              state={resolvedState}
              quantity={quantity}
              onAdd={addStandardProduct}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onChooseVariant={() =>
                setVariantPickerOpen(true)
              }
            />
          </div>
        </div>
      </article>

      {variantPickerOpen && (
        <VariantPicker
          product={product}
          selectedVariantId={selectedVariantId}
          onSelectVariant={setSelectedVariantId}
          onAddVariant={addSelectedVariant}
          onClose={() => setVariantPickerOpen(false)}
        />
      )}
    </>
  );
}

function CardAction({
  state,
  quantity,
  onAdd,
  onIncrease,
  onDecrease,
  onChooseVariant,
}: {
  state: ProductCardState;
  quantity: number;
  onAdd: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  onChooseVariant: () => void;
}) {
  if (state === "out-of-stock") {
    return (
      <button
        type="button"
        disabled
        className="flex h-10 shrink-0 cursor-not-allowed items-center gap-1.5 rounded-full border border-[#D6DEE6] bg-[#F4F6F8] px-3 text-[9px] font-bold text-[#8A97A8]"
      >
        <Bell className="size-3.5" />
        Notify me
      </button>
    );
  }

  if (state === "choose-variant") {
    return (
      <button
        type="button"
        onClick={onChooseVariant}
        className="flex h-10 shrink-0 items-center gap-1 rounded-full bg-[var(--primary-green)] px-3.5 text-[9px] font-bold text-white"
      >
        Choose options
        <ChevronRight className="size-3.5" />
      </button>
    );
  }

  if (state === "added" || quantity > 0) {
    return (
      <div className="flex h-10 shrink-0 items-center rounded-full bg-[var(--primary-green)] text-white">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={onDecrease}
          className="grid size-8 place-items-center"
        >
          <Minus className="size-3.5" strokeWidth={2.5} />
        </button>

        <span className="min-w-[20px] text-center text-[10px] font-extrabold">
          {quantity}
        </span>

        <button
          type="button"
          aria-label="Increase quantity"
          onClick={onIncrease}
          className="grid size-8 place-items-center"
        >
          <Plus className="size-3.5" strokeWidth={2.5} />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label="Add product to cart"
      onClick={onAdd}
      className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--primary-green)] text-white transition hover:bg-[var(--primary-green-dark)] active:scale-95"
    >
      <Plus className="size-5" strokeWidth={2.5} />
    </button>
  );
}

function VariantPicker({
  product,
  selectedVariantId,
  onSelectVariant,
  onAddVariant,
  onClose,
}: {
  product: Product;
  selectedVariantId: string | null;
  onSelectVariant: (variantId: string) => void;
  onAddVariant: (variant: ProductVariant) => void;
  onClose: () => void;
}) {
  const variants = product.variants ?? [];

  const selectedVariant =
    variants.find(
      (variant) => variant.id === selectedVariantId,
    ) ??
    variants.find((variant) => variant.availableForSale) ??
    null;

  return (
    <div className="fixed inset-0 z-[120] grid place-items-center bg-black/45 p-5">
      <button
        type="button"
        aria-label="Close variant selector"
        onClick={onClose}
        className="absolute inset-0"
      />

      <section className="relative overflow-hidden z-10 w-full max-w-[420px] rounded-[22px] bg-white p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--primary-green)]">
              Choose a variant
            </p>

            <h2 className="mt-1 text-[21px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
              {product.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-[#F1F5F8]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-5 space-y-2.5">
          {variants.map((variant) => {
            const selected =
              selectedVariant?.id === variant.id;

            return (
              <button
                type="button"
                key={variant.id}
                disabled={!variant.availableForSale}
                onClick={() =>
                  onSelectVariant(variant.id)
                }
                className={cn(
                  "flex min-h-[62px] w-full items-center justify-between rounded-[13px] border px-4 text-left",
                  selected
                    ? "border-[var(--primary-green)] bg-[#ECF8F0]"
                    : "border-[#DDE5EC] bg-white",
                  !variant.availableForSale &&
                    "cursor-not-allowed opacity-45",
                )}
              >
                <div>
                  <p className="text-[13px] font-extrabold">
                    {variant.title}
                  </p>

                  {!variant.availableForSale && (
                    <p className="mt-1 text-[9px] font-bold text-[var(--accent-red)]">
                      Out of stock
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-[15px] font-extrabold">
                    {formatMoney(variant.price)}
                  </p>

                  {variant.previousPrice && (
                    <p className="mt-1 text-[9px] font-bold text-[var(--accent-red)]">
                      Was{" "}
                      {formatMoney(
                        variant.previousPrice,
                      )}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!selectedVariant?.availableForSale}
          onClick={() => {
            if (selectedVariant) {
              onAddVariant(selectedVariant);
            }
          }}
          className="mt-5 h-12 w-full rounded-full bg-[var(--primary-green)] text-[13px] font-extrabold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {selectedVariant
            ? `Add ${selectedVariant.title} · ${formatMoney(
                selectedVariant.price,
              )}`
            : "Select an option"}
        </button>
      </section>
    </div>
  );
}
