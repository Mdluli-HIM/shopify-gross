"use client";

import {
  Heart,
  MapPin,
  ShoppingCart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { SearchBox } from "@/features/search/components/search-box";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

import { BrandLogo } from "./brand-logo";
import { DesktopSecondaryNavigation } from "./desktop-secondary-navigation";

export function DesktopHeader() {
  const items = useCartStore(
    (state) => state.items,
  );

  const cartItems = Object.values(items);

  const totalQuantity = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0,
  );

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0,
  );

  return (
    <header className="relative z-[80] hidden border-b border-[#E3E9ED] bg-white lg:block">
      <div className="mx-auto flex h-[86px] max-w-[1440px] items-center gap-5 px-7 2xl:px-9">
        <Link
          href="/"
          aria-label="Go to FreshDash homepage"
          className="shrink-0"
        >
          <BrandLogo variant="desktop" />
        </Link>

        <div className="min-w-[300px] flex-1 xl:max-w-[620px] 2xl:max-w-[700px]">
          <SearchBox
            variant="desktop-header"
            className="h-[50px] border border-[#DCE4E9] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.035)]"
          />
        </div>

        <button
          type="button"
          aria-label="Change delivery location"
          className="ml-auto hidden min-w-[180px] items-center gap-2.5 rounded-[12px] px-3 py-2 text-left transition hover:bg-[#F4F8F5] xl:flex"
        >
          <MapPin
            aria-hidden="true"
            className="size-[17px] shrink-0 text-[var(--primary-green)]"
            strokeWidth={2.4}
          />

          <span className="min-w-0">
            <span className="block text-[9px] font-semibold leading-3 text-[#718198]">
              Delivering to
            </span>

            <span className="mt-0.5 block max-w-[150px] truncate text-[12px] font-extrabold leading-4 text-[var(--text-primary)]">
              {siteConfig.deliveryLocation}
            </span>
          </span>
        </button>

        <button
          type="button"
          aria-label="Open customer account"
          className="hidden items-center gap-2 rounded-[12px] px-2 py-1.5 text-left transition hover:bg-[#F4F8F5] xl:flex"
        >
          <Image
            src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=85"
            alt="Customer profile"
            width={38}
            height={38}
            unoptimized
            className="size-[38px] shrink-0 rounded-full object-cover"
          />

          <span>
            <span className="block text-[9px] font-medium leading-3 text-[#718198]">
              Hello, Guest
            </span>

            <span className="mt-0.5 block text-[11px] font-extrabold leading-4 text-[var(--text-primary)]">
              Sign in
            </span>
          </span>
        </button>

        <Link
          href="/account/favourites"
          aria-label="Open favourites"
          className="grid size-[42px] shrink-0 place-items-center rounded-full text-[var(--text-primary)] transition hover:bg-[#F1F7F3] hover:text-[var(--primary-green)]"
        >
          <Heart
            aria-hidden="true"
            className="size-[19px]"
            strokeWidth={2.3}
          />
        </Link>

        <Link
          href="/cart"
          aria-label={`Open cart with ${totalQuantity} items`}
          className="flex h-[48px] min-w-[116px] shrink-0 items-center justify-center gap-3 rounded-full bg-[#EAF8EF] px-4 text-[var(--primary-green)] transition hover:bg-[#DDF3E5]"
        >
          <span className="grid size-8 place-items-center rounded-full bg-[var(--primary-green)] text-[12px] font-extrabold text-white">
            {totalQuantity}
          </span>

          <span className="flex items-center gap-1.5">
            <ShoppingCart
              aria-hidden="true"
              className="size-[17px]"
              strokeWidth={2.4}
            />

            <span className="text-[12px] font-extrabold">
              {formatMoney(subtotal)}
            </span>
          </span>
        </Link>
      </div>

      <DesktopSecondaryNavigation />
    </header>
  );
}
