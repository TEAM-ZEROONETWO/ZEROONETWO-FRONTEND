import type { Metadata } from "next";

import { ReviewWriteScreen } from "@/features/demo/screens/review-write-screen";

export const metadata: Metadata = { title: "리뷰 쓰기" };

export default function Page() {
  return <ReviewWriteScreen />;
}
