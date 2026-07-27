"use client";

import Image from "next/image";
import {
  Clock3,
  MapPin,
  Mic,
  ScanLine,
  Search,
  ShoppingBag,
} from "lucide-react";

import { siteConfig } from "@/config/site";

export function MobileEmptyCollectionHeader() {
  return (
    <header className="rounded-t-[26px] bg-[var(--bg-header)] px-[18px] pb-7 pt-[max(18px,env(safe-area-inset-top))] text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-[45px] place-items-center rounded-[12px] bg-[#31965B]">
            <ShoppingBag
              aria-hidden="true"
              className="size-[25px]"
              strokeWidth={2.4}
            />
          </span>

          <span className="text-[27px] font-extrabold leading-none tracking-[-0.04em]">
            FreshDash
          </span>
        </div>

        <div className="relative size-[39px] overflow-hidden rounded-full border-2 border-[#E0A92A] bg-white">
          <Image
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=90"
            alt="Customer profile"
            fill
            unoptimized
            sizes="39px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-white/75">
          <span>Delivering to</span>

          <button
            type="button"
            className="flex items-center gap-1.5 rounded-full bg-[var(--primary-green)] px-3 py-1.5 text-[11px] font-bold text-white"
          >
            <MapPin
              aria-hidden="true"
              className="size-3"
            />

            {siteConfig.deliveryLocation}
          </button>
        </div>

        <button
          type="button"
          className="mt-3 flex h-[35px] items-center gap-2 rounded-[10px] bg-[#286445] px-3 text-[11px] font-semibold text-white"
        >
          <Clock3
            aria-hidden="true"
            className="size-4"
          />

          Today, 14:00–15:00 (R35.00)
        </button>
      </div>

      <label className="mt-7 flex h-[51px] items-center rounded-full bg-[#F2F5F8] px-4 text-[var(--text-primary)]">
        <Search
          aria-hidden="true"
          className="size-[21px] shrink-0 text-[#91A4BF]"
          strokeWidth={2.4}
        />

        <input
          id="mobile-empty-collection-search"
          type="search"
          aria-label="Search products and brands"
          placeholder="Search products and brands"
          className="ml-3 min-w-0 flex-1 bg-transparent text-[14px] font-medium outline-none placeholder:text-[#91A4BF]"
        />

        <button
          type="button"
          aria-label="Scan a product"
          className="ml-2 grid size-7 shrink-0 place-items-center text-[#91A4BF]"
        >
          <ScanLine className="size-[19px]" />
        </button>

        <button
          type="button"
          aria-label="Search using voice"
          className="grid size-7 shrink-0 place-items-center text-[#91A4BF]"
        >
          <Mic className="size-[19px]" />
        </button>
      </label>
    </header>
  );
}
