"use client";

import {
  Grid3X3,
  Heart,
  House,
  Tag,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

export type MobileBottomNavigationItem =
  | "home"
  | "categories"
  | "deals"
  | "favourites"
  | "account";

type LegacyNavigationItem =
  | "discover"
  | "shop"
  | "profile"
  | "cart";

type MobileBottomNavigationProps = {
  activeItem?:
    | MobileBottomNavigationItem
    | LegacyNavigationItem;
};

type NavigationItem = {
  id: MobileBottomNavigationItem;
  label: string;
  href: string;
  icon: LucideIcon;
};

const navigationItems: NavigationItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    icon: House,
  },
  {
    id: "categories",
    label: "Categories",
    href: "/collections/fresh-fruit-vegetables",
    icon: Grid3X3,
  },
  {
    id: "deals",
    label: "Deals",
    href: "/search?q=offers",
    icon: Tag,
  },
  {
    id: "favourites",
    label: "Favourites",
    href: "/account/favourites",
    icon: Heart,
  },
  {
    id: "account",
    label: "Account",
    href: "/account/login",
    icon: UserRound,
  },
];

export function MobileBottomNavigation({
  activeItem,
}: MobileBottomNavigationProps) {
  const pathname = usePathname();

  const resolvedActiveItem =
    normalizeActiveItem(activeItem) ??
    resolveActiveItemFromPath(pathname);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-[#DDE5EA] bg-white/98 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto grid h-[76px] w-full max-w-[640px] grid-cols-5 px-1">
        {navigationItems.map((item) => (
          <MobileNavigationLink
            key={item.id}
            item={item}
            active={
              resolvedActiveItem ===
              item.id
            }
          />
        ))}
      </div>
    </nav>
  );
}

function MobileNavigationLink({
  item,
  active,
}: {
  item: NavigationItem;
  active: boolean;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-current={
        active ? "page" : undefined
      }
      className={cn(
        "relative flex min-w-0 flex-col items-center justify-center gap-1 px-1",
        "text-[#718198] outline-none transition",
        "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary-green)]",
        active &&
          "text-[var(--primary-green)]",
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "size-[25px]",
          active && "stroke-[2.6]",
        )}
        strokeWidth={2.2}
      />

      <span
        className={cn(
          "truncate text-[10px] font-bold leading-3 min-[390px]:text-[11px]",
          active && "font-extrabold",
        )}
      >
        {item.label}
      </span>
    </Link>
  );
}

function normalizeActiveItem(
  item:
    | MobileBottomNavigationItem
    | LegacyNavigationItem
    | undefined,
): MobileBottomNavigationItem | undefined {
  if (!item) {
    return undefined;
  }

  if (item === "discover") {
    return "categories";
  }

  if (item === "shop") {
    return "deals";
  }

  if (item === "profile") {
    return "account";
  }

  if (item === "cart") {
    return "home";
  }

  return item;
}

function resolveActiveItemFromPath(
  pathname: string,
): MobileBottomNavigationItem {
  if (
    pathname.startsWith("/collections")
  ) {
    return "categories";
  }

  if (
    pathname.startsWith(
      "/account/favourites",
    )
  ) {
    return "favourites";
  }

  if (
    pathname.startsWith("/account")
  ) {
    return "account";
  }

  if (
    pathname.startsWith("/search")
  ) {
    return "deals";
  }

  return "home";
}
