import {
  bakeryProducts,
  dairyProducts,
  freshProducts,
  meatProducts,
  promotionalBanners,
} from "@/features/home/data/home-data";
import { DesktopHeader } from "@/features/navigation/components/desktop-header";
import { MobileBottomNavigation } from "@/features/navigation/components/mobile-bottom-navigation";
import { MobileHeader } from "@/features/navigation/components/mobile-header";

import { ProductSection } from "./product-section";
import { PromotionalBanner } from "./promotional-banner";
import { QuickShops } from "./quick-shops";
import { RecipeHero } from "./recipe-hero";
import { ServiceHighlights } from "./service-highlights";
import { SiteFooter } from "./site-footer";

export function FreshDashHomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white pb-[82px] lg:pb-0">
      <MobileHeader />
      <DesktopHeader />

      <QuickShops />
      <RecipeHero />

      <ProductSection
        title="Fresh Items"
        products={freshProducts}
        showFilters
        tone="surface"
        viewAllHref="/collections/fresh-fruit-vegetables"
      />

      <ServiceHighlights />

      <PromotionalBanner banner={promotionalBanners[0]} />

      <ProductSection title="Dairy & Eggs" products={dairyProducts} />

      <PromotionalBanner banner={promotionalBanners[1]} />

      <ProductSection title="Bakery" products={bakeryProducts} />

      <PromotionalBanner banner={promotionalBanners[2]} />

      <ProductSection title="Meat & Poultry" products={meatProducts} />

      <SiteFooter />
      <MobileBottomNavigation />
    </div>
  );
}
