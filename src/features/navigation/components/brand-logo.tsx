import { ShoppingBag } from "lucide-react";

import { cn } from "@/lib/cn";

type BrandLogoProps = {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
};

export function BrandLogo({
  compact = false,
  inverse = false,
  className,
}: BrandLogoProps) {
  return (
    <div className={cn("flex shrink-0 items-center gap-2", className)}>
      <span
        className={cn(
          "grid size-8 place-items-center rounded-lg border",
          inverse
            ? "border-white/20 bg-white/10 text-white"
            : "border-green-100 bg-green-50 text-[var(--primary-green)]",
        )}
      >
        <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={2.5} />
      </span>

      {!compact && (
        <span
          className={cn(
            "text-[18px] font-extrabold tracking-[-0.03em]",
            inverse ? "text-white" : "text-[var(--text-primary)]",
          )}
        >
          FreshDash
        </span>
      )}
    </div>
  );
}
