"use client";

import type { LucideIcon } from "lucide-react";
import {
  BadgePercent,
  BookOpen,
  ChevronRight,
  CircleHelp,
  Gift,
  Info,
  Phone,
} from "lucide-react";
import Link from "next/link";

type DesktopOtherServicesDropdownProps = {
  onNavigate: () => void;
};

type ServiceItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const services: ServiceItem[] = [
  {
    title: "Promotions",
    description: "Current deals and offers",
    href: "/search?q=offers",
    icon: BadgePercent,
  },
  {
    title: "Gift Cards",
    description: "Send a FreshDash gift card",
    href: "/search?q=gift+cards",
    icon: Gift,
  },
  {
    title: "Recipes",
    description: "Meal ideas and inspiration",
    href: "/search?q=recipes",
    icon: BookOpen,
  },
  {
    title: "Help & Support",
    description: "FAQs and contact options",
    href: "/search?q=help",
    icon: CircleHelp,
  },
  {
    title: "Delivery Information",
    description: "Areas, times and fees",
    href: "/search?q=delivery",
    icon: Info,
  },
  {
    title: "Contact Us",
    description: "Get in touch with our team",
    href: "mailto:support@freshdash.co.za",
    icon: Phone,
  },
];

export function DesktopOtherServicesDropdown({
  onNavigate,
}: DesktopOtherServicesDropdownProps) {
  return (
    <section
      role="menu"
      aria-label="Other Services"
      className="absolute right-0 top-[calc(100%+8px)] z-[180] w-[360px] overflow-hidden rounded-[18px] border border-[#D8E2E9] bg-white shadow-[0_20px_55px_rgba(15,23,42,0.18)]"
    >
      <header className="px-5 pb-4 pt-5">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.05em] text-[#718198]">
          Other Services
        </p>

        <h2 className="mt-1 text-[14px] font-medium text-[var(--text-primary)]">
          More ways to use FreshDash
        </h2>
      </header>

      <div className="space-y-2 px-5 pb-5">
        {services.map((service) => (
          <ServiceMenuItem
            key={service.title}
            service={service}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </section>
  );
}

function ServiceMenuItem({
  service,
  onNavigate,
}: {
  service: ServiceItem;
  onNavigate: () => void;
}) {
  const Icon = service.icon;

  return (
    <Link
      role="menuitem"
      href={service.href}
      onClick={onNavigate}
      className="group flex min-h-[58px] items-center gap-3 rounded-[10px] bg-[#F2F5F7] px-3.5 outline-none transition hover:bg-[#EAF6EE] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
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
          {service.title}
        </span>

        <span className="mt-0.5 block truncate text-[9px] text-[#74859A]">
          {service.description}
        </span>
      </span>

      <ChevronRight
        aria-hidden="true"
        className="size-4 shrink-0 text-[#73849A] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--primary-green)]"
      />
    </Link>
  );
}
