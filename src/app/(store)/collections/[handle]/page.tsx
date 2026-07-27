import { notFound } from "next/navigation";

import { FreshProduceCollectionDesktop } from "@/features/catalog/components/fresh-produce-collection-desktop";
import { FreshProduceCollectionPage } from "@/features/catalog/components/fresh-produce-collection-page";

type CollectionRouteProps = {
  params: Promise<{
    handle: string;
  }>;
};

export default async function CollectionRoute({
  params,
}: CollectionRouteProps) {
  const { handle } = await params;

  if (handle !== "fresh-fruit-vegetables") {
    notFound();
  }

  return (
    <>
      <div className="lg:hidden">
        <FreshProduceCollectionPage />
      </div>

      <div className="hidden lg:block">
        <FreshProduceCollectionDesktop />
      </div>
    </>
  );
}
