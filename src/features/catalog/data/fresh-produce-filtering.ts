import type { Product } from "@/features/home/types";

export type CollectionFilterGroup =
  | "category"
  | "price"
  | "availability"
  | "offers"
  | "dietary"
  | "packSize";

export type CollectionFilterState = Record<
  CollectionFilterGroup,
  string[]
>;

export type CollectionSortValue =
  | "recommended"
  | "popular"
  | "price-low"
  | "price-high"
  | "saving"
  | "newest"
  | "name";

export type FilterOptionDefinition = {
  value: string;
  label: string;
};

export type FilterSectionDefinition = {
  group: CollectionFilterGroup;
  label: string;
  options: FilterOptionDefinition[];
};

type ProductFilterMetadata = {
  category: string;
  availability: string[];
  offers: string[];
  dietary: string[];
  packSize: string;
  popularity: number;
  newness: number;
};

export const filterSections: FilterSectionDefinition[] = [
  {
    group: "category",
    label: "Category",
    options: [
      {
        value: "fruit",
        label: "Fruit",
      },
      {
        value: "vegetables",
        label: "Vegetables",
      },
      {
        value: "herbs",
        label: "Herbs",
      },
      {
        value: "prepared-produce",
        label: "Prepared produce",
      },
    ],
  },
  {
    group: "price",
    label: "Price",
    options: [
      {
        value: "under-25",
        label: "Under R25",
      },
      {
        value: "25-50",
        label: "R25–R50",
      },
      {
        value: "50-100",
        label: "R50–R100",
      },
      {
        value: "above-100",
        label: "Above R100",
      },
    ],
  },
  {
    group: "availability",
    label: "Availability",
    options: [
      {
        value: "available-today",
        label: "Available today",
      },
      {
        value: "in-stock",
        label: "In stock",
      },
      {
        value: "low-stock",
        label: "Low stock",
      },
    ],
  },
  {
    group: "offers",
    label: "Offers",
    options: [
      {
        value: "on-promotion",
        label: "On promotion",
      },
      {
        value: "price-drops",
        label: "Price drops",
      },
      {
        value: "multibuy",
        label: "Multibuy deals",
      },
    ],
  },
  {
    group: "dietary",
    label: "Dietary",
    options: [
      {
        value: "organic",
        label: "Organic",
      },
      {
        value: "locally-sourced",
        label: "Locally sourced",
      },
      {
        value: "ready-to-eat",
        label: "Ready to eat",
      },
    ],
  },
  {
    group: "packSize",
    label: "Pack size",
    options: [
      {
        value: "each",
        label: "Each",
      },
      {
        value: "under-500g",
        label: "Under 500g",
      },
      {
        value: "500g-1kg",
        label: "500g–1kg",
      },
      {
        value: "above-1kg",
        label: "Above 1kg",
      },
    ],
  },
];

export const collectionSortOptions: Array<{
  value: CollectionSortValue;
  label: string;
}> = [
  {
    value: "recommended",
    label: "Recommended",
  },
  {
    value: "popular",
    label: "Most popular",
  },
  {
    value: "price-low",
    label: "Price low to high",
  },
  {
    value: "price-high",
    label: "Price high to low",
  },
  {
    value: "saving",
    label: "Biggest saving",
  },
  {
    value: "newest",
    label: "Newest",
  },
  {
    value: "name",
    label: "Product name",
  },
];

const explicitMetadata: Record<
  string,
  ProductFilterMetadata
