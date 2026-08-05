"use client";

import {
  Grid3X3,
  Heart,
  Home,
  Tags,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useState,
} from "react";

import { cn } from "@/lib/cn";

import {
  MobileAccountSheet,
  type MobileAccountUser,
} from "./mobile-account-sheet";
import { MobileFavouritesSheet } from "./mobile-favourites-sheet";

type MobileBottomNavigationProps = {
  activeItem?: string;
};

type NavigationItemId =
  | "home"
  | "categories"
  | "deals"
  | "favourites"
  | "account";

type NavigationItem = {
  id: NavigationItemId;
  label: string;
  href?: string;
  icon: LucideIcon;
};

const demoAccountUser: MobileAccountUser = {
  name: "David",
  email: "david.m@email.co.za",
  initials: "DM",
};

const navigationItems: NavigationItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    id: "categories",
    label: "Categories",
    href:
      "/collections/fresh-fruit-vegetables",
    icon: Grid3X3,
  },
  {
    id: "deals",
    label: "Deals",
    href: "/search?q=offers",
    icon: Tags,
  },
  {
    id: "favourites",
    label: "Favourites",
    icon: Heart,
  },
  {
    id: "account",
    label: "Account",
    icon: UserRound,
  },
];

const legacyActiveItems: Record<
  string,
  NavigationItemId
> = {
  discover: "home",
  shop: "categories",
  cart: "deals",
  profile: "account",
};

function getPathActiveItem(
  pathname: string,
): NavigationItemId {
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
    pathname.startsWith("/collections")
  ) {
    return "categories";
  }

  if (
    pathname.startsWith("/search")
  ) {
    return "deals";
  }

  return "home";
}

export function MobileBottomNavigation({
  activeItem,
}: MobileBottomNavigationProps) {
  const pathname = usePathname();

  const [
    favouritesOpen,
    setFavouritesOpen,
  ] = useState(false);

  const [
    accountOpen,
    setAccountOpen,
  ] = useState(false);

  const [
    accountUser,
    setAccountUser,
  ] = useState<
    MobileAccountUser | null
  >(demoAccountUser);

  const closeFavourites =
    useCallback(() => {
      setFavouritesOpen(false);
    }, []);

  const closeAccount =
    useCallback(() => {
      setAccountOpen(false);
    }, []);

  const pathActiveItem =
    activeItem
      ? (
          legacyActiveItems[
            activeItem
          ] ??
          (activeItem as NavigationItemId)
        )
      : getPathActiveItem(pathname);

  const activeNavigationItem =
    favouritesOpen
      ? "favourites"
      : accountOpen
        ? "account"
        : pathActiveItem;

  function openFavourites() {
    setAccountOpen(false);
    setFavouritesOpen(true);
  }

  function openAccount() {
    setFavouritesOpen(false);
    setAccountOpen(true);
  }

  return (
    <>
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-[80] border-t border-[#DDE5EA] bg-white/98 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden"
      >
        <div className="mx-auto grid h-[76px] max-w-[640px] grid-cols-5 px-2">
          {navigationItems.map(
            (item) => {
              const Icon = item.icon;

              const active =
                activeNavigationItem ===
                item.id;

              const itemClassName = cn(
                "relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-[12px] px-1 outline-none transition",
                "active:bg-[#F2F6F3] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]",
                active
                  ? "text-[var(--primary-green)]"
                  : "text-[#71829B]",
              );

              const itemContent = (
                <>
                  <Icon
                    aria-hidden="true"
                    className="size-[27px]"
                    strokeWidth={
                      active
                        ? 2.6
                        : 2.3
                    }
                  />

                  <span
                    className={cn(
                      "truncate text-[10px] font-extrabold leading-none min-[390px]:text-[11px]",
                      active &&
                        "text-[var(--primary-green)]",
                    )}
                  >
                    {item.label}
                  </span>

                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 h-[3px] w-8 rounded-full bg-[var(--primary-green)]"
                    />
                  )}
                </>
              );

              if (
                item.id ===
                "favourites"
              ) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label="Open favourites"
                    aria-haspopup="dialog"
                    aria-expanded={
                      favouritesOpen
                    }
                    onClick={
                      openFavourites
                    }
                    className={
                      itemClassName
                    }
                  >
                    {itemContent}
                  </button>
                );
              }

              if (
                item.id === "account"
              ) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label="Open account menu"
                    aria-haspopup="dialog"
                    aria-expanded={
                      accountOpen
                    }
                    onClick={
                      openAccount
                    }
                    className={
                      itemClassName
                    }
                  >
                    {itemContent}
                  </button>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href ?? "/"}
                  onClick={() => {
                    setFavouritesOpen(
                      false,
                    );
                    setAccountOpen(false);
                  }}
                  className={
                    itemClassName
                  }
                >
                  {itemContent}
                </Link>
              );
            },
          )}
        </div>
      </nav>

      <MobileFavouritesSheet
        open={favouritesOpen}
        onClose={closeFavourites}
      />

      <MobileAccountSheet
        open={accountOpen}
        user={accountUser}
        notificationCount={3}
        onClose={closeAccount}
        onSignOut={() => {
          setAccountUser(null);
        }}
      />
    </>
  );
}
