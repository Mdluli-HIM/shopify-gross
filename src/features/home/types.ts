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
