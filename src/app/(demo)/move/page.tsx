import type { Metadata } from "next";

import { MoveScreen } from "@/features/demo/screens/move-screen";

export const metadata: Metadata = { title: "내 이사" };

export default function Page() {
  return <MoveScreen />;
}
