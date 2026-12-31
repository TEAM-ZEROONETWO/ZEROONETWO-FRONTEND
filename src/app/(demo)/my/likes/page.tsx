import type { Metadata } from "next";

import { LikesScreen } from "@/features/demo/screens/likes-screen";

export const metadata: Metadata = { title: "찜한 업체" };

export default function Page() {
  return <LikesScreen />;
}
