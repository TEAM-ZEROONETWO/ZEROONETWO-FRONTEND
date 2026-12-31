import Link from "next/link";

import { SubHeader } from "@/features/demo/components/header";
import { Photo } from "@/features/demo/components/photo";
import { Screen } from "@/features/demo/components/screen";
import {
  REVIEW_BOARDS,
  REVIEW_KINDS,
  type ReviewKind,
} from "@/features/demo/data/neighbor-reviews";

export function NeighborReviewListScreen({ kind }: { kind: ReviewKind }) {
  return (
    <Screen
      header={
        <>
          <SubHeader title="이웃 리뷰" />
          <nav
            aria-label="이웃 리뷰 메뉴"
            className="flex h-11 shrink-0 gap-[23px] border-b border-demo-line bg-white px-4"
          >
            {REVIEW_KINDS.map((other) => (
              <Link
                key={other}
                href={`/reviews/${other}`}
                replace
                aria-current={other === kind ? "page" : undefined}
                className={`-mb-px flex items-center border-b-2 ${other === kind ? "border-demo-title text-title" : "border-transparent text-body text-demo-caption"}`}
              >
                {REVIEW_BOARDS[other].tab}
              </Link>
            ))}
          </nav>
        </>
      }
    >
      <ul className="flex flex-col gap-8 px-4 pt-5 pb-12">
        {REVIEW_BOARDS[kind].reviews.map((review) => (
          <li key={review.id}>
            <Link href={`/reviews/${kind}/${review.id}`} className="block">
              <Photo
                src={review.photo}
                alt=""
                width={480}
                height={300}
                className="h-[210px] w-full rounded-lg"
              />
              <p className="pt-3 text-body font-medium">{review.text}</p>
              <p className="pt-1 text-caption text-demo-caption">
                {review.place} · {review.date}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
