import type { Metadata } from "next";

import { ItemListScreen } from "@/features/demo/screens/item-list-screen";

export const metadata: Metadata = { title: "내 짐 목록" };

export default function Page() {
  return <ItemListScreen />;
}
