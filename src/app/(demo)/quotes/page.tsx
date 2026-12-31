import type { Metadata } from "next";

import { QuotesScreen } from "@/features/demo/screens/quotes-screen";

export const metadata: Metadata = { title: "받은 견적" };

export default function Page() {
  return <QuotesScreen />;
}
