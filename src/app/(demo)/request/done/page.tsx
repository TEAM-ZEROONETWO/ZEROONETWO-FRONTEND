import type { Metadata } from "next";

import { RequestDoneScreen } from "@/features/demo/screens/request-done-screen";

export const metadata: Metadata = { title: "신청 완료" };

export default function Page() {
  return <RequestDoneScreen />;
}
