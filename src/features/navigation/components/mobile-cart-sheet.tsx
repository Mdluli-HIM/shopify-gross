"use client";

import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { ProductArtwork } from "@/features/home/components/product-artwork";
import type { SearchCatalogProduct } from "@/features/search/data/search-catalog.generated";
import { useMobileViewportHeight } from "@/hooks/use-mobile-viewport-height";
import { cn } from "@/lib/cn";
import { useCartStore } from "@/store/cart-store";

type MobileCartSheetProps = {
  open: boolean;
  onClose: () => void;
};

type CartLine = {
  product: SearchCatalogProduct;
  quantity: number;
};

type CartToast = {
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

const FULL_SCREEN_TOP_GAP = 8;

const EMPTY_COLLAPSED_RATIO = 0.5;
const FILLED_COLLAPSED_RATIO = 0.7;

const EMPTY_MIN_HEIGHT = 420;
const EMPTY_MAX_HEIGHT = 500;

const FILLED_MIN_HEIGHT = 600;
const FILLED_MAX_HEIGHT = 760;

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

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null
  );
}

function normalizeCartLines(
  rawItems: unknown,
): CartLine[] {
  if (!isRecord(rawItems)) {
    return [];
  }

  return Object.values(rawItems)
    .map((rawEntry) => {
      if (!isRecord(rawEntry)) {
        return null;
      }

      const quantity =
        typeof rawEntry.quantity ===
        "number"
          ? rawEntry.quantity
          : 0;

      const rawProduct =
        isRecord(rawEntry.product)
          ? rawEntry.product
          : rawEntry;

      const validProduct =
        typeof rawProduct.id ===
          "string" &&
        typeof rawProduct.title ===
          "string" &&
        typeof rawProduct.price ===
          "number" &&
        typeof rawProduct.image ===
          "string";

      if (
        !validProduct ||
        quantity <= 0
      ) {
        return null;
      }

      return {
        product:
          rawProduct as unknown as SearchCatalogProduct,
        quantity,
      };
    })
    .filter(
      (
        line,
      ): line is CartLine =>
        line !== null,
    );
}

function formatCartMoney(
  value: number,
): string {
  return `R${value.toFixed(2)}`;
}

