"use client";

import type { LucideIcon } from "lucide-react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Grid2X2,
  Heart,
  MapPin,
  Store,
  Truck,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

import { DesktopMyShopDropdown } from "./desktop-my-shop-dropdown";
import { DesktopStoresLeafletsDropdown } from "./desktop-stores-leaflets-dropdown";

type OpenMenu =
  | "departments"
  | "delivery"
  | "my-shop"
  | "stores"
  | null;

type DeliverySlot =
  | "7-8"
  | "8-9"
  | "9-10"
  | "10-11";

type DeliveryMethod =
  | "scheduled"
  | "express"
  | "collection";

type Department = {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
};

type DeliveryMethodOption = {
  id: DeliveryMethod;
  title: string;
  description: string;
  icon: LucideIcon;
};

const departments: Department[] = [
  {
    id: "fresh-produce",
    title: "Fresh Fruit & Vegetables",
    description: "Seasonal fruit and fresh vegetables",
    icon: "🍎",
    href: "/collections/fresh-fruit-vegetables",
  },
  {
    id: "dairy-eggs",
    title: "Dairy & Eggs",
    description: "Milk, cheese, yoghurt and eggs",
    icon: "🥛",
    href: "/search?q=milk",
  },
  {
    id: "bakery",
    title: "Bakery",
    description: "Bread, rolls and baked goods",
    icon: "🍞",
    href: "/search?q=bread",
  },
  {
    id: "meat-poultry",
    title: "Meat & Poultry",
    description: "Fresh cuts, chicken and family packs",
    icon: "🥩",
    href: "/search?q=meat",
  },
  {
    id: "pantry",
    title: "Pantry",
    description: "Cooking essentials and cupboard staples",
    icon: "🥫",
    href: "/search?q=pantry",
  },
  {
    id: "baby",
    title: "Baby",
    description: "Nappies, food and baby care",
    icon: "👶",
    href: "/search?q=baby",
  },
  {
    id: "household",
    title: "Household",
    description: "Cleaning and home essentials",
    icon: "🧹",
    href: "/search?q=cleaning",
  },
  {
    id: "health-beauty",
    title: "Health & Beauty",
    description: "Personal care and wellness",
    icon: "🧴",
    href: "/search?q=personal+care",
  },
];

const deliverySlots: Array<{
  id: DeliverySlot;
  label: string;
}> = [
  {
    id: "7-8",
    label: "7–8 AM",
  },
  {
    id: "8-9",
    label: "8–9 AM",
  },
  {
    id: "10-11",
    label: "10–11 AM",
  },
];

const deliveryMethods: DeliveryMethodOption[] = [
  {
    id: "scheduled",
    title: "Scheduled Delivery",
    description: "Choose a delivery date and time",
    icon: Truck,
  },
  {
    id: "express",
    title: "Express Delivery",
    description: "Receive qualifying items quickly",
    icon: Zap,
  },
  {
    id: "collection",
    title: "Click & Collect",
    description: "Collect from a nearby store",
    icon: Store,
  },
];

