export const siteConfig = {
  name: "FreshCart",
  shortName: "FreshCart",
  description:
    "A mobile-first grocery delivery experience for groceries and everyday essentials.",
  locale: "en-ZA",
  currencyCode: "ZAR",
  currencySymbol: "R",

  delivery: {
    minimumOrderAmount: 250,
    standardDeliveryFee: 45,
    freeDeliveryThreshold: 750,
  },

  navigation: {
    main: [
      { label: "Shop", href: "/collections/all" },
      { label: "Categories", href: "/collections" },
      { label: "Weekly Specials", href: "/collections/weekly-specials" },
      { label: "Delivery Information", href: "/delivery" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