export function MobileCartSheet({
  open,
  onClose,
}: MobileCartSheetProps) {
  const dialogRef =
    useRef<HTMLDivElement>(null);

  const dragStateRef =
    useRef<DragState | null>(null);

  const didDragRef =
    useRef(false);

  const rawItems = useCartStore(
    (state) => state.items,
  );

  const increaseItem = useCartStore(
    (state) => state.increaseItem,
  );

  const decreaseItem = useCartStore(
    (state) => state.decreaseItem,
  );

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
    toast,
    setToast,
  ] = useState<CartToast | null>(
    null,
  );

  const cartLines = useMemo(
    () =>
      normalizeCartLines(
        rawItems,
      ),
    [rawItems],
  );

  const hasItems =
    cartLines.length > 0;

  const subtotal = useMemo(
    () =>
      cartLines.reduce(
        (total, line) =>
          total +
          line.product.price *
            line.quantity,
        0,
      ),
    [cartLines],
  );

  const savings = useMemo(
    () =>
      cartLines.reduce(
        (total, line) => {
          const previousPrice =
            typeof line.product
              .previousPrice ===
            "number"
              ? line.product
                  .previousPrice
              : line.product.price;

          const savingPerItem =
            Math.max(
              0,
              previousPrice -
                line.product.price,
            );

          return (
            total +
            savingPerItem *
              line.quantity
          );
        },
        0,
      ),
    [cartLines],
  );

  const fullHeight = Math.max(
    520,
    viewportHeight -
      FULL_SCREEN_TOP_GAP,
  );

  const desiredCollapsedHeight =
    viewportHeight *
    (
      hasItems
        ? FILLED_COLLAPSED_RATIO
        : EMPTY_COLLAPSED_RATIO
    );

  const requestedMinimum =
    hasItems
      ? FILLED_MIN_HEIGHT
      : EMPTY_MIN_HEIGHT;

  const requestedMaximum =
    hasItems
      ? FILLED_MAX_HEIGHT
      : EMPTY_MAX_HEIGHT;

  const collapsedMaximum =
    Math.max(
      360,
      Math.min(
        requestedMaximum,
        fullHeight,
      ),
    );

  const collapsedMinimum =
    Math.min(
      requestedMinimum,
      collapsedMaximum,
    );

  const collapsedHeight = clamp(
    desiredCollapsedHeight,
    collapsedMinimum,
    collapsedMaximum,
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

  const visibleSheetHeight =
    clamp(
      fullHeight -
        renderedTranslate,
      320,
      fullHeight,
    );

  const visibleProgress =
    open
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
      ? 0.3 +
        visibleProgress * 0.7
      : 0;

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout =
      window.setTimeout(() => {
        setToast(null);
      }, 2200);

    return () => {
      window.clearTimeout(
        timeout,
      );
    };
  }, [toast]);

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
    setExpanded(false);
    setCurrentTranslate(null);
    setDragging(false);
    setToast(null);

    dragStateRef.current = null;
    didDragRef.current = false;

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
      return;
    }

    expandSheet();
  }

  function showCartToast(
    productTitle: string,
  ) {
    setToast({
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

  function increaseQuantity(
    line: CartLine,
  ) {
    increaseItem(
      line.product.id,
    );

    showCartToast(
      line.product.title,
    );
  }

  function removeLine(
    line: CartLine,
  ) {
    for (
      let index = 0;
      index < line.quantity;
      index += 1
    ) {
      decreaseItem(
        line.product.id,
      );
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
      // The browser may already
      // have released the pointer.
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

    const expansionThreshold =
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
        expansionThreshold ||
      velocity < -0.72
    ) {
      expandSheet();

      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);

      return;
    }

    collapseSheet();

    window.setTimeout(() => {
      didDragRef.current = false;
    }, 0);
  }

  function handleHandleKeyDown(
    event: ReactKeyboardEvent<HTMLDivElement>,
  ) {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      toggleSheetSize();
      return;
    }

    if (
      event.key === "ArrowUp"
    ) {
      event.preventDefault();
      expandSheet();
      return;
    }

    if (
      event.key === "ArrowDown"
    ) {
      event.preventDefault();

      if (expanded) {
        collapseSheet();
      } else {
        closeSheet();
      }

      return;
    }

    if (
      event.key === "Escape"
    ) {
      event.preventDefault();
      closeSheet();
    }
  }

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "fixed inset-0 z-[140] lg:hidden",
        "transition-[visibility] duration-0",
        open
          ? "visible"
          : "invisible pointer-events-none delay-[420ms]",
      )}
    >
      <button
        type="button"
        aria-label="Close cart"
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
        aria-labelledby="mobile-cart-title"
        tabIndex={-1}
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
        <div
          className="relative flex min-h-0 flex-col px-5 pt-2 min-[390px]:px-6"
          style={{
            height: `${visibleSheetHeight}px`,
            transition:
              dragging && open
                ? "none"
                : (
                    "height 420ms " +
                    "cubic-bezier(0.16,1,0.3,1)"
                  ),
          }}
        >
          <div
            role="button"
            tabIndex={0}
            aria-expanded={
              expanded
            }
            aria-label={
              expanded
                ? "Collapse cart"
                : "Expand cart"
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
                "h-[6px] rounded-full bg-[#DCE4EB] transition-[width,background-color] duration-200",
                dragging
                  ? "w-[76px] bg-[#B8C5D2]"
                  : "w-[62px]",
              )}
            />
          </div>

          <header className="flex shrink-0 items-center justify-between gap-4 pb-5 pt-1">
            <h2
              id="mobile-cart-title"
              className="text-[25px] font-extrabold tracking-[-0.035em] text-[var(--text-primary)] min-[390px]:text-[27px]"
            >
              Your Cart
            </h2>

            <p
              aria-live="polite"
              className="shrink-0 text-[13px] font-extrabold text-[#71829B] min-[390px]:text-[14px]"
            >
              {cartLines.length}{" "}
              {cartLines.length === 1
                ? "item"
                : "items"}
            </p>
          </header>

          {hasItems ? (
            <CartWithItems
              cartLines={cartLines}
              subtotal={subtotal}
              savings={savings}
              onClose={closeSheet}
              onIncrease={
                increaseQuantity
              }
              onDecrease={(
                line,
              ) =>
                decreaseItem(
                  line.product.id,
                )
              }
              onRemove={removeLine}
            />
          ) : (
            <EmptyCart
              onClose={closeSheet}
            />
          )}

          <div
            aria-live="polite"
            aria-hidden={!toast}
            className={cn(
              "pointer-events-auto absolute inset-x-5 bottom-[max(14px,env(safe-area-inset-bottom))] z-30",
              "flex min-h-[64px] items-center gap-3 rounded-[12px] bg-[#17253A] px-4 text-white",
              "shadow-[0_14px_34px_rgba(15,23,42,0.32)]",
              "transition-[opacity,transform] duration-300",
              toast
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-4 opacity-0",
            )}
          >
            <CheckCircle2
              aria-hidden="true"
              className="size-[24px] shrink-0 text-[#22C55E]"
              strokeWidth={2.5}
            />

            <span className="min-w-0 flex-1 truncate text-[13px] font-bold">
              {toast
                ? `${toast.title} added to your cart`
                : "Product added to your cart"}
            </span>

            <button
              type="button"
              onClick={() => {
                setToast(null);
                expandSheet();
              }}
              className="shrink-0 text-[13px] font-extrabold text-white"
            >
              View cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyCart({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col pb-[max(12px,env(safe-area-inset-bottom))]">
      <section className="flex min-h-0 flex-1 flex-col items-center justify-center px-2 pb-3 pt-1 text-center">
        <div className="grid size-[82px] place-items-center rounded-full border border-[#DCE5EB] bg-[#FAFBFC]">
          <ShoppingCart
            aria-hidden="true"
            className="size-[38px] text-[#93A5BD]"
            strokeWidth={1.8}
          />
        </div>

        <h3 className="mt-5 text-[17px] font-extrabold tracking-[-0.02em] text-[var(--text-primary)] min-[390px]:text-[18px]">
          Your cart is empty
        </h3>

        <p className="mt-2 max-w-[360px] text-[14px] font-medium leading-[21px] text-[#71829B] min-[390px]:text-[15px]">
          Browse our fresh products
          and start adding to your cart
        </p>
      </section>

      <Link
        href="/collections/fresh-fruit-vegetables"
        onClick={onClose}
        className="flex min-h-[52px] shrink-0 items-center justify-center rounded-full bg-[var(--primary-green)] px-6 text-[16px] font-extrabold text-white transition active:scale-[0.98] active:bg-[var(--primary-green-dark)]"
      >
        Start shopping
      </Link>

      <div
        aria-hidden="true"
        className="mx-auto mt-5 h-[5px] w-[150px] max-w-[42vw] shrink-0 rounded-full bg-black"
      />
    </div>
  );
}

