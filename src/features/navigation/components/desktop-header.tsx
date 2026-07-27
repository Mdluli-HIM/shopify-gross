"use client";

import Image from "next/image";
import {
  ChevronDown,
  Clock3,
  Grid2X2,
  Heart,
  MapPin,
  Search,
  ShoppingCart,
  Store,
  UserRound,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

import { BrandLogo } from "./brand-logo";

export function DesktopHeader() {
  const items = useCartStore((state) => state.items);
  const cartItems = Object.values(items);
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <header className="hidden lg:block">
      <div className="bg-[var(--bg-header)] text-white">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-4 px-8">
          <BrandLogo inverse />

          <button
            type="button"
            className="flex min-w-[180px] items-center gap-2 rounded-full bg-white px-3 py-2 text-left text-[var(--text-primary)]"
          >
            <MapPin className="size-4 text-[var(--primary-green)]" />

            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-semibold text-slate-500">
                Delivering to
              </span>
              <span className="block truncate text-[11px] font-bold">
                {siteConfig.deliveryLocation}
              </span>
            </span>

            <ChevronDown className="size-3.5" />
          </button>

          <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-white px-4 text-[var(--text-primary)]">
            <Search className="size-4 shrink-0 text-slate-400" />

            <input
              type="search"
              placeholder="Search groceries, organic vegetables, household items..."
              className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-slate-400"
            />
          </label>

          <div className="flex shrink-0 items-center gap-2">
            <Image
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=85"
              alt="Customer profile"
              width={34}
              height={34}
              className="size-[34px] rounded-full object-cover"
            />

            <span className="hidden xl:block">
              <span className="block text-[9px] text-white/70">Hello</span>
              <span className="block text-[11px] font-bold">Mallo</span>
            </span>

            <button
              type="button"
              className="flex h-9 items-center gap-1.5 rounded-full border border-white/30 px-3 text-[11px] font-bold"
            >
              <UserRound className="size-3.5" />
              Sign in
            </button>

            <button
              type="button"
              aria-label="Favourites"
              className="grid size-9 place-items-center rounded-full border border-white/30"
            >
              <Heart className="size-4" />
            </button>

            <button
              type="button"
              className="flex h-10 items-center gap-2 rounded-full bg-[var(--primary-green-deep)] px-4"
            >
              <ShoppingCart className="size-4" />

              <span>
                <span className="block text-[9px] text-white/75">
                  {totalQuantity} items
                </span>
                <span className="block text-[11px] font-bold">
                  {formatMoney(subtotal)}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#FFA313] py-2 text-center text-[10px] font-semibold text-[#3F2B00]">
        Enter your delivery address for relevant offers and availability
      </div>

      <nav className="border-b border-[#E2E8F0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
        <div className="mx-auto grid min-h-[76px] max-w-[1440px] grid-cols-[1.15fr_1.05fr_0.82fr_0.82fr_0.9fr_1.15fr_0.9fr] items-center gap-2 px-6 xl:px-8">
          <button
            type="button"
            className="flex h-[52px] items-center justify-center gap-3 whitespace-nowrap border-r border-[#E2E8F0] px-3 text-[12px] font-bold text-[var(--text-primary)] transition hover:bg-[#F8FAFC] xl:text-[14px]"
          >
            <Grid2X2
              aria-hidden="true"
              className="size-[20px] shrink-0 xl:size-[22px]"
              strokeWidth={2.2}
            />

            <span>Shop by Department</span>

            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0"
              strokeWidth={2.3}
            />
          </button>

          <button
            type="button"
            className="flex h-[52px] items-center justify-center gap-3 whitespace-nowrap border-r border-[#E2E8F0] px-3 text-[12px] font-bold text-[var(--text-primary)] transition hover:bg-[#F8FAFC] xl:text-[14px]"
          >
            <ShoppingCart
              aria-hidden="true"
              className="size-[20px] shrink-0 xl:size-[22px]"
              strokeWidth={2.2}
            />

            <span>Shop by Delivery</span>
          </button>

          <button
            type="button"
            className="mx-auto flex h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#2DA9B7] bg-white px-4 text-[12px] font-extrabold text-[#258F9B] transition hover:bg-[#EFFBFC] xl:h-[48px] xl:px-5 xl:text-[14px]"
          >
            <Clock3
              aria-hidden="true"
              className="size-[18px] shrink-0 xl:size-[20px]"
              strokeWidth={2.3}
            />

            <span>7–8 AM</span>
          </button>

          <button
            type="button"
            className="mx-auto flex h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#55BE54] bg-[#F0FFF2] px-4 text-[12px] font-extrabold text-[#31963B] transition hover:bg-[#E5FAE8] xl:h-[48px] xl:px-5 xl:text-[14px]"
          >
            <Clock3
              aria-hidden="true"
              className="size-[18px] shrink-0 xl:size-[20px]"
              strokeWidth={2.3}
            />

            <span>10–11 AM</span>
          </button>

          <button
            type="button"
            className="flex h-[52px] items-center justify-center gap-3 whitespace-nowrap px-3 text-[12px] font-bold text-[var(--text-primary)] transition hover:bg-[#F8FAFC] xl:text-[14px]"
          >
            <UserRound
              aria-hidden="true"
              className="size-[20px] shrink-0 xl:size-[22px]"
              strokeWidth={2.2}
            />

            <span>My Shop</span>
          </button>

          <button
            type="button"
            className="flex h-[52px] items-center justify-center gap-3 whitespace-nowrap px-2 text-[12px] font-bold text-[var(--text-primary)] transition hover:bg-[#F8FAFC] xl:text-[14px]"
          >
            <Store
              aria-hidden="true"
              className="size-[20px] shrink-0 xl:size-[22px]"
              strokeWidth={2.2}
            />

            <span>
              Browse Stores
              <span className="hidden 2xl:inline"> &amp; Leaflets</span>
            </span>
          </button>

          <button
            type="button"
            className="flex h-[52px] items-center justify-center gap-3 whitespace-nowrap px-3 text-[12px] font-bold text-[var(--text-primary)] transition hover:bg-[#F8FAFC] xl:text-[14px]"
          >
            <Grid2X2
              aria-hidden="true"
              className="size-[20px] shrink-0 xl:size-[22px]"
              strokeWidth={2.2}
            />

            <span>Other Services</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
