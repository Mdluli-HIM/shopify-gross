"use client";

import type { LucideIcon } from "lucide-react";
import {
  ChevronRight,
  Clock3,
  Heart,
  ListChecks,
  Package,
} from "lucide-react";
import Link from "next/link";

type DesktopMyShopDropdownProps = {
  onNavigate: () => void;
};

const myShopItems: Array<{
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}> = [
  {
    title: "Favourites",
    description: "Products you have saved",
    href: "/account/favourites",
    icon: Heart,
  },
  {
    title: "Recently Viewed",
    description: "Return to products you opened",
    href: "/account/recently-viewed",
    icon: Clock3,
  },
  {
    title: "Shopping Lists",
    description: "Create and manage grocery lists",
    href: "/account/lists",
    icon: ListChecks,
  },
  {
    title: "Previous Orders",
    description: "Quickly buy items again",
    href: "/account/orders",
    icon: Package,
  },
];

export function DesktopMyShopDropdown({
  onNavigate,
}: DesktopMyShopDropdownProps) {
  return (
    <section
      role="menu"
      aria-label="My Shop"
      className="absolute right-0 top-[calc(100%+8px)] z-[140] w-[360px] overflow-hidden rounded-[18px] border border-[#D8E2E9] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.18)]"
    >
      <header className="px-5 pb-3 pt-5">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.05em] text-[#718198]">
          My Shop
        </p>

        <h2 className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
          Your saved shopping shortcuts
        </h2>
      </header>

      <div className="space-y-2 px-5 pb-4">
        {myShopItems.map((item) => (
          <MyShopMenuItem
            key={item.title}
            item={item}
            onNavigate={onNavigate}
          />
        ))}
      </div>

      <div className="mx-5 border-t border-[#E2E8EE]" />

      <div className="px-5 pb-5 pt-4 text-center">
        <p className="text-[11px] font-medium text-[#74859A]">
          Sign in to access your saved shop
        </p>

        <Link
          href="/account/login"
          onClick={onNavigate}
          className="mt-3 flex h-[42px] w-full items-center justify-center rounded-[8px] bg-[var(--primary-green)] text-[11px] font-extrabold text-white transition hover:bg-[var(--primary-green-dark)]"
        >
          Sign In
        </Link>

        <Link
          href="/account/register"
          onClick={onNavigate}
          className="mt-3 inline-flex text-[10px] font-extrabold text-[var(--primary-green)] hover:underline"
        >
          Create Account
        </Link>
      </div>
    </section>
  );
}

function MyShopMenuItem({
  item,
  onNavigate,
}: {
  item: {
    title: string;
    description: string;
    href: string;
    icon: LucideIcon;
  };
  onNavigate: () => void;
}) {
  const Icon = item.icon;

  return (
    <Link
      role="menuitem"
      href={item.href}
      onClick={onNavigate}
      className="group flex min-h-[58px] items-center gap-3 rounded-[10px] bg-[#F3F6F8] px-3.5 outline-none transition hover:bg-[#EAF6EE] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
    >
      <span className="grid size-[35px] shrink-0 place-items-center rounded-full bg-[#E7F6EC] text-[var(--primary-green)]">
        <Icon
          aria-hidden="true"
          className="size-[17px]"
          strokeWidth={2.2}
        />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span className="block text-[11px] font-extrabold text-[var(--text-primary)] group-hover:text-[var(--primary-green)]">
          {item.title}
        </span>

        <span className="mt-0.5 block truncate text-[9px] text-[#74859A]">
          {item.description}
        </span>
      </span>

      <ChevronRight
        aria-hidden="true"
        className="size-4 shrink-0 text-[#73849A] transition group-hover:translate-x-0.5 group-hover:text-[var(--primary-green)]"
      />
    </Link>
  );
}
