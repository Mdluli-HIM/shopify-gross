"use client";

import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
} from "lucide-react";
import Link from "next/link";
import type {
  PointerEvent as ReactPointerEvent,
} from "react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { ProductArtwork } from "@/features/home/components/product-artwork";
import {
  searchCatalog,
  type SearchCatalogProduct,
} from "@/features/search/data/search-catalog.generated";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";
import { useMobileViewportHeight } from "@/hooks/use-mobile-viewport-height";
import { useCartStore } from "@/store/cart-store";
import { useFavouritesStore } from "@/store/favourites-store";

type MobileFavouritesSheetProps = {
  open: boolean;
  onClose: () => void;
};

type AddedFeedback = {
  id: number;
  title: string;
};

type DragState = {
  pointerId: number;
  startY: number;
  startTime: number;
  startTranslate: number;
  lastTranslate: number;
  moved: boolean;
};

const MIN_COLLAPSED_HEIGHT = 500;
const MAX_COLLAPSED_HEIGHT = 650;
const COLLAPSED_VIEWPORT_RATIO = 0.59;
const FULL_SCREEN_TOP_GAP = 8;

function clamp(
  value: number,
  minimum: number,
  maximum: number,
): number {
  return Math.min(
    Math.max(value, minimum),
    maximum,
  );
}

