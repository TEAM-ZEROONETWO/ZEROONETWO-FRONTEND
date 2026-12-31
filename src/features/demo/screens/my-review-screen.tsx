"use client";

import { ButtonLink } from "@/features/demo/components/button";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { Screen } from "@/features/demo/components/screen";
import { COMPANIES } from "@/features/demo/data/companies";
import { useDemoStore } from "@/features/demo/stores/demo-store";

const [company] = COMPANIES;

export function MyReviewScreen() {
  const review = useDemoStore((state) => state.myReview);

  return (
    <Screen
      header={<SubHeader title="작성한 리뷰" backHref="/my" />}
      mainClassName="bg-demo-surface p-4"
    >
      {review ? (
        <article className="flex flex-col gap-2.5 rounded-xl bg-white px-4 py-4.5">
          <div className="flex items-center justify-between">
            <h2 className="text-title">{company.name}</h2>
            <p className="flex items-center gap-1 text-body font-medium">
              <Icon name="star" size={16} className="text-demo-star" />
              {review.rating}.0
            </p>
          </div>
          <p className="text-caption text-demo-caption">12월 15일 (화) · 포장이사</p>
          {review.text && <p className="text-body whitespace-pre-line">{review.text}</p>}
          {review.keywords.length > 0 && (
            <ul className="flex flex-wrap gap-1 text-caption font-medium text-demo-primary">
              {review.keywords.map((keyword) => (
                <li key={keyword} className="rounded-demo-xs bg-demo-primary-soft px-1.5 py-0.5">
                  {keyword}
                </li>
              ))}
            </ul>
          )}
        </article>
      ) : (
        <div className="flex flex-col items-center gap-6 pt-50">
          <p className="text-body">아직 작성한 리뷰가 없어요</p>
          <ButtonLink size="sm" href="/move/review" className="px-7">
            리뷰 쓰기
          </ButtonLink>
        </div>
      )}
    </Screen>
  );
}
