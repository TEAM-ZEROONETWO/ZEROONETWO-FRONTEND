"use client";

import { useDemoStore } from "@/features/demo/stores/demo-store";

import { ButtonLink } from "./button";

export function ReviewLink() {
  const hasReview = useDemoStore((state) => state.myReview !== null);

  return (
    <ButtonLink variant="outline" href={hasReview ? "/my/reviews" : "/move/review"}>
      {hasReview ? "내 리뷰 보기" : "리뷰 쓰기"}
    </ButtonLink>
  );
}
