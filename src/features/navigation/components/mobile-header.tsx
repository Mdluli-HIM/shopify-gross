"use client";

import {
  AlertTriangle,
  Check,
  ChevronRight,
  Heart,
  Leaf,
  MapPin,
  Menu,
  Navigation,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useState,
  useRef,} from "react";

import { siteConfig } from "@/config/site";
import { formatMoney } from "@/lib/format-money";
import { cn } from "@/lib/cn";
import { useCartStore } from "@/store/cart-store";

import { MobileSearchFocused } from "./mobile-search-focused";
import { MobileCartSheet } from "./mobile-cart-sheet";

const mobileNavigationItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Shop by Department",
    href: "/collections/fresh-fruit-vegetables",
  },
  {
    label: "Categories",
    href: "/collections/fresh-fruit-vegetables",
  },
  {
    label: "Deals & Offers",
    href: "/search?q=offers",
  },
  {
    label: "Favourites",
    href: "/account/favourites",
  },
  {
    label: "My Account",
    href: "/account/login",
  },
];

export function MobileHeader() {
  const [searchOpen, setSearchOpen] =
    useState(false);
  const [cartOpen, setCartOpen] =
    useState(false);
const mobileSearchInputRef =
    useRef<HTMLInputElement>(null);

  const mobileHeaderRef =
    useRef<HTMLElement>(null);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [locationOpen, setLocationOpen] =
    useState(false);

  const [deliveryLocation, setDeliveryLocation] =
    useState<string>(siteConfig.deliveryLocation);

  const items = useCartStore(
    (state) => state.items,
  );

  const cartItems = Object.values(items);

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0,
  );

  const totalQuantity = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0,
  );

  useEffect(() => {
    if (
      !menuOpen &&
      !locationOpen &&
      !searchOpen &&
      !cartOpen
    ) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    function handleKeyDown(
      event: KeyboardEvent,
    ) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setLocationOpen(false);

        setSearchOpen(false);
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );


  return () => {
      document.body.style.overflow =
        previousOverflow;

      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [
    menuOpen,
    locationOpen,
    searchOpen,
    cartOpen,
  ]);

  useEffect(() => {
    const measuredHeader =
      mobileHeaderRef.current;

    if (!measuredHeader) {
      return;
    }

    function updateHeaderHeight() {
      const currentHeader =
        mobileHeaderRef.current;

      if (!currentHeader) {
        return;
      }

      document.documentElement.style.setProperty(
        "--mobile-header-height",
        `${currentHeader.offsetHeight}px`,
      );
    }

    updateHeaderHeight();

    const resizeObserver =
      new ResizeObserver(
        updateHeaderHeight,
      );

    resizeObserver.observe(
      measuredHeader,
    );

    window.addEventListener(
      "resize",
      updateHeaderHeight,
    );

    return () => {
      resizeObserver.disconnect();

      window.removeEventListener(
        "resize",
        updateHeaderHeight,
      );

      document.documentElement.style.removeProperty(
        "--mobile-header-height",
      );
    };
  }, []);

  return (
    <>
      <header
        ref={mobileHeaderRef}
        className="fixed inset-x-0 top-0 z-[85] border-b border-[#E8ECEF] bg-white text-[var(--text-primary)] shadow-[0_2px_10px_rgba(15,23,42,0.04)] backdrop-blur-md supports-[backdrop-filter]:bg-white/95 lg:hidden"
      >
        <div className="px-4 pt-[max(8px,env(safe-area-inset-top))] sm:px-6">
          <div className="flex min-h-[68px] items-center gap-1.5">
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() =>
                setMenuOpen(true)
              }
              className="grid size-[42px] shrink-0 place-items-center rounded-full outline-none transition active:bg-[#F1F5F2] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
            >
              <Menu
                aria-hidden="true"
                className="size-[27px]"
                strokeWidth={2.25}
              />
            </button>

            <Link
              href="/"
              aria-label="Go to FreshDash homepage"
              className="flex min-w-0 items-center gap-1.5 rounded-[8px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
            >
              <Leaf
                aria-hidden="true"
                className="size-[29px] shrink-0 text-[var(--primary-green)] min-[390px]:size-[32px]"
                strokeWidth={2.55}
              />

              <span className="truncate text-[21px] font-extrabold leading-none tracking-[-0.045em] text-[var(--primary-green)] min-[360px]:text-[23px] min-[430px]:text-[26px]">
                FreshDash
              </span>
            </Link>

            <div className="ml-auto flex shrink-0 items-center gap-0">
              <button
                type="button"
                aria-label={
                  searchOpen
                    ? "Close product search"
                    : "Search products"
                }
                aria-expanded={searchOpen}
                onClick={() => {
                  setMenuOpen(false);
                  setLocationOpen(false);

                  if (searchOpen) {
                    setSearchOpen(false);
                    mobileSearchInputRef.current?.blur();
                    return;
                  }

                  setSearchOpen(true);

                  mobileSearchInputRef.current?.focus({
                    preventScroll: true,
                  });
                }}
                className={cn(
                  "grid size-[40px] place-items-center rounded-full outline-none transition",
                  "active:bg-[#F1F5F2] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]",
                  searchOpen &&
                    "text-[var(--primary-green)]",
                )}
              >
                <Search
                  aria-hidden="true"
                  className="size-[24px]"
                  strokeWidth={2.3}
                />
              </button>

              <Link
                href="/account/favourites"
                aria-label="Open favourites"
                className="grid size-[40px] place-items-center rounded-full outline-none transition active:bg-[#F1F5F2] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
              >
                <Heart
                  aria-hidden="true"
                  className="size-[24px]"
                  strokeWidth={2.35}
                />
              </Link>

              <button
                type="button"
                aria-label="Open cart"
                aria-haspopup="dialog"
                aria-expanded={cartOpen}
                onClick={() => {
                  setMenuOpen(false);
                  setLocationOpen(false);
                  setSearchOpen(false);
                  mobileSearchInputRef.current?.blur();
                  setCartOpen(true);
                }}
                className={cn(
                  "relative flex shrink-0 items-center gap-1 rounded-full p-1 outline-none transition",
                  "active:bg-[#F1F5F2] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]",
                  cartOpen &&
                    "text-[var(--primary-green)]",
                )}
              >

                <ShoppingCart
                  aria-hidden="true"
                  className="size-[25px]"
                  strokeWidth={2.4}
                />

                <span className="hidden text-[14px] font-extrabold leading-none min-[430px]:inline">
                  {formatMoney(subtotal)}
                </span>

                {totalQuantity > 0 && (
                  <span className="absolute left-[23px] top-0 grid size-[16px] place-items-center rounded-full bg-[var(--primary-green)] text-[7px] font-extrabold text-white">
                    {totalQuantity > 9
                      ? "9+"
                      : totalQuantity}
                  </span>
                )}
              
              </button>
            </div>
          </div>

          <div className="flex min-h-[62px] items-center gap-2.5">
            <MapPin
              aria-hidden="true"
              className="size-[23px] shrink-0 text-[var(--primary-green)]"
              strokeWidth={2.55}
            />

            <p className="min-w-0 flex-1 truncate text-[13px] font-bold leading-5 text-[var(--text-primary)] min-[390px]:text-[14px]">
              Delivering to:{" "}
              <span className="font-extrabold">
                {deliveryLocation}
              </span>
            </p>

            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="shrink-0 rounded-[8px] px-1.5 py-2 text-[13px] font-extrabold text-[var(--primary-green)] outline-none transition active:bg-[#ECF7EF] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)] min-[390px]:text-[14px]"
            >
              Change
            </button>
          </div>
        </div>
      </header>

      <div
        data-ui="mobile-fixed-header-spacer"
        aria-hidden="true"
        className="lg:hidden"
        style={{
          height:
            "var(--mobile-header-height, 132px)",
        }}
      />

      <MobileSearchFocused
        open={searchOpen}
        inputRef={mobileSearchInputRef}
        deliveryLocation={deliveryLocation}
        onClose={() => {
          setSearchOpen(false);
          mobileSearchInputRef.current?.blur();
        }}
        onChangeLocation={() => {
          setSearchOpen(false);
          mobileSearchInputRef.current?.blur();
          setLocationOpen(true);
        }}
      />

      {menuOpen && (
        <MobileNavigationDrawer
          onClose={() =>
            setMenuOpen(false)
          }
        />
      )}

      <MobileLocationSheet
        open={locationOpen}
        currentLocation={deliveryLocation}
        onSelectLocation={setDeliveryLocation}
        onClose={() =>
          setLocationOpen(false)
        }
      />

      <MobileCartSheet
        open={cartOpen}
        onClose={() => {
          setCartOpen(false);
        }}
      />

</>
  );
}

