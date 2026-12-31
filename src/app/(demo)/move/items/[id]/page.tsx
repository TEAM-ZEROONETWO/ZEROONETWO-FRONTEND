import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MOVING_ITEMS } from "@/features/demo/data/items";
import { ItemDetailScreen } from "@/features/demo/screens/item-detail-screen";

export const metadata: Metadata = { title: "짐 상세" };

export function generateStaticParams() {
  return MOVING_ITEMS.map(({ id }) => ({ id }));
}

export default async function Page({ params }: PageProps<"/move/items/[id]">) {
  const { id } = await params;
  const item = MOVING_ITEMS.find((movingItem) => movingItem.id === id);
  if (!item) notFound();

  return <ItemDetailScreen item={item} />;
}
