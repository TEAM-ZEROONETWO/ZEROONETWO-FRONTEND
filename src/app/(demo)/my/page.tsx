import type { Metadata } from "next";

import { MyScreen } from "@/features/demo/screens/my-screen";

export const metadata: Metadata = { title: "마이페이지" };

export default function Page() {
  return <MyScreen />;
}
