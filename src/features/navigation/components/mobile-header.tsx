"use client";

import Image from "next/image";
import {
  ChevronDown,
  MapPin,
  Mic,
  ScanLine,
  Search,
  ShoppingBag,
} from "lucide-react";

import { siteConfig } from "@/config/site";

export function MobileHeader() {
  return (
    <header className="bg-[var(--bg-header)] text-white lg:hidden">
      <div className="w-full px-[18px] pb-7 pt-[max(16px,env(safe-area-inset-top))] sm:px-7">
        {/* Top row: brand and account */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Go to FreshDash homepage"
            className="flex min-w-0 items-center gap-3"
          >
            <span className="grid size-[43px] shrink-0 place-items-center rounded-[14px] bg-[#31965B] text-white">
              <ShoppingBag
                aria-hidden="true"
                className="size-[25px]"
                strokeWidth={2.4}
              />
            </span>

            <span className="truncate text-[29px] font-extrabold leading-none tracking-[-0.045em] text-white">
              FreshDash
            </span>
          </button>

          <button
            type="button"
            aria-label="Open customer profile"
            className="relative size-[38px] shrink-0 overflow-hidden rounded-full border-2 border-white/35 bg-white/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=90"
              alt="Customer profile"
              fill
              sizes="38px"
              className="object-cover"
            />
          </button>
        </div>

        {/* Second row: delivery address and time slots */}
        <div className="mt-[18px] flex w-full items-center gap-3 max-[359px]:flex-col max-[359px]:items-stretch">
          <button
            type="button"
            className="flex h-[53px] min-w-0 flex-1 items-center gap-2.5 rounded-[23px] bg-[var(--bg-surface)] px-4 text-left text-[var(--text-primary)]"
          >
            <MapPin
              aria-hidden="true"
              className="size-[21px] shrink-0 text-[var(--primary-green)]"
              strokeWidth={2.6}
            />

            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-semibold leading-3 text-[var(--text-secondary)]">
                Delivering to
              </span>

              <span className="mt-0.5 block truncate text-[13px] font-extrabold leading-4 text-[#173E2C]">
                {siteConfig.deliveryLocation}
              </span>
            </span>

            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-[var(--text-secondary)]"
              strokeWidth={2.8}
            />
          </button>

          <div className="flex shrink-0 items-center justify-end gap-2 max-[359px]:justify-start">
            <button
              type="button"
              className="h-[34px] rounded-full border-2 border-[var(--primary-green)] bg-[var(--bg-green-light)] px-3.5 text-[12px] font-bold text-[var(--primary-green)]"
            >
              7–8 AM
            </button>

            <button
              type="button"
              className="h-[34px] rounded-full bg-[var(--primary-green-deep)] px-4 text-[12px] font-bold text-white"
            >
              10–11 AM
            </button>
          </div>
        </div>

        {/* Third row: search */}
        <label className="mt-[27px] flex h-[48px] w-full items-center rounded-full bg-[#F1F5F9] px-[17px] text-[var(--text-primary)]">
          <Search
            aria-hidden="true"
            className="size-[21px] shrink-0 text-[#91A4BF]"
            strokeWidth={2.4}
          />

          <input
            type="search"
            aria-label="Search products and brands"
            placeholder="Search products and brands"
            className="ml-3 min-w-0 flex-1 bg-transparent text-[15px] font-medium text-[var(--text-primary)] outline-none placeholder:text-[#91A4BF]"
          />

          <div className="ml-2 flex shrink-0 items-center gap-3 text-[#91A4BF]">
            <button
              type="button"
              aria-label="Scan a product"
              className="grid size-7 place-items-center"
            >
              <ScanLine aria-hidden="true" className="size-[20px]" />
            </button>

            <button
              type="button"
              aria-label="Search with voice"
              className="grid size-7 place-items-center"
            >
              <Mic
                aria-hidden="true"
                className="size-[20px]"
                strokeWidth={2.4}
              />
            </button>
          </div>
        </label>
      </div>
    </header>
  );
}
