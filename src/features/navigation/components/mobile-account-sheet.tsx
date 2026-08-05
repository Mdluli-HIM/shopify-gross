"use client";

import {
  Bell,
  ChevronRight,
  CircleX,
  CreditCard,
  Gift,
  List,
  MapPin,
  Package2,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib/cn";
import { useMobileViewportHeight } from "@/hooks/use-mobile-viewport-height";

export type MobileAccountUser = {
  name: string;
  email: string;
  initials?: string;
};

type LegacySignedInAccount = {
  isSignedIn: true;
  name: string;
  email: string;
  initials?: string;
  notifications?: number;
};

type LegacySignedOutAccount = {
  isSignedIn: false;
};

type MobileAccountSheetProps = {
  open: boolean;
  user?: MobileAccountUser | null;
  notificationCount?: number;
  account?:
    | LegacySignedInAccount
    | LegacySignedOutAccount;
  onClose: () => void;
  onSignOut?: () => void;
};

type AccountNavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  notificationItem?: boolean;
};

type DragState = {
  pointerId: number;
  startY: number;
  startTime: number;
  startTranslate: number;
  lastTranslate: number;
};

const FULL_SCREEN_TOP_GAP = 8;

const COLLAPSED_VIEWPORT_RATIO = 0.57;
const MIN_COLLAPSED_HEIGHT = 500;
const MAX_COLLAPSED_HEIGHT = 640;

const signedInNavigationItems: AccountNavigationItem[] = [
  {
    label: "My Orders",
    href: "/account/orders",
    icon: Package2,
  },
  {
    label: "My Addresses",
    href: "/account/addresses",
    icon: MapPin,
  },
  {
    label: "Payment Methods",
    href: "/account/payment-methods",
    icon: CreditCard,
  },
  {
    label: "My Lists",
    href: "/account/lists",
    icon: List,
  },
  {
    label: "Notifications",
    href: "/account/notifications",
    icon: Bell,
    notificationItem: true,
  },
  {
    label: "Refer a Friend",
    href: "/refer-a-friend",
    icon: Gift,
  },
];

const signedOutNavigationItems = [
  {
    label: "Help Centre",
    href: "/help-centre",
  },
  {
    label: "Store Locator",
    href: "/stores",
  },
  {
    label: "About FreshDash",
    href: "/about",
  },
];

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