> = {
  "ripe-bananas": {
    category: "fruit",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: [
      "on-promotion",
      "price-drops",
    ],
    dietary: [
      "locally-sourced",
      "ready-to-eat",
    ],
    packSize: "500g-1kg",
    popularity: 100,
    newness: 6,
  },

  "jam-tomatoes": {
    category: "vegetables",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: [
      "on-promotion",
      "multibuy",
    ],
    dietary: ["locally-sourced"],
    packSize: "each",
    popularity: 92,
    newness: 8,
  },

  avocados: {
    category: "fruit",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: [
      "on-promotion",
      "multibuy",
    ],
    dietary: [
      "locally-sourced",
      "ready-to-eat",
    ],
    packSize: "each",
    popularity: 98,
    newness: 9,
  },

  "baby-spinach": {
    category: "vegetables",
    availability: [
      "available-today",
      "low-stock",
    ],
    offers: ["price-drops"],
    dietary: [
      "organic",
      "locally-sourced",
      "ready-to-eat",
    ],
    packSize: "under-500g",
    popularity: 88,
    newness: 12,
  },

  "red-onions": {
    category: "vegetables",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: [
      "on-promotion",
      "price-drops",
    ],
    dietary: ["locally-sourced"],
    packSize: "each",
    popularity: 78,
    newness: 4,
  },

  "green-peppers": {
    category: "vegetables",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: ["on-promotion"],
    dietary: ["locally-sourced"],
    packSize: "each",
    popularity: 82,
    newness: 10,
  },

  "sweet-oranges": {
    category: "fruit",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: [
      "on-promotion",
      "price-drops",
      "multibuy",
    ],
    dietary: [
      "locally-sourced",
      "ready-to-eat",
    ],
    packSize: "500g-1kg",
    popularity: 96,
    newness: 7,
  },

  "pink-lady-apples": {
    category: "fruit",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: [
      "on-promotion",
      "price-drops",
    ],
    dietary: [
      "locally-sourced",
      "ready-to-eat",
    ],
    packSize: "above-1kg",
    popularity: 94,
    newness: 5,
  },

  "green-lettuce": {
    category: "vegetables",
    availability: [
      "available-today",
      "low-stock",
    ],
    offers: ["price-drops"],
    dietary: [
      "organic",
      "locally-sourced",
      "ready-to-eat",
    ],
    packSize: "each",
    popularity: 76,
    newness: 11,
  },

  "broccoli-heads": {
    category: "vegetables",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: [
      "on-promotion",
      "price-drops",
    ],
    dietary: [
      "organic",
      "locally-sourced",
    ],
    packSize: "each",
    popularity: 74,
    newness: 3,
  },

  "fresh-carrots": {
    category: "vegetables",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: ["multibuy"],
    dietary: [
      "organic",
      "locally-sourced",
      "ready-to-eat",
    ],
    packSize: "under-500g",
    popularity: 84,
    newness: 2,
  },

  watermelon: {
    category: "fruit",
    availability: [
      "available-today",
      "in-stock",
    ],
    offers: ["on-promotion"],
    dietary: [
      "locally-sourced",
      "ready-to-eat",
    ],
    packSize: "above-1kg",
    popularity: 86,
    newness: 1,
  },
};

export function createEmptyCollectionFilters(): CollectionFilterState {
  return {
    category: [],
    price: [],
    availability: [],
    offers: [],
    dietary: [],
    packSize: [],
  };
}

export function createInitialCollectionFilters(): CollectionFilterState {
  return {
    ...createEmptyCollectionFilters(),
    offers: ["on-promotion"],
  };
}

export function cloneCollectionFilters(
  filters: CollectionFilterState,
): CollectionFilterState {
  return {
    category: [...filters.category],
    price: [...filters.price],
    availability: [...filters.availability],
    offers: [...filters.offers],
    dietary: [...filters.dietary],
    packSize: [...filters.packSize],
  };
}

export function toggleCollectionFilter(
  filters: CollectionFilterState,
  group: CollectionFilterGroup,
  value: string,
): CollectionFilterState {
  const currentlySelected =
    filters[group].includes(value);

  return {
    ...filters,
    [group]: currentlySelected
      ? filters[group].filter(
          (selectedValue) =>
            selectedValue !== value,
        )
      : [...filters[group], value],
  };
}

export function countActiveCollectionFilters(
  filters: CollectionFilterState,
): number {
  return Object.values(filters).reduce(
    (total, values) => total + values.length,
    0,
  );
}

export function filterFreshProduceProducts(
  products: Product[],
  filters: CollectionFilterState,
): Product[] {
  return products.filter((product) => {
    const metadata =
      resolveProductMetadata(product);

    return (
      matchesSimpleGroup(
        filters.category,
        [metadata.category],
      ) &&
      matchesPriceGroup(
        product.price,
        filters.price,
      ) &&
      matchesSimpleGroup(
        filters.availability,
        metadata.availability,
      ) &&
      matchesSimpleGroup(
        filters.offers,
        metadata.offers,
      ) &&
      matchesSimpleGroup(
        filters.dietary,
        metadata.dietary,
      ) &&
      matchesSimpleGroup(
        filters.packSize,
        [metadata.packSize],
      )
    );
  });
}

export function sortFreshProduceProducts(
  products: Product[],
  sort: CollectionSortValue,
): Product[] {
  const result = [...products];

  if (sort === "recommended") {
    return result;
  }

  if (sort === "popular") {
    return result.sort(
      (a, b) =>
        resolveProductMetadata(b).popularity -
        resolveProductMetadata(a).popularity,
    );
  }

  if (sort === "price-low") {
    return result.sort(
      (a, b) => a.price - b.price,
    );
  }

  if (sort === "price-high") {
    return result.sort(
      (a, b) => b.price - a.price,
    );
  }

  if (sort === "saving") {
    return result.sort(
      (a, b) =>
        getProductSaving(b) -
        getProductSaving(a),
    );
  }

  if (sort === "newest") {
    return result.sort(
      (a, b) =>
        resolveProductMetadata(b).newness -
        resolveProductMetadata(a).newness,
    );
  }

  return result.sort((a, b) =>
    a.title.localeCompare(b.title),
  );
}

