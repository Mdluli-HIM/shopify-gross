import {
  Leaf,
  ShoppingBag,
} from "lucide-react";

import { cn } from "@/lib/cn";

type BrandLogoProps = {
  compact?: boolean;
  inverse?: boolean;
  icon?: "bag" | "leaf";
  variant?: "default" | "desktop" | "mobile";
  className?: string;
};

export function BrandLogo({
  compact = false,
  inverse = false,
  icon = "bag",
  variant = "default",
  className,
}: BrandLogoProps) {
  const Icon =
    icon === "leaf" ? Leaf : ShoppingBag;

  const isDesktop = variant === "desktop";
  const isMobile = variant === "mobile";
  const useStandaloneLeaf =
    icon === "leaf" && isMobile;

  return (
    <div
      className={cn(
        "flex shrink-0 items-center",
        isDesktop && "gap-3",
        isMobile && "gap-2",
        variant === "default" && "gap-2",
        className,
      )}
    >
      {useStandaloneLeaf ? (
        <Icon
          aria-hidden="true"
          className="size-[34px] shrink-0 text-[var(--primary-green)]"
          strokeWidth={2.5}
        />
      ) : (
        <span
          className={cn(
            "grid shrink-0 place-items-center border",
            isDesktop &&
              "size-[42px] rounded-[11px]",
            variant === "default" &&
              "size-8 rounded-lg",
            inverse
              ? "border-white/20 bg-white/10 text-white"
              : "border-[#D9E9DE] bg-[var(--primary-green)] text-white",
          )}
        >
          <Icon
            aria-hidden="true"
            className={cn(
              isDesktop
                ? "size-[21px]"
                : "size-4",
            )}
            strokeWidth={2.5}
          />
        </span>
      )}

      {!compact && (
        <span
          className={cn(
            "font-extrabold tracking-[-0.04em]",
            isDesktop &&
              "text-[25px] leading-none",
            isMobile &&
              "text-[26px] leading-none",
            variant === "default" &&
              "text-[18px]",
            inverse
              ? "text-white"
              : "text-[var(--primary-green)]",
          )}
        >
          FreshDash
        </span>
      )}
    </div>
  );
}
