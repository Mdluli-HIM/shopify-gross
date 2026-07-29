"use client";

import {
  Check,
  ChevronRight,
  Store,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/cn";

type DesktopStoresLeafletsDropdownProps = {
  onNavigate: () => void;
};

type StoreOption = {
  id: string;
  name: string;
  distance: string;
  status: string;
};

const storeOptions: StoreOption[] = [
  {
    id: "thulamahashe",
    name: "FreshDash Thulamahashe",
    distance: "2.1 km away",
    status: "Open until 20:00",
  },
  {
    id: "acornhoek",
    name: "FreshDash Acornhoek",
    distance: "28 km away",
    status: "Open until 19:00",
  },
  {
    id: "bushbuckridge",
    name: "FreshDash Bushbuckridge",
    distance: "34 km away",
    status: "Open until 20:00",
  },
];

const leaflets = [
  {
    id: "weekly-grocery-offers",
    title: "Weekly Grocery Offers",
    validUntil: "Valid until 25 Oct 2026",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=240&q=85",
    href: "/search?q=offers",
  },
  {
    id: "fresh-produce-deals",
    title: "Fresh Produce Deals",
    validUntil: "Valid until 22 Oct 2026",
    image:
      "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=240&q=85",
    href: "/collections/fresh-fruit-vegetables",
  },
  {
    id: "household-savings",
    title: "Household Savings",
    validUntil: "Valid until 30 Oct 2026",
    image:
      "https://images.unsplash.com/photo-1584473457493-17c4c24290c8?auto=format&fit=crop&w=240&q=85",
    href: "/search?q=cleaning",
  },
];

export function DesktopStoresLeafletsDropdown({
  onNavigate,
}: DesktopStoresLeafletsDropdownProps) {
  const [selectedStoreId, setSelectedStoreId] =
    useState("thulamahashe");

  const [storeSelectorOpen, setStoreSelectorOpen] =
    useState(false);

  const selectedStore =
    storeOptions.find(
      (store) => store.id === selectedStoreId,
    ) ?? storeOptions[0];

  function selectStore(storeId: string) {
    setSelectedStoreId(storeId);
    setStoreSelectorOpen(false);

    window.localStorage.setItem(
      "freshdash-selected-store",
      storeId,
    );
  }

  return (
    <section
      role="menu"
      aria-label="Stores and Leaflets"
      className="absolute right-0 top-[calc(100%+8px)] z-[150] w-[520px] overflow-hidden rounded-[18px] border border-[#D8E2E9] bg-white shadow-[0_20px_55px_rgba(15,23,42,0.18)]"
    >
      <header className="px-5 pb-4 pt-5">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.05em] text-[#718198]">
          Stores &amp; Leaflets
        </p>

        <h2 className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
          Browse nearby FreshDash stores and offers
        </h2>
      </header>

      <div className="px-5">
        <div className="rounded-[13px] border border-[#D9E3EA] bg-[#F2F6F8] p-4">
          {!storeSelectorOpen ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                      {selectedStore.name}
                    </h3>

                    <span className="rounded-full bg-[#CDEAD8] px-2 py-1 text-[8px] font-extrabold text-[var(--primary-green)]">
                      {selectedStore.distance}
                    </span>
                  </div>
                </div>

                <p className="flex shrink-0 items-center gap-1.5 pt-0.5 text-[9px] font-bold text-[var(--primary-green)]">
                  <span className="size-2 rounded-full bg-[var(--primary-green)]" />
                  {selectedStore.status}
                </p>
              </div>

              <div className="mt-4 flex gap-3">
                <Link
                  href="/search"
                  onClick={onNavigate}
                  className="flex h-[34px] items-center justify-center rounded-[7px] border-[1.5px] border-[var(--primary-green)] bg-white px-4 text-[9px] font-extrabold text-[var(--primary-green)] transition hover:bg-[#EAF6EE]"
                >
                  View Store
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    setStoreSelectorOpen(true)
                  }
                  className="h-[34px] rounded-[7px] border border-[#9DAFC0] bg-white px-4 text-[9px] font-extrabold text-[#596B81] transition hover:border-[var(--primary-green)] hover:text-[var(--primary-green)]"
                >
                  Change Store
                </button>
              </div>
            </>
          ) : (
            <StoreSelector
              selectedStoreId={selectedStoreId}
              onSelectStore={selectStore}
              onClose={() =>
                setStoreSelectorOpen(false)
              }
            />
          )}
        </div>
      </div>

      <div className="mx-5 mt-5 border-t border-[#E2E8EE]" />

      <div className="px-5 pb-5 pt-4">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.05em] text-[#718198]">
          Current Leaflets
        </p>

        <div className="mt-3 space-y-2.5">
          {leaflets.map((leaflet) => (
            <LeafletRow
              key={leaflet.id}
              leaflet={leaflet}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StoreSelector({
  selectedStoreId,
  onSelectStore,
  onClose,
}: {
  selectedStoreId: string;
  onSelectStore: (storeId: string) => void;
  onClose: () => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[9px] font-extrabold uppercase tracking-[0.05em] text-[#718198]">
            Choose a Store
          </p>

          <p className="mt-1 text-[12px] font-extrabold text-[var(--text-primary)]">
            Nearby FreshDash stores
          </p>
        </div>

        <button
          type="button"
          aria-label="Close store selector"
          onClick={onClose}
          className="grid size-8 place-items-center rounded-full bg-white text-[#63748A]"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="mt-3 space-y-2">
        {storeOptions.map((storeOption) => {
          const selected =
            selectedStoreId === storeOption.id;

          return (
            <button
              key={storeOption.id}
              type="button"
              onClick={() =>
                onSelectStore(storeOption.id)
              }
              className={cn(
                "flex w-full items-center gap-3 rounded-[10px] border p-3 text-left transition",
                selected
                  ? "border-[var(--primary-green)] bg-[#EAF6EE]"
                  : "border-[#D9E3EA] bg-white hover:border-[#A9CDB6]",
              )}
            >
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full",
                  selected
                    ? "bg-[var(--primary-green)] text-white"
                    : "bg-[#EEF3F6] text-[#718198]",
                )}
              >
                <Store className="size-[17px]" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-extrabold text-[var(--text-primary)]">
                  {storeOption.name}
                </span>

                <span className="mt-0.5 block text-[8px] text-[#74859A]">
                  {storeOption.distance} ·{" "}
                  {storeOption.status}
                </span>
              </span>

              {selected && (
                <Check className="size-4 text-[var(--primary-green)]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LeafletRow({
  leaflet,
  onNavigate,
}: {
  leaflet: {
    title: string;
    validUntil: string;
    image: string;
    href: string;
  };
  onNavigate: () => void;
}) {
  return (
    <Link
      role="menuitem"
      href={leaflet.href}
      onClick={onNavigate}
      className="group flex min-h-[68px] items-center gap-3 rounded-[11px] border border-[#D9E3EA] bg-white p-2.5 transition hover:border-[#A9CDB6] hover:bg-[#F8FBF9]"
    >
      <div className="relative size-[48px] shrink-0 overflow-hidden rounded-[7px] bg-[#EEF3F6]">
        <Image
          src={leaflet.image}
          alt=""
          fill
          unoptimized
          sizes="48px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-[10px] font-extrabold text-[var(--text-primary)]">
          {leaflet.title}
        </h3>

        <p className="mt-1 text-[8px] text-[#74859A]">
          {leaflet.validUntil}
        </p>
      </div>

      <span className="flex shrink-0 items-center gap-1 text-[9px] font-extrabold text-[var(--primary-green)]">
        View leaflet

        <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