function MobileNavigationDrawer({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[300] lg:hidden">
      <button
        type="button"
        aria-label="Close navigation"
        onClick={onClose}
        className="absolute inset-0 bg-black/45"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="FreshDash navigation"
        className="absolute inset-y-0 left-0 flex w-[86%] max-w-[360px] flex-col bg-white shadow-[18px_0_55px_rgba(15,23,42,0.2)]"
      >
        <header className="flex min-h-[78px] items-center justify-between border-b border-[#E6EBEE] px-5 pt-[env(safe-area-inset-top)]">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2"
          >
            <Leaf
              className="size-[30px] text-[var(--primary-green)]"
              strokeWidth={2.5}
            />

            <span className="text-[24px] font-extrabold tracking-[-0.04em] text-[var(--primary-green)]">
              FreshDash
            </span>
          </Link>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full bg-[#F1F5F2]"
          >
            <X className="size-5" />
          </button>
        </header>

        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <p className="px-3 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#718198]">
            Browse FreshDash
          </p>

          <div className="mt-3 space-y-1">
            {mobileNavigationItems.map(
              (item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className="flex min-h-[52px] items-center justify-between rounded-[12px] px-3.5 text-[14px] font-bold transition active:bg-[#ECF7EF]"
                >
                  {item.label}

                  <ChevronRight className="size-4 text-[#8291A3]" />
                </Link>
              ),
            )}
          </div>
        </nav>

        <footer className="border-t border-[#E6EBEE] px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
          <Link
            href="/account/login"
            onClick={onClose}
            className="flex h-[50px] items-center justify-center rounded-full bg-[var(--primary-green)] text-[14px] font-extrabold text-white"
          >
            Sign In
          </Link>

          <Link
            href="/account/register"
            onClick={onClose}
            className="mt-3 flex h-[46px] items-center justify-center rounded-full border border-[var(--primary-green)] text-[13px] font-extrabold text-[var(--primary-green)]"
          >
            Create Account
          </Link>
        </footer>
      </aside>
    </div>
  );
}

type DeliveryAddressOption = {
  id: string;
  title: string;
  subtitle: string;
  searchTerms: string;
};

const recentDeliveryAddresses: DeliveryAddressOption[] = [
  {
    id: "sandton-city",
    title: "Sandton City, 2196",
    subtitle: "Gauteng, South Africa",
    searchTerms:
      "sandton city johannesburg gauteng 2196",
  },
  {
    id: "menlyn-park",
    title: "Menlyn Park, 0181",
    subtitle: "Pretoria, Gauteng, South Africa",
    searchTerms:
      "menlyn park pretoria gauteng 0181",
  },
  {
    id: "waterfront",
    title: "V&A Waterfront, 8002",
    subtitle: "Cape Town, Western Cape, South Africa",
    searchTerms:
      "v&a waterfront cape town western cape 8002",
  },
];

const searchableDeliveryAddresses: DeliveryAddressOption[] = [
  {
    id: "thulamahashe",
    title: "Thulamahashe, 1365",
    subtitle: "Mpumalanga, South Africa",
    searchTerms:
      "thulamahashe bushbuckridge mpumalanga 1365",
  },
  {
    id: "thulamahashe-a",
    title: "Thulamahashe-A, 1365",
    subtitle: "Mpumalanga, South Africa",
    searchTerms:
      "thulamahashe a bushbuckridge mpumalanga 1365",
  },
  {
    id: "sandton-city-mall",
    title:
      "Sandton City Mall, Rivonia Rd, Sandton, 2196",
    subtitle: "Gauteng, South Africa",
    searchTerms:
      "sandton city mall rivonia road johannesburg gauteng 2196",
  },
  {
    id: "sandton-central",
    title:
      "Sandton Central, 5th St, Sandton, 2196",
    subtitle: "Gauteng, South Africa",
    searchTerms:
      "sandton central fifth 5th street johannesburg gauteng 2196",
  },
  {
    id: "sandown",
    title: "Sandown, Sandton, 2196",
    subtitle: "Gauteng, South Africa",
    searchTerms:
      "sandown sandton johannesburg gauteng 2196",
  },
  {
    id: "menlyn-park-search",
    title: "Menlyn Park, Pretoria, 0181",
    subtitle: "Gauteng, South Africa",
    searchTerms:
      "menlyn park pretoria gauteng 0181",
  },
  {
    id: "waterfront-search",
    title: "V&A Waterfront, Cape Town, 8002",
    subtitle: "Western Cape, South Africa",
    searchTerms:
      "v&a waterfront cape town western cape 8002",
  },
];


const unavailableDeliveryAreas = [
  "limpopo rural",
  "rural limpopo",
  "deep rural limpopo",
  "ga-molepo rural",
  "unsupported area",
];

function isUnavailableDeliveryArea(
  query: string,
): boolean {
  const normalizedQuery = query
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  if (!normalizedQuery) {
    return false;
  }

  return unavailableDeliveryAreas.some(
    (area) =>
      normalizedQuery === area ||
      normalizedQuery.includes(area),
  );
}

function MobileLocationSheet({
  open,
  currentLocation,
  onSelectLocation,
  onClose,
}: {
  open: boolean;
  currentLocation: string;
  onSelectLocation: (
    location: string,
  ) => void;
  onClose: () => void;
}) {
  const [query, setQuery] =
    useState("");

  const [newAddressOpen, setNewAddressOpen] =
    useState(false);

  const [newAddress, setNewAddress] =
    useState("");

  const [
    notificationRequested,
    setNotificationRequested,
  ] = useState(false);

  const normalizedQuery = query
    .trim()
    .toLowerCase();

  const isSearching =
    normalizedQuery.length > 0;

  const isUnavailable =
    isUnavailableDeliveryArea(query);

  const searchResults =
    searchableDeliveryAddresses.filter(
      (address) => {
        const searchableValue = [
          address.title,
          address.subtitle,
          address.searchTerms,
        ]
          .join(" ")
          .toLowerCase();

        return searchableValue.includes(
          normalizedQuery,
        );
      },
    );

  function selectLocation(
    location: string,
  ) {
    onSelectLocation(location);

    window.localStorage.setItem(
      "freshdash-mobile-delivery-location",
      location,
    );

    setQuery("");
    setNewAddress("");
    setNewAddressOpen(false);
    setNotificationRequested(false);
    onClose();
  }

  function useCurrentLocation() {
    selectLocation(
      siteConfig.deliveryLocation,
    );
  }

  function saveNewAddress() {
    const normalizedAddress =
      newAddress.trim();

    if (!normalizedAddress) {
      return;
    }

    selectLocation(normalizedAddress);
  }

  function clearSearch() {
    setQuery("");
    setNotificationRequested(false);
  }

  function requestAvailabilityNotification() {
    const requestedArea = query.trim();

    if (!requestedArea) {
      return;
    }

    window.localStorage.setItem(
      "freshdash-availability-notification",
      requestedArea,
    );

    setNotificationRequested(true);
  }

  function tryAnotherAddress() {
    clearSearch();

    window.requestAnimationFrame(() => {
      document
        .getElementById(
          "mobile-location-search",
        )
        ?.focus();
    });
  }

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "fixed inset-0 z-[310] flex items-end lg:hidden",
        "transition-[opacity,visibility] duration-[280ms]",
        "motion-reduce:transition-none",
        open
          ? "visible pointer-events-auto opacity-100"
          : "invisible pointer-events-none opacity-0",
      )}
    >
      <button
        type="button"
        aria-label="Close delivery location"
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-black/50",
          "transition-opacity duration-[280ms] ease-out",
          "motion-reduce:transition-none",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-location-title"
        className={cn(
          "relative z-10 flex max-h-[86dvh] w-full flex-col overflow-hidden",
          "rounded-t-[26px] bg-white",
          "shadow-[0_-20px_60px_rgba(15,23,42,0.22)]",
          "will-change-transform",
          "transition-[transform,opacity] duration-[380ms]",
          "ease-[cubic-bezier(0.22,1,0.36,1)]",
          "motion-reduce:transition-none",
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-[104%] scale-[0.985] opacity-90",
        )}
      >
        <header className="flex shrink-0 items-center justify-between gap-4 px-5 pb-4 pt-6 min-[390px]:px-6 min-[390px]:pb-5 min-[390px]:pt-7">
          <h2
            id="mobile-location-title"
            className="text-[24px] font-extrabold leading-none tracking-[-0.04em] text-[var(--text-primary)] min-[390px]:text-[26px]"
          >
            Delivery Location
          </h2>

          <button
            type="button"
            aria-label="Close delivery location"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-full text-[#718198] outline-none transition active:bg-[#F1F5F2] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)]"
          >
            <X
              className="size-[20px]"
              strokeWidth={2.8}
            />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(22px,env(safe-area-inset-bottom))] min-[390px]:px-6 min-[390px]:pb-[max(26px,env(safe-area-inset-bottom))]">
          {!isSearching && (
            <div className="flex items-start gap-3.5 py-5 min-[390px]:gap-4 min-[390px]:py-6">
              <span className="grid size-6 shrink-0 place-items-center text-[var(--primary-green)]">
                <Check
                  className="size-[21px]"
                  strokeWidth={3}
                />
              </span>

              <div className="min-w-0">
                <p className="text-[11px] font-extrabold uppercase leading-4 tracking-[0.015em] text-[var(--text-primary)] min-[390px]:text-[12px]">
                  Current address
                </p>

                <p className="mt-0.5 break-words text-[16px] font-extrabold leading-5 text-[var(--primary-green)] min-[390px]:text-[17px] min-[390px]:leading-6">
                  {currentLocation}
                </p>
              </div>
            </div>
          )}

          <label
            className={cn(
              "flex min-h-[54px] items-center gap-3 rounded-[11px]",
              "transition-[border-color,background-color,box-shadow] duration-200",
              isUnavailable
                ? "border-b border-[#E7ECEF] bg-white"
                : isSearching
                  ? "border-[1.5px] border-[var(--primary-green)] bg-white px-3 shadow-[0_0_0_3px_rgba(27,122,61,0.06)]"
                  : "border-b border-[#E7ECEF]",
            )}
          >
            <Search
              aria-hidden="true"
              className={cn(
                "size-[21px] shrink-0",
                isSearching
                  ? "text-[var(--primary-green)]"
                  : "text-[#718198]",
              )}
              strokeWidth={2.5}
            />

            <input
              id="mobile-location-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setNotificationRequested(false);
              }}
              placeholder="Search for your address..."
              aria-label="Search for your address"
              autoComplete="street-address"
              className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-[var(--text-primary)] outline-none placeholder:text-[#475569]"
            />

            {query && (
              <button
                type="button"
                aria-label="Clear address search"
                onClick={clearSearch}
                className="grid size-8 shrink-0 place-items-center rounded-full text-[#718198] transition active:bg-[#F1F5F2]"
              >
                <X
                  className="size-[17px]"
                  strokeWidth={2.8}
                />
              </button>
            )}
          </label>

          <button
            type="button"
            onClick={useCurrentLocation}
            className="flex min-h-[60px] w-full items-center gap-3.5 text-left text-[var(--primary-green)] min-[390px]:gap-4 min-[390px]:min-h-[64px]"
          >
            <Navigation
              aria-hidden="true"
              className="size-[23px] shrink-0"
              strokeWidth={2.3}
            />

            <span className="text-[14px] font-extrabold min-[390px]:text-[15px]">
              Use current location
            </span>
          </button>

          {isUnavailable ? (
            <UnavailableLocationState
              notificationRequested={
                notificationRequested
              }
              onNotify={
                requestAvailabilityNotification
              }
              onTryAnother={
                tryAnotherAddress
              }
            />
          ) : isSearching ? (
            <SearchResults
              query={query}
              results={searchResults}
              onSelect={selectLocation}
              onAddAddress={() => {
                setNewAddress(query);
                setNewAddressOpen(true);
              }}
            />
          ) : (
            <RecentAddresses
              addresses={
                recentDeliveryAddresses
              }
              onSelect={selectLocation}
            />
          )}

          {!isSearching &&
            !newAddressOpen && (
              <button
                type="button"
                onClick={() =>
                  setNewAddressOpen(true)
                }
                className="mt-5 flex h-[54px] w-full items-center justify-center rounded-[11px] border-[1.5px] border-[var(--primary-green)] bg-white text-[14px] font-extrabold text-[var(--primary-green)] transition active:bg-[#ECF8F0] min-[390px]:h-[58px] min-[390px]:text-[15px]"
              >
                Add new address
              </button>
            )}

          {newAddressOpen && (
            <NewAddressForm
              value={newAddress}
              onChange={setNewAddress}
              onCancel={() => {
                setNewAddress("");
                setNewAddressOpen(false);
              }}
              onSave={saveNewAddress}
            />
          )}
        </div>
      </section>
    </div>
  );
}


