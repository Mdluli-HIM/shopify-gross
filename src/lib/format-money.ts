import type { Money } from "@/types/commerce";

export function formatMoney(money: Money): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: money.currencyCode,
    minimumFractionDigits: 2,
  }).format(money.amount);
}
