import { DesktopCollectionProductCard } from "@/features/catalog/components/desktop-collection-product-card";
import type {
  Product,
  ProductCardState,
} from "@/features/home/types";

type StateExample = {
  label: string;
  state?: ProductCardState;
  product: Product;
  demoQuantity?: number;
};

const examples: StateExample[] = [
  {
    label: "Default",
    product: {
      id: "state-default-bananas",
      title: "Fresh Bananas",
      size: "1 kg",
      price: 16,
      previousPrice: 20,
      availability: "Available today",
      image:
        "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=800&q=90",
    },
  },
  {
    label: "Added to Cart",
    state: "added",
    demoQuantity: 1,
    product: {
      id: "state-added-bananas",
      title: "Fresh Bananas",
      size: "1 kg",
      price: 16,
      previousPrice: 20,
      availability: "Available today",
      image:
        "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=800&q=90",
    },
  },
  {
    label: "Out of Stock",
    state: "out-of-stock",
    product: {
      id: "state-out-of-stock-bananas",
      title: "Fresh Bananas",
      size: "1 kg",
      price: 16,
      previousPrice: 20,
      availability: "Out of stock",
      availableForSale: false,
      unavailable: true,
      image:
        "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=800&q=90",
    },
  },
  {
    label: "On Offer",
    state: "on-offer",
    product: {
      id: "state-offer-avocados",
      title: "Hass Avocados",
      size: "3 pack",
      price: 35,
      previousPrice: 45,
      availability: "Available today",
      offerLabel: "SAVE R10",
      image:
        "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=800&q=90",
    },
  },
  {
    label: "Choose Variant",
    state: "choose-variant",
    product: {
      id: "state-variant-apples",
      title: "Royal Gala Apples",
      size: "Choose size",
      price: 22,
      previousPrice: 28,
      availability: "Available today",
      requiresVariantSelection: true,
      image:
        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=800&q=90",
      variants: [
        {
          id: "500g",
          title: "500 g",
          price: 14,
          previousPrice: 18,
          availableForSale: true,
        },
        {
          id: "1kg",
          title: "1 kg",
          price: 22,
          previousPrice: 28,
          availableForSale: true,
        },
        {
          id: "1-5kg",
          title: "1.5 kg",
          price: 32,
          previousPrice: 40,
          availableForSale: false,
        },
      ],
    },
  },
];

export default function ProductCardStatesPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FA] px-8 py-12">
      <div className="mx-auto max-w-[1440px]">
        <h1 className="text-[30px] font-extrabold tracking-[-0.035em] text-[var(--text-primary)]">
          Product Card States
        </h1>

        <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
          FreshDash product-card states for collection and
          search results.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 xl:grid-cols-5">
          {examples.map((example) => (
            <div key={example.label}>
              <DesktopCollectionProductCard
                product={example.product}
                forcedState={example.state}
                demoQuantity={example.demoQuantity}
              />

              <p className="mt-4 text-center text-[12px] font-bold text-[var(--text-secondary)]">
                {example.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