function CartWithItems({
  cartLines,
  subtotal,
  savings,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
}: {
  cartLines: CartLine[];
  subtotal: number;
  savings: number;
  onClose: () => void;
  onIncrease: (
    line: CartLine,
  ) => void;
  onDecrease: (
    line: CartLine,
  ) => void;
  onRemove: (
    line: CartLine,
  ) => void;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col pb-[max(14px,env(safe-area-inset-bottom))]">
      <div className="min-h-0 flex-1 divide-y divide-[#DCE5EB] overflow-y-auto overscroll-contain pr-0.5">
        {cartLines.map((line) => (
          <CartProductRow
            key={line.product.id}
            line={line}
            onIncrease={
              onIncrease
            }
            onDecrease={
              onDecrease
            }
            onRemove={
              onRemove
            }
          />
        ))}
      </div>

      <div className="shrink-0 border-t border-[#DCE5EB] bg-white pt-5">
        <dl className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[14px] font-bold text-[#71829B]">
              Subtotal
            </dt>

            <dd className="text-[15px] font-extrabold text-[var(--text-primary)]">
              {formatCartMoney(
                subtotal,
              )}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4">
            <dt className="text-[14px] font-bold text-[#71829B]">
              Delivery
            </dt>

            <dd className="text-[14px] font-extrabold text-[var(--primary-green)]">
              Calculated at checkout
            </dd>
          </div>

          {savings > 0 && (
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[14px] font-extrabold text-[#FA4A55]">
                Savings
              </dt>

              <dd className="text-[15px] font-extrabold text-[#FA4A55]">
                -
                {formatCartMoney(
                  savings,
                )}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 space-y-3">
          <Link
            href="/checkout"
            onClick={onClose}
            className="flex min-h-[62px] items-center justify-center rounded-full bg-[var(--primary-green)] px-6 text-[16px] font-extrabold text-white transition active:scale-[0.98] active:bg-[var(--primary-green-dark)]"
          >
            Checkout
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[58px] w-full items-center justify-center rounded-full border-2 border-[var(--primary-green)] bg-white px-6 text-[15px] font-extrabold text-[var(--primary-green)] transition active:scale-[0.98] active:bg-[#F2F8F4]"
          >
            Continue shopping
          </button>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto mt-5 h-[5px] w-[150px] max-w-[42vw] rounded-full bg-black"
        />
      </div>
    </div>
  );
}

function CartProductRow({
  line,
  onIncrease,
  onDecrease,
  onRemove,
}: {
  line: CartLine;
  onIncrease: (
    line: CartLine,
  ) => void;
  onDecrease: (
    line: CartLine,
  ) => void;
  onRemove: (
    line: CartLine,
  ) => void;
}) {
  return (
    <article className="flex min-h-[102px] items-center gap-3 py-4">
      <div className="relative size-[66px] shrink-0 overflow-hidden rounded-[9px] border border-[#E1E7EC] bg-[#F3F5F3] min-[390px]:size-[70px]">
        <ProductArtwork
          product={line.product}
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-[15px] font-extrabold leading-[19px] text-[var(--text-primary)] min-[390px]:text-[16px]">
          {line.product.title}
        </h3>

        <p className="mt-1 text-[16px] font-extrabold leading-none text-[var(--text-primary)] min-[390px]:text-[17px]">
          {formatCartMoney(
            line.product.price,
          )}
        </p>
      </div>

      <div
        role="group"
        aria-label={`Change ${line.product.title} quantity`}
        className="flex h-[42px] shrink-0 items-center overflow-hidden rounded-full bg-[#F3F6F8] text-[var(--text-primary)]"
      >
        <button
          type="button"
          aria-label={`Decrease ${line.product.title} quantity`}
          onClick={() =>
            onDecrease(line)
          }
          className="grid h-full w-[34px] place-items-center text-[#71829B] transition active:bg-[#E5ECEF]"
        >
          <Minus
            aria-hidden="true"
            className="size-[16px]"
            strokeWidth={2.7}
          />
        </button>

        <span
          aria-live="polite"
          className="min-w-[26px] text-center text-[13px] font-extrabold tabular-nums"
        >
          {line.quantity}
        </span>

        <button
          type="button"
          aria-label={`Increase ${line.product.title} quantity`}
          onClick={() =>
            onIncrease(line)
          }
          className="grid h-full w-[34px] place-items-center text-[var(--primary-green)] transition active:bg-[#E5ECEF]"
        >
          <Plus
            aria-hidden="true"
            className="size-[16px]"
            strokeWidth={3}
          />
        </button>
      </div>

      <button
        type="button"
        aria-label={`Remove ${line.product.title} from cart`}
        onClick={() =>
          onRemove(line)
        }
        className="grid size-[38px] shrink-0 place-items-center rounded-full text-[#93A5BD] transition active:scale-90 active:bg-[#F1F4F6] active:text-[#FA4A55]"
      >
        <Trash2
          aria-hidden="true"
          className="size-[22px]"
          strokeWidth={2.2}
        />
      </button>
    </article>
  );
}
