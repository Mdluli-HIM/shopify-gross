import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-5 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Shopify grocery case study
        </p>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
          {siteConfig.name}
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-neutral-600">
          The project foundation is ready. The final homepage will be developed
          after its mobile and desktop designs are completed in Figma.
        </p>

        <div className="mt-8 rounded-2xl bg-neutral-100 px-5 py-4 text-sm text-neutral-600">
          Sprint 1: Mobile and desktop homepage design
        </div>
      </section>
    </main>
  );
}
