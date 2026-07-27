import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function RecipeHero() {
  return (
    <section className="bg-white pb-4 lg:pb-0">
      <div className="relative mx-3 min-h-[220px] overflow-hidden rounded-[20px] bg-[#D96D05] sm:mx-5 lg:mx-0 lg:min-h-[320px] lg:rounded-none">
        <div className="absolute inset-0 lg:left-1/2">
          <Image
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1600&q=90"
            alt="Chef preparing a fresh dinner"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/15 lg:hidden" />

        <div className="relative z-10 mx-auto flex min-h-[220px] max-w-[1320px] items-end px-5 py-6 text-white sm:px-7 lg:min-h-[320px] lg:items-center lg:px-8">
          <div className="max-w-[330px] lg:max-w-[560px]">
            <p className="mb-2 hidden text-[11px] font-bold text-white/80 lg:block">
              Featured Collection
            </p>

            <h1 className="max-w-[290px] text-[28px] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-[32px] lg:max-w-[500px] lg:text-[52px]">
              <span className="lg:hidden">Fresh recipes weekly</span>
              <span className="hidden lg:inline">Dinner done better</span>
            </h1>

            <p className="mt-3 max-w-[360px] text-[12px] font-semibold leading-5 text-white/85 lg:text-[14px]">
              Fresh ingredients and inspired recipes for your best meals yet.
            </p>

            <button
              type="button"
              className="mt-4 flex h-10 items-center gap-2 rounded-full bg-white px-5 text-[12px] font-bold text-[var(--primary-green-deep)]"
            >
              Let&apos;s cook
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="absolute right-4 top-4 z-20 grid size-[54px] place-items-center rounded-full bg-[var(--primary-green)] px-2 text-center text-[8px] font-bold leading-[10px] text-white lg:right-8 lg:top-8 lg:size-[66px] lg:text-[9px]">
          new recipes added weekly
        </div>
      </div>
    </section>
  );
}
