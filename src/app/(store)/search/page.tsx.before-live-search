import { FreshDashSearchPage } from "@/features/search/components/freshdash-search-page";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string | string[];
  }>;
};

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const resolvedSearchParams = await searchParams;
  const rawQuery = resolvedSearchParams.q;

  const query = Array.isArray(rawQuery)
    ? rawQuery[0] ?? ""
    : rawQuery ?? "";

  return (
    <FreshDashSearchPage
      initialQuery={query.trim()}
    />
  );
}
