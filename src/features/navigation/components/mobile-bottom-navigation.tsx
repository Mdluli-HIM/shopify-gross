"use client";

import {
  Compass,
  Home,
  ShoppingBasket,
  Store,
  UserRound,
} from "lucide-react";

import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

type MobileNavigationItem =
  | "home"
  | "discover"
  | "shop"
  | "profile"
  | "cart";

type MobileBottomNavigationProps = {
  activeItem?: MobileNavigationItem;
};

const navigationItems = [
  {
    id: "home" as const,
    label: "Home",
    icon: Home,
  },
  {
    id: "discover" as const,
    label: "Discover",
    icon: Compass,
  },
  {
    id: "shop" as const,
    label: "My Shop",
    icon: Store,
  },
  {
    id: "profile" as const,
    label: "My Profile",
    icon: UserRound,
  },
];

export function MobileBottomNavigation({
  activeItem = "home",
}: MobileBottomNavigationProps) {
  const items = useCartStore((state) => state.items);
  const cartItems = Object.values(items);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0,
  );

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-6px_20px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-5">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const active = activeItem === item.id;

          return (
            <button
              type="button"
              key={item.id}
              className="flex min-h-[50px] flex-col items-center justify-center gap-1"
            >
              <Icon
                className={cn(
                  "size-5",
                  active
                    ? "text-[var(--primary-green)]"
                    : "text-slate-500",
                )}
                strokeWidth={active ? 2.5 : 2}
              />

              <span
                className={cn(
                  "text-[8px] font-semibold",
                  active
                    ? "font-bold text-[var(--primary-green)]"
                    : "text-slate-500",
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          className="relative flex min-h-[50px] flex-col items-center justify-center gap-1"
        >
          <span
            className={cn(
              "relative grid size-10 place-items-center rounded-full",
              activeItem === "cart"
                ? "bg-[var(--primary-green-dark)]"
                : "bg-[var(--primary-green)]",
              "text-white",
            )}
          >
            <ShoppingBasket className="size-5" />

            {totalQuantity > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-4 place-items-center rounded-full bg-[var(--accent-red)] px-1 text-[8px] font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </span>

          <span className="text-[8px] font-bold text-[var(--primary-green)]">
            {formatMoney(subtotal)}
          </span>
        </button>
      </div>
    </nav>
  );
}
