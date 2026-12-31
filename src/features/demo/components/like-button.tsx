"use client";

import { useDemoStore } from "@/features/demo/stores/demo-store";

import { Icon } from "./icon";

export function LikeButton({ companyId }: { companyId: string }) {
  const isLiked = useDemoStore((state) => state.likedCompanyIds.includes(companyId));
  const toggleLiked = useDemoStore((state) => state.toggleLiked);

  return (
    <button
      type="button"
      aria-label="찜하기"
      aria-pressed={isLiked}
      onClick={() => toggleLiked(companyId)}
      className="cursor-pointer transition-transform duration-200 active:scale-75"
    >
      <Icon name="heart" className={isLiked ? "text-demo-primary [&_path]:fill-current" : ""} />
    </button>
  );
}