export function getActiveFilterChips(
  filters: CollectionFilterState,
): Array<{
  id: string;
  group: CollectionFilterGroup;
  value: string;
  label: string;
}> {
  return filterSections.flatMap((section) =>
    filters[section.group].map((value) => {
      const option = section.options.find(
        (item) => item.value === value,
      );

      return {
        id: `${section.group}:${value}`,
        group: section.group,
        value,
        label: option?.label ?? value,
      };
    }),
  );
}

export function getCollectionSortLabel(
  sort: CollectionSortValue,
): string {
  return (
    collectionSortOptions.find(
      (option) => option.value === sort,
    )?.label ?? "Recommended"
  );
}

function matchesSimpleGroup(
  selectedValues: string[],
  productValues: string[],
): boolean {
  if (selectedValues.length === 0) {
    return true;
  }

  return selectedValues.some((value) =>
    productValues.includes(value),
  );
}

function matchesPriceGroup(
  price: number,
  selectedRanges: string[],
): boolean {
  if (selectedRanges.length === 0) {
    return true;
  }

  return selectedRanges.some((range) => {
    if (range === "under-25") {
      return price < 25;
    }

    if (range === "25-50") {
      return price >= 25 && price < 50;
    }

    if (range === "50-100") {
      return price >= 50 && price <= 100;
    }

    return price > 100;
  });
}

function getProductSaving(
  product: Product,
): number {
  if (!product.previousPrice) {
    return 0;
  }

  return Math.max(
    0,
    product.previousPrice - product.price,
  );
}

function resolveProductMetadata(
  product: Product,
): ProductFilterMetadata {
  const explicit =
    explicitMetadata[product.id];

  if (explicit) {
    return explicit;
  }

  const title = product.title.toLowerCase();

  return {
    category: inferCategory(title),
    availability:
      product.unavailable ||
      product.availableForSale === false
        ? ["low-stock"]
        : [
            "available-today",
            "in-stock",
          ],
    offers: product.previousPrice
      ? [
          "on-promotion",
          "price-drops",
        ]
      : [],
    dietary: inferDietary(title),
    packSize: inferPackSize(product.size),
    popularity: 50,
    newness: 0,
  };
}

function inferCategory(title: string): string {
  const fruitWords = [
    "banana",
    "apple",
    "orange",
    "avocado",
    "watermelon",
    "strawberry",
    "berry",
    "grape",
  ];

  if (
    fruitWords.some((word) =>
      title.includes(word),
    )
  ) {
    return "fruit";
  }

  if (
    title.includes("herb") ||
    title.includes("basil") ||
    title.includes("parsley")
  ) {
    return "herbs";
  }

  if (
    title.includes("prepared") ||
    title.includes("salad bowl")
  ) {
    return "prepared-produce";
  }

  return "vegetables";
}

function inferDietary(title: string): string[] {
  const values = ["locally-sourced"];

  if (
    title.includes("organic") ||
    title.includes("spinach") ||
    title.includes("lettuce")
  ) {
    values.push("organic");
  }

  if (
    title.includes("fruit") ||
    title.includes("banana") ||
    title.includes("apple") ||
    title.includes("orange")
  ) {
    values.push("ready-to-eat");
  }

  return values;
}

function inferPackSize(size: string): string {
  const normalized = size
    .toLowerCase()
    .replace(/\s+/g, "");

  if (
    normalized.includes("each") ||
    normalized.includes("pack") ||
    normalized.includes("net") ||
    normalized.includes("bunch")
  ) {
    return "each";
  }

  const kilogramMatch =
    normalized.match(/([\d.]+)kg/);

  if (kilogramMatch) {
    const grams =
      Number(kilogramMatch[1]) * 1000;

    return grams > 1000
      ? "above-1kg"
      : "500g-1kg";
  }

  const gramMatch =
    normalized.match(/([\d.]+)g/);

  if (gramMatch) {
    const grams = Number(gramMatch[1]);

    if (grams < 500) {
      return "under-500g";
    }

    if (grams <= 1000) {
      return "500g-1kg";
    }

    return "above-1kg";
  }

  return "each";
}