export function MobileFavouritesSheet({
  open,
  onClose,
}: MobileFavouritesSheetProps) {
  const dialogRef =
    useRef<HTMLDivElement>(null);

  const dragStateRef =
    useRef<DragState | null>(null);

  const didDragRef =
    useRef(false);

  const viewportHeight =
    useMobileViewportHeight();

  const [
    expanded,
    setExpanded,
  ] = useState(false);

  const [
    dragging,
    setDragging,
  ] = useState(false);

  const [
    currentTranslate,
    setCurrentTranslate,
  ] = useState<number | null>(
    null,
  );

  const [
    addedFeedback,
    setAddedFeedback,
  ] = useState<AddedFeedback | null>(
    null,
  );

  const favouriteProductIds =
    useFavouritesStore(
      (state) =>
        state.productIds,
    );

  const favouriteProducts =
    useMemo(() => {
      return favouriteProductIds
        .map((productId) =>
          searchCatalog.find(
            (product) =>
              product.id ===
              productId,
          ),
        )
        .filter(
          (
            product,
          ): product is SearchCatalogProduct =>
            Boolean(product),
        );
    }, [favouriteProductIds]);

  const hasFavourites =
    favouriteProducts.length > 0;

  const fullHeight = Math.max(
    520,
    viewportHeight -
      FULL_SCREEN_TOP_GAP,
  );

  const collapsedHeight = clamp(
    viewportHeight *
      COLLAPSED_VIEWPORT_RATIO,
    MIN_COLLAPSED_HEIGHT,
    Math.min(
      MAX_COLLAPSED_HEIGHT,
      fullHeight,
    ),
  );

  const collapsedTranslate =
    Math.max(
      0,
      fullHeight -
        collapsedHeight,
    );

  const restingTranslate =
    expanded
      ? 0
      : collapsedTranslate;

  const renderedTranslate =
    !open
      ? fullHeight
      : (
          currentTranslate ??
          restingTranslate
        );

  const visibleProgress = open
    ? clamp(
        1 -
          renderedTranslate /
            fullHeight,
        0,
        1,
      )
    : 0;

  const backdropOpacity =
    open
      ? 0.28 +
        visibleProgress * 0.72
      : 0;

  useEffect(() => {
    if (!addedFeedback) {
      return;
    }

    const timeout =
      window.setTimeout(() => {
        setAddedFeedback(null);
      }, 1700);

    return () => {
      window.clearTimeout(
        timeout,
      );
    };
  }, [addedFeedback]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    const previouslyFocused =
      document.activeElement instanceof
      HTMLElement
        ? document.activeElement
        : null;

    document.body.style.overflow =
      "hidden";

    function handleKeyDown(
      event: KeyboardEvent,
    ) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    window.requestAnimationFrame(
      () => {
        dialogRef.current?.focus({
          preventScroll: true,
        });
      },
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );

      previouslyFocused?.focus({
        preventScroll: true,
      });
    };
  }, [
    open,
    onClose,
  ]);

  function closeSheet() {
    setAddedFeedback(null);
    setCurrentTranslate(null);
    setDragging(false);
    dragStateRef.current = null;

    onClose();
  }

  function expandSheet() {
    setCurrentTranslate(null);
    setExpanded(true);
  }

  function collapseSheet() {
    setCurrentTranslate(null);
    setExpanded(false);
  }

  function toggleSheetSize() {
    if (didDragRef.current) {
      return;
    }

    if (expanded) {
      collapseSheet();
    } else {
      expandSheet();
    }
  }

  function calculateDragTranslate(
    startTranslate: number,
    deltaY: number,
  ): number {
    let nextTranslate =
      startTranslate + deltaY;

    if (nextTranslate < 0) {
      nextTranslate *= 0.16;
    }

    const maximumTranslate =
      fullHeight - 58;

    if (
      nextTranslate >
      maximumTranslate
    ) {
      nextTranslate =
        maximumTranslate +
        (
          nextTranslate -
          maximumTranslate
        ) *
          0.16;
    }

    return nextTranslate;
  }

  function handlePointerDown(
    event: ReactPointerEvent<HTMLDivElement>,
  ) {
    if (!open) {
      return;
    }

    event.currentTarget.setPointerCapture(
      event.pointerId,
    );

    const startTranslate =
      currentTranslate ??
      restingTranslate;

    dragStateRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startTime:
        performance.now(),
      startTranslate,
      lastTranslate:
        startTranslate,
      moved: false,
    };

    didDragRef.current = false;

    setDragging(true);
    setCurrentTranslate(
      startTranslate,
    );
  }

  function handlePointerMove(
    event: ReactPointerEvent<HTMLDivElement>,
  ) {
    const dragState =
      dragStateRef.current;

    if (
      !dragState ||
      dragState.pointerId !==
        event.pointerId
    ) {
      return;
    }

    const deltaY =
      event.clientY -
      dragState.startY;

    if (
      Math.abs(deltaY) > 4
    ) {
      dragState.moved = true;
      didDragRef.current = true;
    }

    const nextTranslate =
      calculateDragTranslate(
        dragState.startTranslate,
        deltaY,
      );

    dragState.lastTranslate =
      nextTranslate;

    setCurrentTranslate(
      nextTranslate,
    );
  }

  function finishDrag(
    event: ReactPointerEvent<HTMLDivElement>,
  ) {
    const dragState =
      dragStateRef.current;

    if (
      !dragState ||
      dragState.pointerId !==
        event.pointerId
    ) {
      return;
    }

    try {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    } catch {
      // The pointer may already have
      // been released by the browser.
    }

    const elapsedTime =
      Math.max(
        1,
        performance.now() -
          dragState.startTime,
      );

    const totalDistance =
      event.clientY -
      dragState.startY;

    const velocity =
      totalDistance /
      elapsedTime;

    const finalTranslate =
      dragState.lastTranslate;

    dragStateRef.current = null;

    setDragging(false);
    setCurrentTranslate(null);

    const closeThreshold =
      collapsedTranslate + 125;

    const expandThreshold =
      collapsedTranslate * 0.48;

    if (
      finalTranslate >
        closeThreshold ||
      (
        velocity > 1.05 &&
        finalTranslate >
          collapsedTranslate
      )
    ) {
      closeSheet();
      return;
    }

    if (
      finalTranslate <
        expandThreshold ||
      velocity < -0.72
    ) {
      expandSheet();
      return;
    }

    collapseSheet();

    window.setTimeout(() => {
      didDragRef.current = false;
    }, 0);
  }

  function handleHandleKeyDown(
    event: React.KeyboardEvent<HTMLDivElement>,
  ) {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      toggleSheetSize();
    }

    if (
      event.key ===
      "ArrowUp"
    ) {
      event.preventDefault();
      expandSheet();
    }

    if (
      event.key ===
      "ArrowDown"
    ) {
      event.preventDefault();

      if (expanded) {
        collapseSheet();
      } else {
        closeSheet();
      }
    }
  }

  function showAddedFeedback(
    productTitle: string,
  ) {
    setAddedFeedback({
      id: Date.now(),
      title: productTitle,
    });

    if (
      typeof navigator !==
        "undefined" &&
      "vibrate" in navigator
    ) {
      navigator.vibrate(18);
    }
  }

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "fixed inset-0 z-[130] lg:hidden",
        open
          ? "visible"
          : "invisible pointer-events-none",
      )}
    >
      <button
        type="button"
        aria-label="Close favourites"
        onClick={closeSheet}
        className="absolute inset-0 bg-[#111827]/52"
        style={{
          opacity:
            backdropOpacity,
          transition: dragging
            ? "none"
            : (
                "opacity 360ms " +
                "cubic-bezier(0.22,1,0.36,1)"
              ),
        }}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-favourites-title"
        tabIndex={-1}
        onTransitionEnd={(
          event,
        ) => {
          if (
            event.target !==
            event.currentTarget
          ) {
            return;
          }

          if (!open) {
            setExpanded(false);
            setCurrentTranslate(
              null,
            );
          }
        }}
        className="absolute inset-x-0 bottom-0 overflow-hidden bg-white outline-none shadow-[0_-20px_70px_rgba(15,23,42,0.22)] will-change-transform"
        style={{
          height: `${fullHeight}px`,
          transform: `translate3d(0, ${renderedTranslate}px, 0)`,
          transition:
            dragging && open
              ? "none"
              : (
                  "transform 420ms " +
                  "cubic-bezier(0.16,1,0.3,1), " +
                  "border-radius 320ms ease"
                ),
          borderRadius: expanded
            ? "26px 26px 0 0"
            : "30px 30px 0 0",
        }}
      >
        <div className="relative flex h-full min-h-0 flex-col px-5 pt-2 min-[390px]:px-6">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={
              expanded
            }
            aria-label={
              expanded
                ? "Collapse favourites"
                : "Expand favourites"
            }
            onClick={
              toggleSheetSize
            }
            onKeyDown={
              handleHandleKeyDown
            }
            onPointerDown={
              handlePointerDown
            }
            onPointerMove={
              handlePointerMove
            }
            onPointerUp={
              finishDrag
            }
            onPointerCancel={
              finishDrag
            }
            className={cn(
              "flex h-10 shrink-0 touch-none select-none items-center justify-center outline-none",
              dragging
                ? "cursor-grabbing"
                : "cursor-grab",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-[6px] rounded-full bg-[#DDE4EA] transition-[width,background-color] duration-200",
                dragging
                  ? "w-[76px] bg-[#B9C5D1]"
                  : "w-[62px]",
              )}
            />
          </div>

          <header className="flex shrink-0 items-center justify-between gap-4 pb-4 pt-2">
            <h2
              id="mobile-favourites-title"
              className="text-[25px] font-extrabold tracking-[-0.035em] text-[var(--text-primary)] min-[390px]:text-[27px]"
            >
              Favourites
            </h2>

            <p
              aria-live="polite"
              className="shrink-0 text-[13px] font-extrabold text-[#71829B] min-[390px]:text-[14px]"
            >
              {
                favouriteProducts.length
              }{" "}
              {favouriteProducts.length ===
              1
                ? "saved product"
                : "saved products"}
            </p>
          </header>

          {hasFavourites ? (
            <FavouritesProductState
              open={open}
              expanded={expanded}
              products={
                favouriteProducts
              }
              onExpand={
                expandSheet
              }
              onAdded={
                showAddedFeedback
              }
            />
          ) : (
            <EmptyFavouritesState
              open={open}
              onClose={closeSheet}
            />
          )}

          <div
            aria-live="polite"
            aria-hidden={
              !addedFeedback
            }
            className={cn(
              "pointer-events-none absolute bottom-[34px] left-1/2 z-20",
              "flex max-w-[calc(100%-40px)] -translate-x-1/2 items-center gap-2",
              "rounded-full bg-[#0F172A] px-4 py-3 text-white",
              "shadow-[0_10px_30px_rgba(15,23,42,0.25)]",
              "transition-[opacity,transform] duration-300",
              addedFeedback
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0",
            )}
          >
            <ShoppingCart
              aria-hidden="true"
              className="size-[17px] shrink-0"
              strokeWidth={2.6}
            />

            <span className="truncate text-[12px] font-extrabold min-[390px]:text-[13px]">
              {addedFeedback
                ? `${addedFeedback.title} added to cart`
                : "Added to cart"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FavouritesProductState({
  open,
  expanded,
  products,
  onExpand,
  onAdded,
}: {
  open: boolean;
  expanded: boolean;
  products: SearchCatalogProduct[];
  onExpand: () => void;
  onAdded: (
    title: string,
  ) => void;
}) {
  const visibleProducts =
    expanded
      ? products
      : products.slice(0, 4);

  return (
    <div className="flex min-h-0 flex-1 flex-col pb-[max(14px,env(safe-area-inset-bottom))]">
      <div className="min-h-0 flex-1 divide-y divide-[#DCE5EB] overflow-y-auto overscroll-contain pr-0.5">
        {visibleProducts.map(
          (
            product,
            index,
          ) => (
            <FavouriteProductRow
              key={product.id}
              open={open}
              index={index}
              product={product}
              onAdded={
                onAdded
              }
            />
          ),
        )}
      </div>

      {!expanded && (
        <div
          className={cn(
            "shrink-0 pt-3",
            "transition-[opacity,transform] duration-500",
            open
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0",
          )}
          style={{
            transitionDelay: open
              ? "360ms"
              : "0ms",
          }}
        >
          <button
            type="button"
            onClick={onExpand}
            className="group mx-auto flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-4 text-[15px] font-extrabold text-[var(--primary-green)] outline-none transition active:scale-[0.97] active:bg-[#F1F7F3] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
          >
            View all favourites

            <ArrowRight
              aria-hidden="true"
              className="size-[17px] transition-transform duration-200 group-active:translate-x-1"
              strokeWidth={2.8}
            />
          </button>

          <div
            aria-hidden="true"
            className="mx-auto mt-2 h-[5px] w-[150px] max-w-[42vw] rounded-full bg-black"
          />
        </div>
      )}
    </div>
  );
}

function FavouriteProductRow({
  open,
  index,
  product,
  onAdded,
}: {
  open: boolean;
  index: number;
  product: SearchCatalogProduct;
  onAdded: (
    title: string,
  ) => void;
}) {
  const addItem = useCartStore(
    (state) => state.addItem,
  );

  const increaseItem = useCartStore(
    (state) =>
      state.increaseItem,
  );

  const decreaseItem = useCartStore(
    (state) =>
      state.decreaseItem,
  );

  const quantity = useCartStore(
    (state) =>
      state.items[product.id]
        ?.quantity ?? 0,
  );

  const availability =
    product.availability ??
    "Available today";

  const lowStock =
    availability
      .toLowerCase()
      .includes("low stock");

  function addProductToCart() {
    if (quantity > 0) {
      increaseItem(product.id);
    } else {
      addItem(product);
    }

    onAdded(product.title);
  }

  return (
    <article
      className={cn(
        "flex min-h-[92px] items-center gap-3 py-3",
        "transition-[opacity,transform] duration-500",
        "ease-[cubic-bezier(0.22,1,0.36,1)]",
        open
          ? "translate-y-0 opacity-100"
          : "translate-y-5 opacity-0",
      )}
      style={{
        transitionDelay: open
          ? `${145 + index * 62}ms`
          : "0ms",
      }}
    >
      <div className="relative size-[66px] shrink-0 overflow-hidden rounded-[9px] border border-[#E1E7EC] bg-[#F3F5F3] min-[390px]:size-[70px]">
        <ProductArtwork
          product={product}
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <h3 className="line-clamp-2 text-[15px] font-extrabold leading-[19px] text-[var(--text-primary)] min-[390px]:text-[16px]">
            {product.title}
          </h3>

          <span className="shrink-0 text-[11px] font-bold text-[#71829B] min-[390px]:text-[12px]">
            {product.size}
          </span>
        </div>

        <p className="mt-1 text-[17px] font-extrabold leading-none text-[var(--text-primary)] min-[390px]:text-[18px]">
          {formatMoney(
            product.price,
          )}
        </p>

        <span
          className={cn(
            "mt-2 inline-flex min-h-[22px] items-center rounded-[5px] px-2 text-[11px] font-extrabold leading-none",
            lowStock
              ? "bg-[#FFF2E8] text-[#F36A21]"
              : "bg-[#E9F8EF] text-[var(--primary-green)]",
          )}
        >
          {availability}
        </span>
      </div>

      <div className="shrink-0">
        {quantity === 0 ? (
          <button
            type="button"
            aria-label={`Add ${product.title} to cart`}
            onClick={
              addProductToCart
            }
            className="grid size-[42px] place-items-center rounded-full bg-[var(--primary-green)] text-white outline-none transition-[transform,background-color] duration-200 motion-safe:animate-[favourite-control-in_180ms_ease-out] active:scale-[0.88] active:bg-[var(--primary-green-dark)] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)] focus-visible:ring-offset-2 min-[390px]:size-[44px]"
          >
            <Plus
              aria-hidden="true"
              className="size-[21px]"
              strokeWidth={3}
            />
          </button>
        ) : (
          <div
            role="group"
            aria-label={`Change ${product.title} quantity`}
            className="flex h-[42px] items-center overflow-hidden rounded-full bg-[var(--primary-green)] text-white shadow-[0_5px_16px_rgba(27,122,61,0.2)] motion-safe:animate-[favourite-control-in_180ms_ease-out] min-[390px]:h-[44px]"
          >
            <button
              type="button"
              aria-label={`Decrease ${product.title} quantity`}
              onClick={() =>
                decreaseItem(
                  product.id,
                )
              }
              className="grid h-full w-[34px] place-items-center outline-none transition active:scale-90 active:bg-white/20 focus-visible:bg-white/15 min-[390px]:w-[36px]"
            >
              <Minus
                aria-hidden="true"
                className="size-[15px]"
                strokeWidth={3}
              />
            </button>

            <span
              aria-live="polite"
              className="min-w-[22px] text-center text-[12px] font-extrabold tabular-nums min-[390px]:min-w-[24px] min-[390px]:text-[13px]"
            >
              {quantity}
            </span>

            <button
              type="button"
              aria-label={`Increase ${product.title} quantity`}
              onClick={
                addProductToCart
              }
              className="grid h-full w-[34px] place-items-center outline-none transition active:scale-90 active:bg-white/20 focus-visible:bg-white/15 min-[390px]:w-[36px]"
            >
              <Plus
                aria-hidden="true"
                className="size-[15px]"
                strokeWidth={3}
              />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

function EmptyFavouritesState({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 flex-col pb-[max(24px,env(safe-area-inset-bottom))]",
        "transition-[opacity,transform] duration-500",
        open
          ? "translate-y-0 opacity-100"
          : "translate-y-5 opacity-0",
      )}
      style={{
        transitionDelay: open
          ? "140ms"
          : "0ms",
      }}
    >
      <section className="flex flex-1 flex-col items-center justify-center px-2 pb-8 pt-10 text-center">
        <div className="grid size-[104px] place-items-center rounded-full border border-[#DCE5EB] bg-[#FAFBFC] shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
          <Heart
            aria-hidden="true"
            className="size-[47px] text-[#93A5BD]"
            strokeWidth={1.8}
          />
        </div>

        <h3 className="mt-7 text-[17px] font-extrabold tracking-[-0.02em] text-[var(--text-primary)] min-[390px]:text-[18px]">
          You have no saved products
          yet
        </h3>

        <p className="mt-3 max-w-[330px] text-[14px] font-medium leading-[21px] text-[#71829B] min-[390px]:text-[15px]">
          Save your favourite products
          for quick access
        </p>
      </section>

      <div className="shrink-0 space-y-3">
        <Link
          href="/collections/fresh-fruit-vegetables"
          onClick={onClose}
          className="flex min-h-[62px] w-full items-center justify-center rounded-full bg-[var(--primary-green)] px-6 text-[16px] font-extrabold text-white transition active:scale-[0.98]"
        >
          Browse products
        </Link>

        <Link
          href="/account/login"
          onClick={onClose}
          className="flex min-h-[62px] w-full items-center justify-center rounded-full border-2 border-[var(--primary-green)] bg-white px-6 text-[16px] font-extrabold text-[var(--primary-green)] transition active:scale-[0.98]"
        >
          Sign in to sync favourites
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-7 h-[5px] w-[150px] max-w-[42vw] rounded-full bg-black"
      />
    </div>
  );
}
