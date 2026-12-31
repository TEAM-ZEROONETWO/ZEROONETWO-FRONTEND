import type { Metadata } from "next";

import { MyReviewScreen } from "@/features/demo/screens/my-review-screen";

export const metadata: Metadata = { title: "작성한 리뷰" };

export default function Page() {
  return <MyReviewScreen />;
}
