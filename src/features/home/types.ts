export type ProductCardState =
  | "default"
  | "added"
  | "out-of-stock"
  | "on-offer"
  | "choose-variant";

export type ProductVariant = {
  id: string;
  title: string;
  price: number;
  previousPrice?: number;
  availableForSale: boolean;
};

export type Product = {
  id: string;
  title: string;
  size: string;
  price: number;
  previousPrice?: number;
  image: string;
  availability?: string;
  badge?: string;
  unavailable?: boolean;

  availableForSale?: boolean;
  requiresVariantSelection?: boolean;
  offerLabel?: string;
  cardState?: ProductCardState;
  variants?: ProductVariant[];
};

export type QuickShop = {
  id: string;
  title: string;
  image: string;
};

export type PromotionalBanner = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  image: string;
  background: string;
  actionStyle: "white" | "yellow";
};
