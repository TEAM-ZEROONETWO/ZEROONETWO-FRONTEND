import type { Metadata } from "next";

import { RequestScreen } from "@/features/demo/screens/request-screen";

export const metadata: Metadata = { title: "견적 신청" };

export default function Page() {
  return <RequestScreen />;
}