export function DesktopSecondaryNavigation() {
  const navigationRef = useRef<HTMLDivElement>(null);

  const [openMenu, setOpenMenu] =
    useState<OpenMenu>(null);

  const [selectedSlot, setSelectedSlot] =
    useState<DeliverySlot>("10-11");

  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("scheduled");

  const [deliveryAddress, setDeliveryAddress] =
    useState("Thulamahashe, 1365");

  const [addressEditorOpen, setAddressEditorOpen] =
    useState(false);

  const [draftAddress, setDraftAddress] =
    useState(deliveryAddress);

  useEffect(() => {
    const restoreTimer = window.setTimeout(() => {
      const savedSlot =
        window.localStorage.getItem(
          "freshdash-delivery-slot",
        ) as DeliverySlot | null;

      const savedMethod =
        window.localStorage.getItem(
          "freshdash-delivery-method",
        ) as DeliveryMethod | null;

      const savedAddress =
        window.localStorage.getItem(
          "freshdash-delivery-address",
        );

      if (
        savedSlot &&
        deliverySlots.some(
          (slot) => slot.id === savedSlot,
        )
      ) {
        setSelectedSlot(savedSlot);
      }

      if (
        savedMethod &&
        deliveryMethods.some(
          (method) => method.id === savedMethod,
        )
      ) {
        setDeliveryMethod(savedMethod);
      }

      if (savedAddress) {
        setDeliveryAddress(savedAddress);
        setDraftAddress(savedAddress);
      }
    }, 0);

    return () => {
      window.clearTimeout(restoreTimer);
    };
  }, []);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        navigationRef.current &&
        !navigationRef.current.contains(
          event.target as Node,
        )
      ) {
        closeMenus();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handlePointerDown,
    );

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown,
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, []);

  function closeMenus() {
    setOpenMenu(null);
    setAddressEditorOpen(false);
  }

  function toggleMenu(
    menu: Exclude<OpenMenu, null>,
  ) {
    setOpenMenu((current) =>
      current === menu ? null : menu,
    );

    setAddressEditorOpen(false);
  }

  function selectDeliverySlot(
    slot: DeliverySlot,
  ) {
    setSelectedSlot(slot);

    window.localStorage.setItem(
      "freshdash-delivery-slot",
      slot,
    );
  }

  function selectDeliveryMethod(
    method: DeliveryMethod,
  ) {
    setDeliveryMethod(method);

    window.localStorage.setItem(
      "freshdash-delivery-method",
      method,
    );
  }

  function saveDeliveryAddress() {
    const normalizedAddress =
      draftAddress.trim();

    if (!normalizedAddress) {
      return;
    }

    setDeliveryAddress(normalizedAddress);
    setAddressEditorOpen(false);

    window.localStorage.setItem(
      "freshdash-delivery-address",
      normalizedAddress,
    );
  }

  return (
    <div
      ref={navigationRef}
      className="relative z-[90] hidden border-b border-[#E4E9ED] bg-white lg:block"
    >
      <div className="relative mx-auto max-w-[1440px] px-7 2xl:px-9">
        <nav
          aria-label="FreshDash shopping navigation"
          className="flex h-[58px] items-stretch whitespace-nowrap"
        >
          <PrimaryNavigationButton
            icon={Grid2X2}
            label="Shop by Department"
            expanded={openMenu === "departments"}
            onClick={() =>
              toggleMenu("departments")
            }
            className="w-[220px]"
          />

          <PrimaryNavigationButton
            icon={Truck}
            label="Shop by Delivery"
            expanded={openMenu === "delivery"}
            onClick={() =>
              toggleMenu("delivery")
            }
            className="w-[210px]"
          />

          <div className="flex min-w-0 flex-1 items-center gap-2 border-r border-[#E6EBEF] px-5">
            <span className="mr-1 hidden shrink-0 text-[11px] font-bold text-[#75859A] xl:inline">
              Slots today
            </span>

            {deliverySlots.map((slot) => {
              const selected =
                selectedSlot === slot.id;

              return (
                <button
                  key={slot.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    selectDeliverySlot(slot.id)
                  }
                  className={cn(
                    "flex h-[30px] min-w-[74px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-3 text-[10px] font-bold outline-none transition xl:min-w-[82px] xl:text-[11px]",
                    "focus-visible:ring-2 focus-visible:ring-[var(--primary-green)] focus-visible:ring-offset-2",
                    selected
                      ? "border-[#56A96D] bg-[#EEF8F1] text-[var(--primary-green)] shadow-[0_2px_7px_rgba(27,122,61,0.08)]"
                      : "border-[#D4DDE5] bg-white text-[#718198] hover:border-[#8AB99A] hover:bg-[#F7FBF8] hover:text-[var(--primary-green)]",
                  )}
                >
                  {selected && (
                    <Check
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={2.8}
                    />
                  )}

                  {slot.label}
                </button>
              );
            })}
          </div>

          <SecondaryNavigationItem
            icon={Heart}
            label="My Shop"
            expanded={openMenu === "my-shop"}
            onClick={() =>
              toggleMenu("my-shop")
            }
            className="ml-auto w-[118px]"
          >
            <DesktopMyShopDropdown
              onNavigate={closeMenus}
            />
          </SecondaryNavigationItem>

          <SecondaryNavigationItem
            icon={MapPin}
            label="Stores & Leaflets"
            expanded={openMenu === "stores"}
            onClick={() =>
              toggleMenu("stores")
            }
            className="w-[184px]"
          >
            <DesktopStoresLeafletsDropdown
              onNavigate={closeMenus}
            />
          </SecondaryNavigationItem>
        </nav>

        {openMenu === "departments" && (
          <DepartmentDropdown
            onNavigate={closeMenus}
          />
        )}

        {openMenu === "delivery" && (
          <DeliveryDropdown
            selectedMethod={deliveryMethod}
            deliveryAddress={deliveryAddress}
            addressEditorOpen={addressEditorOpen}
            draftAddress={draftAddress}
            onSelectMethod={selectDeliveryMethod}
            onToggleAddressEditor={() => {
              setDraftAddress(deliveryAddress);
              setAddressEditorOpen(
                (current) => !current,
              );
            }}
            onDraftAddressChange={setDraftAddress}
            onSaveAddress={saveDeliveryAddress}
            onCancelAddress={() =>
              setAddressEditorOpen(false)
            }
          />
        )}
      </div>
    </div>
  );
}

