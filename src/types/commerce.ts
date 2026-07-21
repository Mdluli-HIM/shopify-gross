export type CurrencyCode = "ZAR";

export type Money = {
  amount: number;
  currencyCode: CurrencyCode;
};

export type ProductImage = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type SelectedOption = {
  name: string;
  value: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  sku: string;
  availableForSale: boolean;
  quantityAvailable?: number;
  price: Money;
  compareAtPrice?: Money;
  selectedOptions: SelectedOption[];
};

export type ProductBadge =
  | "sale"
  | "new"
  | "popular"
  | "exclusive"
  | "low-stock";

export type Product = {
  id: string;
  handle: string;
  title: string;
  brand: string;
  description: string;
  category: string;
  productType: string;
  featuredImage: ProductImage;
  images: ProductImage[];
  variants: ProductVariant[];
  badges?: ProductBadge[];
  unitLabel?: string;
  tags?: string[];
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ProductImage;
  productCount: number;
};

export type CartLine = {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
};

export type CartTotals = {
  subtotal: Money;
  discountTotal: Money;
  deliveryFee: Money;
  estimatedTotal: Money;
};

export type Cart = {
  lines: CartLine[];
  discountCodes: string[];
  totals: CartTotals;
  totalQuantity: number;
};
