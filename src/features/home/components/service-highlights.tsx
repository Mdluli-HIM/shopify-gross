import {
  Leaf,
  Truck,
} from "lucide-react";

export function ServiceHighlights() {
  return (
    <section className="hidden bg-[var(--bg-surface)] pb-6 lg:block">
      <div className="mx-auto grid max-w-[1480px] grid-cols-2 gap-5 px-8">
        <article className="flex min-h-[104px] items-center justify-between overflow-hidden rounded-2xl bg-[#FFF1E8] px-6">
          <div>
            <p className="flex items-center gap-2 text-[12px] font-extrabold text-[#A74C1B]">
              <Leaf
                aria-hidden="true"
                className="size-4"
              />

              Organic Picks
            </p>

            <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
              Locally sourced and freshly harvested.
            </p>

            <button
              type="button"
              className="mt-3 rounded-full bg-white px-4 py-2 text-[10px] font-bold text-[#A74C1B]"
            >
              Shop Now
            </button>
          </div>

          <div className="grid size-[72px] place-items-center rounded-full bg-white/75 text-[#A74C1B]">
            <Leaf
              aria-hidden="true"
              className="size-8"
              strokeWidth={1.8}
            />
          </div>
        </article>

        <article className="flex min-h-[104px] items-center justify-between overflow-hidden rounded-2xl bg-[#EAF9EC] px-6">
          <div>
            <p className="flex items-center gap-2 text-[12px] font-extrabold text-[var(--primary-green)]">
              <Truck
                aria-hidden="true"
                className="size-4"
              />

              Free Delivery
            </p>

            <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
              Available on qualifying orders today.
            </p>

            <button
              type="button"
              className="mt-3 rounded-full bg-white px-4 py-2 text-[10px] font-bold text-[var(--primary-green)]"
            >
              Claim Offer
            </button>
          </div>

          <div className="grid size-[72px] place-items-center rounded-full bg-white/75 text-[var(--primary-green)]">
            <Truck
              aria-hidden="true"
              className="size-8"
              strokeWidth={1.8}
            />
          </div>
        </article>
      </div>
    </section>
  );
}
