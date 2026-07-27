"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";

import { freshProduceProducts } from "@/features/catalog/data/fresh-produce-collection";
import { ProductArtwork } from "@/features/home/components/product-artwork";
import { SiteFooter } from "@/features/home/components/site-footer";
import type { Product } from "@/features/home/types";
import { DesktopHeader } from "@/features/navigation/components/desktop-header";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/format-money";
import { useCartStore } from "@/store/cart-store";

type SortOption =
  | "recommended"
  | "price-low"
  | "price-high"
  | "saving";

type ProductMetadata = {
  category: "fruit" | "vegetables" | "herbs" | "prepared";
  dietary: Array<"organic" | "local" | "ready">;
  pack: "each" | "under-500g" | "500g-1kg" | "above-1kg";
};

const productMetadata: Record<string, ProductMetadata> = {
  "ripe-bananas": {
    category: "fruit",
    dietary: ["ready"],
    pack: "500g-1kg",
  },
  "jam-tomatoes": {
    category: "vegetables",
    dietary: ["local"],
    pack: "under-500g",
  },
  avocados: {
    category: "fruit",
    dietary: ["ready"],
    pack: "each",
  },
  "baby-spinach": {
    category: "vegetables",
    dietary: ["organic", "ready"],
    pack: "under-500g",
  },
  "red-onions": {
    category: "vegetables",
    dietary: ["local"],
    pack: "500g-1kg",
  },
  "green-peppers": {
    category: "vegetables",
    dietary: ["local"],
    pack: "under-500g",
  },
  "sweet-oranges": {
    category: "fruit",
    dietary: ["local", "ready"],
    pack: "500g-1kg",
  },
  "pink-lady-apples": {
    category: "fruit",
    dietary: ["ready"],
    pack: "above-1kg",
  },
  "green-lettuce": {
    category: "vegetables",
    dietary: ["organic", "ready"],
    pack: "each",
  },
  "broccoli-heads": {
    category: "vegetables",
    dietary: ["local"],
    pack: "each",
  },
  "fresh-carrots": {
    category: "vegetables",
    dietary: ["local"],
    pack: "500g-1kg",
  },
  watermelon: {
    category: "fruit",
    dietary: ["ready"],
    pack: "above-1kg",
  },
};

const filterGroups = [
  {
    title: "Category",
    options: [
      { id: "category:fruit", label: "Fruit" },
      { id: "category:vegetables", label: "Vegetables" },
      { id: "category:herbs", label: "Herbs" },
      { id: "category:prepared", label: "Prepared produce" },
    ],
  },
  {
    title: "Price",
    options: [
      { id: "price:under-25", label: "Under R25" },
      { id: "price:25-50", label: "R25–R50" },
      { id: "price:50-100", label: "R50–R100" },
      { id: "price:above-100", label: "Above R100" },
    ],
  },
  {
    title: "Availability",
    options: [
      { id: "availability:today", label: "Available today" },
      { id: "availability:stock", label: "In stock" },
      { id: "availability:low", label: "Low stock" },
    ],
  },
  {
    title: "Offers",
    options: [
      { id: "offers:promotion", label: "On promotion" },
      { id: "offers:price-drop", label: "Price drops" },
      { id: "offers:multibuy", label: "Multibuy deals" },
    ],
  },
  {
    title: "Dietary",
    options: [
      { id: "dietary:organic", label: "Organic" },
      { id: "dietary:local", label: "Locally sourced" },
      { id: "dietary:ready", label: "Ready to eat" },
    ],
  },
  {
    title: "Pack size",
    options: [
      { id: "pack:each", label: "Each" },
      { id: "pack:under-500g", label: "Under 500g" },
      { id: "pack:500g-1kg", label: "500g–1kg" },
      { id: "pack:above-1kg", label: "Above 1kg" },
    ],
  },
] as const;

