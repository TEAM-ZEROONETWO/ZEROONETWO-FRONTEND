import type { Metadata } from "next";

import { HomeScreen } from "@/features/demo/screens/home-screen";

export const metadata: Metadata = { title: "홈" };

export default function Page() {
  return <HomeScreen />;
}