function getInitials(
  user: MobileAccountUser,
): string {
  if (user.initials?.trim()) {
    return user.initials
      .trim()
      .slice(0, 2)
      .toUpperCase();
  }

  return user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function MobileAccountSheet({
  open,
  user,
  notificationCount = 0,
  account,
  onClose,
  onSignOut,
}: MobileAccountSheetProps) {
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

  const resolvedUser:
    | MobileAccountUser
    | null =
    user ??
    (account?.isSignedIn
      ? {
          name: account.name,
          email: account.email,
          initials:
            account.initials,
        }
      : null);

  const resolvedNotificationCount =
    account?.isSignedIn
      ? (
          account.notifications ??
          notificationCount
        )
      : notificationCount;

  const fullHeight = Math.max(
    520,
    viewportHeight -
      FULL_SCREEN_TOP_GAP,
  );

  const collapsedMaximum =
    Math.max(
      400,
      Math.min(
        MAX_COLLAPSED_HEIGHT,
        fullHeight,
      ),
    );

  const collapsedMinimum =
    Math.min(
      MIN_COLLAPSED_HEIGHT,
      collapsedMaximum,
    );

  const collapsedHeight = clamp(
    viewportHeight *
      COLLAPSED_VIEWPORT_RATIO,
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
    setDragging(false);
    setCurrentTranslate(null);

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
      // Pointer may already have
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
      collapsedTranslate + 120;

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
    } else {
      collapseSheet();
    }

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

  function handleSignOut() {
    onSignOut?.();
    closeSheet();
  }

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "fixed inset-0 z-[130] lg:hidden",
        "transition-[visibility] duration-0",
        open
          ? "visible"
          : "invisible pointer-events-none delay-[420ms]",
      )}
    >
      <button
        type="button"
        aria-label="Close account menu"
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
        aria-labelledby="mobile-account-title"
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
            ? "24px 24px 0 0"
            : "28px 28px 0 0",
        }}
      >
        <div className="relative flex h-full min-h-0 flex-col px-5 pt-1 min-[390px]:px-6">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={
              expanded
            }
            aria-label={
              expanded
                ? "Collapse account menu"
                : "Expand account menu"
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
                "h-[5px] rounded-full bg-[#DCE4EB] transition-[width,background-color] duration-200",
                dragging
                  ? "w-[72px] bg-[#B8C5D2]"
                  : "w-[54px]",
              )}
            />
          </div>

          <header className="flex shrink-0 items-center justify-between gap-4 pb-3 pt-0">
            <h2
              id="mobile-account-title"
              className="text-[22px] font-extrabold tracking-[-0.035em] text-[var(--text-primary)] min-[390px]:text-[23px]"
            >
              My Account
            </h2>

            <button
              type="button"
              aria-label="Close account menu"
              onClick={closeSheet}
              className="grid size-[38px] shrink-0 place-items-center rounded-full text-[var(--text-primary)] outline-none transition active:scale-95 active:bg-[#F1F4F2] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
            >
              <CircleX
                aria-hidden="true"
                className="size-[25px]"
                strokeWidth={2.5}
              />
            </button>
          </header>

          {resolvedUser ? (
            <SignedInAccountContent
              user={resolvedUser}
              notificationCount={
                resolvedNotificationCount
              }
              onClose={closeSheet}
              onSignOut={
                handleSignOut
              }
            />
          ) : (
            <SignedOutAccountContent
              onClose={closeSheet}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function SignedInAccountContent({
  user,
  notificationCount,
  onClose,
  onSignOut,
}: {
  user: MobileAccountUser;
  notificationCount: number;
  onClose: () => void;
  onSignOut: () => void;
}) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[max(18px,env(safe-area-inset-bottom))]">
      <section className="flex items-center gap-4 py-3">
        <div className="grid size-[64px] shrink-0 place-items-center rounded-full bg-[var(--primary-green)] text-[19px] font-extrabold text-white">
          {getInitials(user)}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[19px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] min-[390px]:text-[20px]">
            Hello, {user.name}!
          </h3>

          <p className="mt-0.5 truncate text-[14px] font-medium text-[#71829B] min-[390px]:text-[15px]">
            {user.email}
          </p>
        </div>
      </section>

      <div className="my-4 border-t border-[#DDE5EA]" />

      <nav
        aria-label="Signed-in account navigation"
        className="space-y-0.5"
      >
        {signedInNavigationItems.map(
          (item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex min-h-[44px] items-center gap-3 rounded-[10px] px-0.5 text-[15px] font-extrabold text-[var(--text-primary)] outline-none transition active:bg-[#F4F7F5] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)] min-[390px]:min-h-[46px] min-[390px]:text-[16px]"
              >
                <Icon
                  aria-hidden="true"
                  className="size-[22px] shrink-0"
                  strokeWidth={2.35}
                />

                <span className="min-w-0 flex-1 truncate">
                  {item.label}
                </span>

                {item.notificationItem &&
                  notificationCount > 0 && (
                    <span
                      aria-label={`${notificationCount} unread notifications`}
                      className="grid min-w-[27px] place-items-center rounded-full bg-[#FA4A55] px-2 py-1 text-[11px] font-extrabold leading-none text-white"
                    >
                      {notificationCount}
                    </span>
                  )}

                <ChevronRight
                  aria-hidden="true"
                  className="size-[20px] shrink-0 text-[#71829B]"
                  strokeWidth={2.8}
                />
              </Link>
            );
          },
        )}
      </nav>

      <div className="my-4 border-t border-[#DDE5EA]" />

      <Link
        href="/help-centre"
        onClick={onClose}
        className="flex min-h-[46px] items-center justify-between rounded-[10px] text-[15px] font-extrabold text-[var(--text-primary)] outline-none transition active:bg-[#F4F7F5] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)] min-[390px]:text-[16px]"
      >
        <span>Help Centre</span>

        <ChevronRight
          aria-hidden="true"
          className="size-[20px] text-[#71829B]"
          strokeWidth={2.8}
        />
      </Link>

      <button
        type="button"
        onClick={onSignOut}
        className="min-h-[44px] w-full rounded-[10px] text-left text-[16px] font-extrabold text-[#FA4A55] outline-none transition active:bg-[#FFF1F2] focus-visible:ring-2 focus-visible:ring-[#FA4A55]"
      >
        Sign Out
      </button>

      <div
        aria-hidden="true"
        className="mx-auto mt-5 h-[5px] w-[145px] max-w-[42vw] rounded-full bg-black"
      />
    </div>
  );
}

function SignedOutAccountContent({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[max(20px,env(safe-area-inset-bottom))]">
      <section className="pt-7 text-center">
        <div className="mx-auto grid size-[84px] place-items-center rounded-full bg-[#F0F3F1]">
          <UserRound
            aria-hidden="true"
            className="size-[36px] text-[#71829B]"
            strokeWidth={2.3}
          />
        </div>

        <h3 className="mt-4 text-[20px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
          Welcome to FreshDash
        </h3>

        <p className="mx-auto mt-2 max-w-[430px] text-[14px] font-medium leading-[20px] text-[#71829B]">
          Sign in or create an account
          to access your orders,
          favourites, and delivery
          preferences.
        </p>
      </section>

      <div className="mt-8 space-y-3">
        <Link
          href="/account/login"
          onClick={onClose}
          className="flex min-h-[56px] w-full items-center justify-center rounded-[15px] bg-[var(--primary-green)] px-6 text-[16px] font-extrabold text-white transition active:scale-[0.99]"
        >
          Sign In
        </Link>

        <Link
          href="/account/register"
          onClick={onClose}
          className="flex min-h-[56px] w-full items-center justify-center rounded-[15px] border-2 border-[var(--primary-green)] bg-white px-6 text-[16px] font-extrabold text-[var(--primary-green)] transition active:scale-[0.99]"
        >
          Create Account
        </Link>
      </div>

      <div className="my-6 border-t border-[#DDE5EA]" />

      <nav aria-label="Account help links">
        {signedOutNavigationItems.map(
          (item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="flex min-h-[48px] items-center justify-between rounded-[10px] text-[16px] font-extrabold text-[var(--text-primary)] transition active:bg-[#F5F7F6]"
            >
              <span>{item.label}</span>

              <ChevronRight
                aria-hidden="true"
                className="size-[21px] shrink-0 text-[#71829B]"
                strokeWidth={2.8}
              />
            </Link>
          ),
        )}
      </nav>

      <div
        aria-hidden="true"
        className="mx-auto mt-6 h-[5px] w-[145px] max-w-[42vw] rounded-full bg-black"
      />
    </div>
  );
}