function UnavailableLocationState({
  notificationRequested,
  onNotify,
  onTryAnother,
}: {
  notificationRequested: boolean;
  onNotify: () => void;
  onTryAnother: () => void;
}) {
  return (
    <section
      aria-live="polite"
      className="pt-5"
    >
      <div className="flex gap-3 rounded-[14px] border border-[#F4C84D] bg-[#FFF9E8] px-4 py-4 min-[390px]:gap-4 min-[390px]:px-5 min-[390px]:py-5">
        <AlertTriangle
          aria-hidden="true"
          className="mt-0.5 size-[24px] shrink-0 text-[#B95A08] min-[390px]:size-[26px]"
          strokeWidth={2.25}
        />

        <div className="min-w-0">
          <h3 className="text-[15px] font-extrabold leading-5 text-[#B45309] min-[390px]:text-[16px]">
            Out of Service Area
          </h3>

          <p className="mt-1 text-[13px] font-semibold leading-[18px] text-[#C15D0A] min-[390px]:text-[14px] min-[390px]:leading-5">
            Sorry, we don&apos;t deliver to
            this area yet. We&apos;re
            expanding soon!
          </p>
        </div>
      </div>

      <button
        type="button"
        disabled={notificationRequested}
        onClick={onNotify}
        className={cn(
          "mt-7 flex h-[56px] w-full items-center justify-center rounded-[11px]",
          "text-[14px] font-extrabold text-white transition",
          "min-[390px]:h-[60px] min-[390px]:text-[15px]",
          notificationRequested
            ? "cursor-default bg-[#4B9A62]"
            : "bg-[var(--primary-green)] active:scale-[0.99] active:bg-[var(--primary-green-dark)]",
        )}
      >
        {notificationRequested
          ? "We’ll notify you"
          : "Notify me when available"}
      </button>

      {notificationRequested && (
        <p className="mt-3 text-center text-[12px] font-semibold leading-5 text-[var(--primary-green)]">
          Your availability request has
          been saved on this device.
        </p>
      )}

      <button
        type="button"
        onClick={onTryAnother}
        className="mt-5 flex h-[48px] w-full items-center justify-center rounded-[10px] text-[14px] font-extrabold text-[var(--primary-green)] transition active:bg-[#ECF8F0] min-[390px]:text-[15px]"
      >
        Try another address
      </button>
    </section>
  );
}

