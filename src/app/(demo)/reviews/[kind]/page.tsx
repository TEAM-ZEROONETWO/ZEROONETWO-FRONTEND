import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isReviewKind, REVIEW_KINDS } from "@/features/demo/data/neighbor-reviews";
import { NeighborReviewListScreen } from "@/features/demo/screens/neighbor-review-list-screen";

export const metadata: Metadata = { title: "이웃 리뷰" };

// 빌드할 때 모두 만들어 두는 화면이라 기다리는 동안 보여 줄 화면이 필요 없다.
export const instant = false;

export function generateStaticParams() {
  return REVIEW_KINDS.map((kind) => ({ kind }));
}

export default async function Page({ params }: PageProps<"/reviews/[kind]">) {
  const { kind } = await params;
  if (!isReviewKind(kind)) notFound();

  return <NeighborReviewListScreen kind={kind} />;
}
