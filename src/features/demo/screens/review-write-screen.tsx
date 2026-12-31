"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/features/demo/components/button";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { Photo } from "@/features/demo/components/photo";
import { FixedFooter, Screen } from "@/features/demo/components/screen";
import { COMPANIES } from "@/features/demo/data/companies";
import { REVIEW_KEYWORDS } from "@/features/demo/data/company-detail";
import { useDemoStore } from "@/features/demo/stores/demo-store";

const RATINGS = [1, 2, 3, 4, 5];
const [company] = COMPANIES;

export function ReviewWriteScreen() {
  const router = useRouter();
  const submitReview = useDemoStore((state) => state.submitReview);
  const [rating, setRating] = useState(0);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [text, setText] = useState("");

  return (
    <Screen
      header={<SubHeader title="리뷰 쓰기" backHref="/move" />}
      footer={
        <FixedFooter>
          <Button
            disabled={rating === 0}
            onClick={() => {
              submitReview({ rating, keywords, text: text.trim() });
              router.replace("/my/reviews");
            }}
          >
            등록하기
          </Button>
        </FixedFooter>
      }
    >
      <section className="flex flex-col items-center gap-1 px-4 pt-6 pb-8">
        <Photo src={company.photo} alt="" width={72} height={72} className="size-18 rounded-full" />
        <h2 className="pt-3 text-title-lg">{company.name}와의 이사는 어땠나요?</h2>
        <p className="text-caption text-demo-caption">12월 15일 (화) · 포장이사</p>
        <div role="group" aria-label="별점" className="flex gap-1.5 pt-4">
          {RATINGS.map((value) => (
            <button
              key={value}
              type="button"
              aria-label={`${value}점`}
              aria-pressed={value === rating}
              onClick={() => setRating(value)}
              className="cursor-pointer transition-transform duration-200 active:scale-75"
            >
              <Icon
                name="star"
                size={38}
                className={`transition-colors ${value <= rating ? "text-demo-star" : "text-demo-line"}`}
              />
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3 px-4 pb-7">
        <h3 className="text-title">어떤 점이 좋았나요?</h3>
        <ul className="flex flex-wrap gap-2">
          {REVIEW_KEYWORDS.map(({ text: keyword }) => {
            const isSelected = keywords.includes(keyword);
            return (
              <li key={keyword}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setKeywords((prev) =>
                      isSelected ? prev.filter((other) => other !== keyword) : [...prev, keyword],
                    )
                  }
                  className={`cursor-pointer rounded-full border px-3.5 py-2 text-caption font-medium ${isSelected ? "border-demo-primary bg-demo-primary-soft text-demo-primary" : "border-demo-line text-demo-description"}`}
                >
                  {keyword}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <label className="flex flex-col gap-3 px-4 pb-8">
        <span className="text-title">자세한 이야기</span>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="이웃에게 도움이 될 이야기를 남겨 주세요 (선택)"
          rows={5}
          className="resize-none rounded-md border border-demo-line-strong p-4 text-body outline-none placeholder:text-demo-caption focus:border-demo-primary"
        />
      </label>
    </Screen>
  );
}