function SearchResults({
  query,
  results,
  onSelect,
  onAddAddress,
}: {
  query: string;
  results: DeliveryAddressOption[];
  onSelect: (location: string) => void;
  onAddAddress: () => void;
}) {
  return (
    <section
      aria-live="polite"
      className="pt-1"
    >
      <h3 className="text-[11px] font-extrabold uppercase tracking-[0.025em] text-[var(--text-primary)] min-[390px]:text-[12px]">
        Search results
      </h3>

      {results.length > 0 ? (
        <div className="mt-3">
          {results.map((address) => (
            <LocationResultButton
              key={address.id}
              address={address}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : (
        <div className="py-7 text-center">
          <MapPin
            aria-hidden="true"
            className="mx-auto size-8 text-[#94A3B8]"
          />

          <p className="mt-3 text-[15px] font-extrabold text-[var(--text-primary)]">
            No addresses found
          </p>

          <p className="mx-auto mt-1 max-w-[270px] text-[13px] leading-5 text-[#718198]">
            We could not find a match for
            “{query.trim()}”.
          </p>

          <button
            type="button"
            onClick={onAddAddress}
            className="mt-5 h-[46px] rounded-full border border-[var(--primary-green)] px-5 text-[13px] font-extrabold text-[var(--primary-green)]"
          >
            Add this address manually
          </button>
        </div>
      )}
    </section>
  );
}

function RecentAddresses({
  addresses,
  onSelect,
}: {
  addresses: DeliveryAddressOption[];
  onSelect: (location: string) => void;
}) {
  return (
    <section className="pt-1">
      <h3 className="text-[11px] font-extrabold uppercase tracking-[0.025em] text-[var(--text-primary)] min-[390px]:text-[12px]">
        Recent addresses
      </h3>

      <div className="mt-3">
        {addresses.map((address) => (
          <LocationResultButton
            key={address.id}
            address={address}
            showSubtitle={false}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

function LocationResultButton({
  address,
  showSubtitle = true,
  onSelect,
}: {
  address: DeliveryAddressOption;
  showSubtitle?: boolean;
  onSelect: (location: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        onSelect(address.title)
      }
      className="group flex min-h-[64px] w-full items-start gap-3.5 rounded-[10px] px-1 py-2 text-left outline-none transition active:bg-[#ECF8F0] focus-visible:ring-2 focus-visible:ring-[var(--primary-green)] min-[390px]:min-h-[72px] min-[390px]:gap-4"
    >
      <MapPin
        aria-hidden="true"
        className="mt-0.5 size-[21px] shrink-0 text-[var(--primary-green)] min-[390px]:size-[22px]"
        strokeWidth={2.5}
      />

      <span className="min-w-0 flex-1">
        <span className="block break-words text-[14px] font-extrabold leading-[18px] text-[var(--text-primary)] group-active:text-[var(--primary-green)] min-[390px]:text-[15px] min-[390px]:leading-5">
          {address.title}
        </span>

        {showSubtitle && (
          <span className="mt-0.5 block text-[11px] font-medium leading-4 text-[#475569] min-[390px]:text-[12px]">
            {address.subtitle}
          </span>
        )}
      </span>
    </button>
  );
}

function NewAddressForm({
  value,
  onChange,
  onCancel,
  onSave,
}: {
  value: string;
  onChange: (value: string) => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <div className="mt-5 rounded-[14px] border border-[#DCE5E9] bg-[#F8FAF9] p-4">
      <label
        htmlFor="mobile-new-delivery-address"
        className="text-[11px] font-extrabold uppercase tracking-[0.03em] text-[#718198]"
      >
        New delivery address
      </label>

      <input
        id="mobile-new-delivery-address"
        type="text"
        value={value}
        autoFocus
        onChange={(event) =>
          onChange(event.target.value)
        }
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            onSave();
          }
        }}
        placeholder="Suburb, town or postal code"
        className="mt-3 h-[48px] w-full rounded-[10px] border border-[#CAD6DE] bg-white px-4 text-[14px] font-semibold outline-none focus:border-[var(--primary-green)] focus:ring-2 focus:ring-[#DDF2E4]"
      />

      <div className="mt-3 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-[46px] rounded-[10px] border border-[#CAD6DE] bg-white text-[13px] font-bold text-[#64748B]"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={!value.trim()}
          onClick={onSave}
          className="h-[46px] rounded-[10px] bg-[var(--primary-green)] text-[13px] font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-45"
        >
          Save address
        </button>
      </div>
    </div>
  );
}
