import type { Metadata } from "next";

import { CouponsScreen } from "@/features/demo/screens/coupons-screen";

export const metadata: Metadata = { title: "쿠폰함" };

export default function Page() {
  return <CouponsScreen />;
}
