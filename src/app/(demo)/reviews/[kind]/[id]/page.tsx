import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  findNeighborReview,
  isReviewKind,
  REVIEW_BOARDS,
  REVIEW_KINDS,
} from "@/features/demo/data/neighbor-reviews";
import { NeighborReviewScreen } from "@/features/demo/screens/neighbor-review-screen";

export const metadata: Metadata = { title: "이웃 리뷰" };

// 빌드할 때 모두 만들어 두는 화면이라 기다리는 동안 보여 줄 화면이 필요 없다.
export const instant = false;

export function generateStaticParams() {
  return REVIEW_KINDS.flatMap((kind) =>
    REVIEW_BOARDS[kind].reviews.map(({ id }) => ({ kind, id })),
  );
}

export default async function Page({ params }: PageProps<"/reviews/[kind]/[id]">) {
  const { kind, id } = await params;
  const review = isReviewKind(kind) ? findNeighborReview(kind, id) : undefined;
  if (!isReviewKind(kind) || !review) notFound();

  return <NeighborReviewScreen kind={kind} review={review} />;
}