function PrimaryNavigationButton({
  icon: Icon,
  label,
  expanded,
  onClick,
  className,
}: {
  icon: LucideIcon;
  label: string;
  expanded: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-haspopup="menu"
      onClick={onClick}
      className={cn(
        "flex shrink-0 items-center gap-2.5 border-b-2 border-r px-4 text-[12px] font-bold outline-none transition xl:px-5 xl:text-[13px]",
        "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary-green)]",
        expanded
          ? "border-b-[var(--primary-green)] border-r-[#E4E9ED] bg-[#F0F8F2] text-[var(--primary-green)]"
          : "border-b-transparent border-r-[#E4E9ED] bg-white text-[var(--text-primary)] hover:bg-[#F7FAF8] hover:text-[var(--primary-green)]",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className="size-[18px] shrink-0"
        strokeWidth={2.1}
      />

      <span className="truncate">
        {label}
      </span>

      <ChevronDown
        aria-hidden="true"
        className={cn(
          "ml-auto size-3.5 shrink-0 transition-transform",
          expanded && "rotate-180",
        )}
      />
    </button>
  );
}

function SecondaryNavigationItem({
  icon: Icon,
  label,
  expanded,
  onClick,
  className,
  children,
}: {
  icon: LucideIcon;
  label: string;
  expanded: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative h-full shrink-0",
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={expanded}
        aria-haspopup="menu"
        onClick={onClick}
        className={cn(
          "flex h-full w-full items-center justify-center gap-2 border-b-2 px-2 text-[11px] font-bold outline-none transition xl:px-3 xl:text-[12px]",
          "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary-green)]",
          expanded
            ? "border-[var(--primary-green)] bg-[#F0F8F2] text-[var(--primary-green)]"
            : "border-transparent bg-white text-[#63748A] hover:bg-[#F7FAF8] hover:text-[var(--primary-green)]",
        )}
      >
        <Icon
          aria-hidden="true"
          className="size-[18px] shrink-0"
          strokeWidth={2.1}
        />

        <span>{label}</span>
      </button>

      {expanded && children}
    </div>
  );
}

function DeliveryDropdown({
  selectedMethod,
  deliveryAddress,
  addressEditorOpen,
  draftAddress,
  onSelectMethod,
  onToggleAddressEditor,
  onDraftAddressChange,
  onSaveAddress,
  onCancelAddress,
}: {
  selectedMethod: DeliveryMethod;
  deliveryAddress: string;
  addressEditorOpen: boolean;
  draftAddress: string;
  onSelectMethod: (
    method: DeliveryMethod,
  ) => void;
  onToggleAddressEditor: () => void;
  onDraftAddressChange: (
    address: string,
  ) => void;
  onSaveAddress: () => void;
  onCancelAddress: () => void;
}) {
  return (
    <section
      role="menu"
      aria-label="Shop by Delivery"
      className="absolute left-[227px] top-[calc(100%+8px)] z-[120] w-[400px] overflow-hidden rounded-[18px] border border-[#D8E2E9] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.16)] xl:left-[227px]"
    >
      <header className="px-5 pb-3 pt-5">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.04em] text-[#718198]">
          How would you like to shop?
        </p>

        <h2 className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
          Choose your order method
        </h2>
      </header>

      <div className="space-y-2.5 px-5 pb-4">
        {deliveryMethods.map((method) => (
          <DeliveryMethodCard
            key={method.id}
            method={method}
            selected={
              selectedMethod === method.id
            }
            onSelect={() =>
              onSelectMethod(method.id)
            }
          />
        ))}
      </div>

      <div className="mx-5 border-t border-[#E2E8EE]" />

      <div className="px-5 py-4">
        {!addressEditorOpen ? (
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold text-[#7B8CA1]">
                Delivering to
              </p>

              <p className="mt-1 truncate text-[11px] font-extrabold text-[var(--text-primary)]">
                {deliveryAddress}
              </p>
            </div>

            <button
              type="button"
              onClick={onToggleAddressEditor}
              className="shrink-0 text-[9px] font-extrabold text-[var(--primary-green)] hover:underline"
            >
              Change address
            </button>
          </div>
        ) : (
          <div>
            <label
              htmlFor="desktop-delivery-address"
              className="text-[9px] font-semibold text-[#7B8CA1]"
            >
              Delivery area or postal code
            </label>

            <input
              id="desktop-delivery-address"
              type="text"
              value={draftAddress}
              autoFocus
              onChange={(event) =>
                onDraftAddressChange(
                  event.target.value,
                )
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  onSaveAddress();
                }
              }}
              className="mt-2 h-10 w-full rounded-[9px] border border-[#CBD7E0] px-3 text-[11px] font-semibold outline-none focus:border-[var(--primary-green)] focus:ring-2 focus:ring-[#DDF2E4]"
            />

            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={onCancelAddress}
                className="h-9 rounded-full border border-[#D4DEE6] px-4 text-[9px] font-bold text-[#63748A]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={onSaveAddress}
                className="h-9 rounded-full bg-[var(--primary-green)] px-4 text-[9px] font-extrabold text-white"
              >
                Save address
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function DeliveryMethodCard({
  method,
  selected,
  onSelect,
}: {
  method: DeliveryMethodOption;
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = method.icon;

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "flex min-h-[64px] w-full items-center gap-3 rounded-[12px] border px-3.5 text-left outline-none transition",
        selected
          ? "border-[var(--primary-green)] bg-[#EAF8EF]"
          : "border-[#D8E2E9] bg-white hover:border-[#A8CDB6] hover:bg-[#F7FBF8]",
      )}
    >
      <span
        className={cn(
          "grid size-[38px] shrink-0 place-items-center rounded-full",
          selected
            ? "bg-[var(--primary-green)] text-white"
            : "bg-[#F0F4F7] text-[#718198]",
        )}
      >
        <Icon
          className="size-[18px]"
          strokeWidth={2.1}
        />
      </span>

      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block text-[11px] font-extrabold",
            selected
              ? "text-[var(--primary-green)]"
              : "text-[var(--text-primary)]",
          )}
        >
          {method.title}
        </span>

        <span className="mt-0.5 block text-[9px] text-[#74859A]">
          {method.description}
        </span>
      </span>

      {selected ? (
        <CheckCircle2 className="size-[20px] shrink-0 fill-[var(--primary-green)] text-white" />
      ) : (
        <Circle className="size-[20px] shrink-0 text-[#C3D0DB]" />
      )}
    </button>
  );
}

function DepartmentDropdown({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  return (
    <section
      role="menu"
      aria-label="Shop by Department"
      className="absolute left-5 top-[calc(100%+8px)] z-[120] w-[620px] overflow-hidden rounded-[18px] border border-[#D8E2E9] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.16)]"
    >
      <header className="px-5 pb-3 pt-5">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.04em] text-[#718198]">
          Shop by Department
        </p>

        <h2 className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
          Browse grocery categories
        </h2>
      </header>

      <div className="max-h-[252px] overflow-y-auto px-5 pb-4">
        <div className="space-y-2">
          {departments.map((department) => (
            <Link
              key={department.id}
              role="menuitem"
              href={department.href}
              onClick={onNavigate}
              className="group flex min-h-[54px] items-center gap-3 rounded-[11px] bg-[#F4F7F9] px-3.5 transition hover:bg-[#EAF6EE]"
            >
              <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-[#E9F4EE] text-[17px]">
                {department.icon}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-extrabold text-[var(--text-primary)] group-hover:text-[var(--primary-green)]">
                  {department.title}
                </span>

                <span className="mt-0.5 block truncate text-[9px] text-[#74859A]">
                  {department.description}
                </span>
              </span>

              <ChevronRight className="size-4 shrink-0 text-[#8A9AAF] transition group-hover:translate-x-0.5 group-hover:text-[var(--primary-green)]" />
            </Link>
          ))}
        </div>
      </div>

      <footer className="border-t border-[#E2E8EE] px-5 py-4">
        <Link
          href="/search"
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[var(--primary-green)]"
        >
          View all departments

          <ChevronRight className="size-4" />
        </Link>
      </footer>
    </section>
  );
}
