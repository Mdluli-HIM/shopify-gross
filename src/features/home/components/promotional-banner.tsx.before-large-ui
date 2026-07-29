import Image from "next/image";

import type { PromotionalBanner as PromotionalBannerType } from "@/features/home/types";
import { cn } from "@/lib/cn";

type PromotionalBannerProps = {
  banner: PromotionalBannerType;
};

const imagePositions: Record<string, string> = {
  "price-drops": "center center",
  "buy-three": "58% center",
  "free-delivery": "60% center",
};

export function PromotionalBanner({ banner }: PromotionalBannerProps) {
  return (
    <section className="px-3 py-2 sm:px-5 lg:px-0 lg:py-0">
      <div className="relative mx-auto min-h-[220px] w-full max-w-[1320px] overflow-hidden rounded-[18px] lg:min-h-[270px] lg:rounded-[20px]">
        {/* Full-bleed image */}
        <Image
          src={banner.image}
          alt=""
          fill
          quality={95}
          sizes="(max-width: 1023px) calc(100vw - 24px), 1320px"
          className="object-cover"
          style={{
            objectPosition: imagePositions[banner.id] ?? "center center",
          }}
        />

        {/* Dark overlay across the complete image */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Stronger left-side overlay for readable text */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/5" />

        {/* Content */}
        <div className="relative z-10 flex min-h-[220px] items-center px-5 py-6 text-white sm:px-7 lg:min-h-[270px] lg:px-12 lg:py-10">
          <div className="max-w-[250px] sm:max-w-[320px] lg:max-w-[520px]">
            <span
              className={cn(
                "inline-flex rounded-[5px] px-3 py-2 text-[9px] font-extrabold uppercase leading-none",
                "lg:px-4 lg:py-2.5 lg:text-[11px]",
                banner.id === "buy-three"
                  ? "bg-[var(--accent-red)] text-[#111111]"
                  : "bg-[var(--accent-yellow)] text-[#111111]",
              )}
            >
              {banner.eyebrow}
            </span>

            <h2 className="mt-4 text-[27px] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] sm:text-[31px] lg:mt-6 lg:max-w-[620px] lg:text-[48px]">
              {banner.title}
            </h2>

            <p className="mt-4 max-w-[280px] text-[13px] font-medium leading-[19px] text-white/95 sm:max-w-[350px] lg:max-w-[560px] lg:text-[17px] lg:leading-7">
              {banner.description}
            </p>

            <button
              type="button"
              className={cn(
                "mt-5 min-h-[46px] rounded-full px-7 text-[14px] font-bold transition-transform hover:scale-[1.02] active:scale-[0.98]",
                "lg:mt-7 lg:min-h-[50px] lg:px-9 lg:text-[15px]",
                banner.actionStyle === "yellow"
                  ? "bg-[var(--accent-yellow)] text-[#111111]"
                  : "bg-white text-[var(--primary-green-deep)]",
              )}
            >
              {banner.action}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
