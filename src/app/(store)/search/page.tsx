import { SearchPageClient } from "./search-page-client";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string | string[];
  }>;
};

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const params = await searchParams;

  const initialQuery =
    Array.isArray(params.q)
      ? params.q[0] ?? ""
      : params.q ?? "";

  return (
    <SearchPageClient
      initialQuery={initialQuery}
    />
  );
}