const recentlyViewed = [
  {
    id: "recent-carrots",
    title: "Sweet Carrots",
    price: 12,
    image:
      "https://images.unsplash.com/photo-1447175008436-17017075331b?auto=format&fit=crop&w=220&q=85",
  },
  {
    id: "recent-strawberries",
    title: "Strawberries",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=220&q=85",
  },
  {
    id: "recent-lettuce",
    title: "Iceberg Lettuce",
    price: 15,
    image:
      "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=220&q=85",
  },
  {
    id: "recent-potatoes",
    title: "Baby Potatoes",
    price: 18,
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=220&q=85",
  },
  {
    id: "recent-broccoli",
    title: "Fresh Broccoli",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=220&q=85",
  },
  {
    id: "recent-apples",
    title: "Golden Apples",
    price: 24,
    image:
      "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=220&q=85",
  },
];

export function FreshProduceCollectionDesktop() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [sortOption, setSortOption] =
    useState<SortOption>("recommended");
  const [visibleCount, setVisibleCount] = useState(8);

  const filteredProducts = useMemo(() => {
    const categoryFilters = getFilterValues(
      selectedFilters,
      "category",
    );
    const priceFilters = getFilterValues(selectedFilters, "price");
    const availabilityFilters = getFilterValues(
      selectedFilters,
      "availability",
    );
    const offerFilters = getFilterValues(selectedFilters, "offers");
    const dietaryFilters = getFilterValues(
      selectedFilters,
      "dietary",
    );
    const packFilters = getFilterValues(selectedFilters, "pack");

    let products = freshProduceProducts.filter((product) => {
      const metadata =
        productMetadata[product.id] ??
        ({
          category: "vegetables",
          dietary: [],
          pack: "each",
        } satisfies ProductMetadata);

      if (
        categoryFilters.length > 0 &&
        !categoryFilters.includes(metadata.category)
      ) {
        return false;
      }

      if (
        priceFilters.length > 0 &&
        !priceFilters.some((filter) =>
          matchesPriceFilter(product.price, filter),
        )
      ) {
        return false;
      }

      if (
        availabilityFilters.includes("today") &&
        product.availability !== "Available today"
      ) {
        return false;
      }

      if (
        availabilityFilters.includes("low") &&
        product.availability !== "Low stock"
      ) {
        return false;
      }

      if (
        offerFilters.length > 0 &&
        !product.previousPrice
      ) {
        return false;
      }

      if (
        dietaryFilters.length > 0 &&
        !dietaryFilters.some((value) =>
          metadata.dietary.includes(
            value as ProductMetadata["dietary"][number],
          ),
        )
      ) {
        return false;
      }

      if (
        packFilters.length > 0 &&
        !packFilters.includes(metadata.pack)
      ) {
        return false;
      }

      return true;
    });

    if (sortOption === "price-low") {
      products = products.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "price-high") {
      products = products.sort((a, b) => b.price - a.price);
    }

    if (sortOption === "saving") {
      products = products.sort((a, b) => {
        const aSaving = (a.previousPrice ?? a.price) - a.price;
        const bSaving = (b.previousPrice ?? b.price) - b.price;

        return bSaving - aSaving;
      });
    }

    return products;
  }, [selectedFilters, sortOption]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  function toggleFilter(filterId: string) {
    setSelectedFilters((current) =>
      current.includes(filterId)
        ? current.filter((item) => item !== filterId)
        : [...current, filterId],
    );

    setVisibleCount(8);
  }

  return (
    <div className="min-h-screen bg-[#F5F8FB]">
      <DesktopHeader />

      <main className="mx-auto max-w-[1440px] px-8 pb-16 pt-5">
        <nav className="flex items-center gap-2 text-[11px] font-medium text-[#8290A3]">
          <Link href="/" className="hover:text-[var(--primary-green)]">
            Home
          </Link>

          <span>/</span>
          <span>Fresh Food</span>
          <span>/</span>

          <span className="font-bold text-[var(--primary-green)]">
            Fruit &amp; Vegetables
          </span>
        </nav>

        <div className="mt-5 flex items-start justify-between gap-8">
          <div>
            <h1 className="text-[34px] font-extrabold leading-none tracking-[-0.035em] text-[var(--text-primary)]">
              Fresh Fruit &amp; Vegetables
            </h1>

            <p className="mt-3 text-[13px] text-[var(--text-secondary)]">
              Fresh produce selected for quality and everyday value.
            </p>

            <p className="mt-2 text-[12px] font-semibold text-[#8795A8]">
              84 products
            </p>
          </div>

          <div className="mt-4 flex h-10 items-center gap-2 rounded-full bg-[#EAF9EE] px-5 text-[12px] font-bold text-[var(--primary-green)]">
            <ShieldCheck className="size-4" />
            100% Quality Guaranteed
          </div>
        </div>

        <DesktopCollectionPromotion />

        <div className="mt-8 grid grid-cols-[260px_minmax(0,1fr)] items-start gap-5">
          <DesktopFilterSidebar
            selectedFilters={selectedFilters}
            onToggle={toggleFilter}
          />

          <section>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-[14px] font-extrabold text-[var(--text-primary)]">
                {filteredProducts.length} products
              </p>

              <label className="flex h-10 items-center rounded-[10px] border border-[#D8E1EA] bg-white px-4">
                <span className="mr-2 text-[12px] font-bold">
                  Sort:
                </span>

                <select
                  value={sortOption}
                  onChange={(event) => {
                    setSortOption(event.target.value as SortOption);
                    setVisibleCount(8);
                  }}
                  className="bg-transparent text-[12px] font-bold outline-none"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="saving">Biggest saving</option>
                </select>

                <ChevronDown className="ml-2 size-4" />
              </label>
            </div>

            {visibleProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-4 gap-4">
                  {visibleProducts.map((product) => (
                    <DesktopCollectionProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>

                {visibleCount < filteredProducts.length && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((current) => current + 4)
                      }
                      className="mt-9 h-11 rounded-[10px] border-2 border-[var(--primary-green)] bg-white px-7 text-[12px] font-extrabold text-[var(--primary-green)] transition hover:bg-[var(--bg-green-light)]"
                    >
                      Load more products
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-[#DDE6EE] bg-white text-center">
                <h2 className="text-[20px] font-extrabold">
                  No products match these filters
                </h2>

                <button
                  type="button"
                  onClick={() => setSelectedFilters([])}
                  className="mt-5 h-11 rounded-full bg-[var(--primary-green)] px-7 text-[12px] font-bold text-white"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </section>
        </div>

        <DesktopRecentlyViewed />
      </main>

      <SiteFooter />
    </div>
  );
}

function DesktopCollectionPromotion() {
  return (
    <article className="relative mt-7 min-h-[185px] overflow-hidden rounded-[18px]">
      <Image
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=2000&q=90"
        alt="Fresh fruit and vegetables"
        fill
        priority
        unoptimized
        sizes="1380px"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-[#062A19]/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07291C]/90 via-[#123D2C]/40 to-transparent" />

      <div className="relative z-10 flex min-h-[185px] items-center px-9 py-7 text-white">
        <div>
          <h2 className="max-w-[600px] text-[30px] font-extrabold leading-tight tracking-[-0.03em]">
            Save up to 20% on fresh produce
          </h2>

          <p className="mt-3 text-[13px] text-white/90">
            Harvested fresh, priced fair. Discounts applied directly
            at checkout.
          </p>

          <button
            type="button"
            className="mt-6 h-10 rounded-full bg-[var(--primary-green)] px-6 text-[12px] font-bold text-white"
          >
            Shop offers
          </button>
        </div>
      </div>
    </article>
  );
}

function DesktopFilterSidebar({
  selectedFilters,
  onToggle,
}: {
  selectedFilters: string[];
  onToggle: (filterId: string) => void;
}) {
  return (
    <aside className="sticky top-5 rounded-[16px] border border-[#DDE6EE] bg-white px-4 py-2">
      {filterGroups.map((group) => (
        <details
          key={group.title}
          open
          className="group border-b border-[#E3EAF0] py-3 last:border-b-0"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between py-1">
            <span className="text-[13px] font-extrabold text-[var(--text-primary)]">
              {group.title}
            </span>

            <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
          </summary>

          <div className="space-y-2.5 pb-2 pt-3">
            {group.options.map((option) => (
              <label
                key={option.id}
                className="flex cursor-pointer items-center gap-2.5 text-[12px] font-medium text-[var(--text-body)]"
              >
                <input
                  type="checkbox"
                  checked={selectedFilters.includes(option.id)}
                  onChange={() => onToggle(option.id)}
                  className="size-4 rounded border-[#94A3B8] accent-[var(--primary-green)]"
                />

                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </details>
      ))}
    </aside>
  );
}

function DesktopCollectionProductCard({
  product,
}: {
  product: Product;
}) {
  const [favourite, setFavourite] = useState(false);

  const quantity = useCartStore(
    (state) => state.items[product.id]?.quantity ?? 0,
  );
  const addItem = useCartStore((state) => state.addItem);
  const increaseItem = useCartStore((state) => state.increaseItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);

  return (
    <article className="flex h-[304px] min-w-0 flex-col rounded-[16px] border border-[#DDE6EE] bg-white p-3 shadow-[0_4px_14px_rgba(15,23,42,0.035)]">
      <div className="relative h-[145px] shrink-0 overflow-hidden rounded-[11px] bg-[#F7F9FB]">
        <ProductArtwork product={product} />

        <button
          type="button"
          onClick={() => setFavourite((current) => !current)}
          aria-label={
            favourite
              ? `Remove ${product.title} from favourites`
              : `Add ${product.title} to favourites`
          }
          className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full bg-white/90"
        >
          <Heart
            className={cn(
              "size-4 text-[var(--accent-red)]",
              favourite && "fill-[var(--accent-red)]",
            )}
            strokeWidth={2.5}
          />
        </button>
      </div>

      <div className="mt-2 flex flex-1 flex-col">
        <span className="w-fit rounded-[5px] bg-[#F3F7FD] px-1.5 py-1 text-[9px] font-bold leading-none text-[var(--accent-blue)]">
          {product.size}
        </span>

        <h3 className="mt-2 line-clamp-2 min-h-[34px] text-[14px] font-extrabold leading-[17px] text-[var(--text-primary)]">
          {product.title}
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-[9px] font-semibold text-[var(--primary-green)]">
          <span className="size-1.5 rounded-full bg-[var(--primary-green)]" />
          {product.availability}
        </p>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <p className="text-[20px] font-extrabold leading-none text-[var(--text-primary)]">
              {formatMoney(product.price)}
            </p>

            {product.previousPrice && (
              <p className="mt-1.5 text-[9px] font-bold text-[var(--accent-red)]">
                Was {formatMoney(product.previousPrice)}
              </p>
            )}
          </div>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => addItem(product)}
              className="grid size-10 place-items-center rounded-full bg-[var(--primary-green)] text-white"
              aria-label={`Add ${product.title} to cart`}
            >
              <Plus className="size-5" />
            </button>
          ) : (
            <div className="flex h-10 items-center rounded-full bg-[var(--primary-green)] text-white">
              <button
                type="button"
                onClick={() => decreaseItem(product.id)}
                className="grid size-8 place-items-center"
              >
                <Minus className="size-3.5" />
              </button>

              <span className="min-w-4 text-center text-[10px] font-bold">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => increaseItem(product.id)}
                className="grid size-8 place-items-center"
              >
                <Plus className="size-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function DesktopRecentlyViewed() {
  return (
    <section className="mt-20">
      <h2 className="text-[17px] font-extrabold text-[var(--text-primary)]">
        Recently Viewed
      </h2>

      <div className="mt-4 grid grid-cols-6 gap-3">
        {recentlyViewed.map((product) => (
          <article
            key={product.id}
            className="flex h-[62px] min-w-0 items-center gap-3 rounded-[11px] border border-[#DDE6EE] bg-white px-2.5"
          >
            <div className="relative size-10 shrink-0 overflow-hidden rounded-[7px] bg-[#F5F7F9]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                unoptimized
                sizes="40px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-[9px] font-semibold">
                {product.title}
              </h3>

              <p className="mt-1 text-[9px] font-extrabold text-[var(--primary-green)]">
                {formatMoney(product.price)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function getFilterValues(
  selectedFilters: string[],
  group: string,
): string[] {
  return selectedFilters
    .filter((filter) => filter.startsWith(`${group}:`))
    .map((filter) => filter.split(":")[1]);
}

function matchesPriceFilter(
  price: number,
  filter: string,
): boolean {
  if (filter === "under-25") {
    return price < 25;
  }

  if (filter === "25-50") {
    return price >= 25 && price <= 50;
  }

  if (filter === "50-100") {
    return price > 50 && price <= 100;
  }

  if (filter === "above-100") {
    return price > 100;
  }

  return true;
}
