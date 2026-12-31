import Link from "next/link";

import { REVIEW_BOARDS, type ReviewKind } from "@/features/demo/data/neighbor-reviews";

import { HorizontalScroll } from "./horizontal-scroll";
import { Icon } from "./icon";
import { Photo } from "./photo";

interface NeighborReviewShelfProps {
  kind: ReviewKind;
  title?: string;
  /** 지금 보고 있어서 목록에서 뺄 리뷰 */
  excludedId?: string;
}

export function NeighborReviewShelf({ kind, title, excludedId }: NeighborReviewShelfProps) {
  const board = REVIEW_BOARDS[kind];

  return (
    <section className="flex flex-col gap-4 pt-7 pb-10">
      <div className="flex items-center justify-between pr-3.5 pl-4">
        <h2 className="text-title">{title ?? board.title}</h2>
        <Link
          href={`/reviews/${kind}`}
          aria-label={`${board.title} 보러 가기`}
          className="flex items-center gap-px text-caption text-demo-caption"
        >
          보러 가기
          <Icon name="next" size={18} />
        </Link>
      </div>
      <HorizontalScroll>
        <ul className="flex w-max gap-2 px-4">
          {board.reviews
            .filter((review) => review.id !== excludedId)
            .map((review) => (
              <li key={review.id} className="w-[153px]">
                <Link href={`/reviews/${kind}/${review.id}`} className="block">
                  <Photo
                    src={review.photo}
                    alt=""
                    width={191}
                    height={191}
                    className="h-[191px] w-full rounded-lg"
                  />
                  <div className="flex flex-col gap-[3px] px-1 pt-2.5 text-caption">
                    <p className="line-clamp-2">{review.text}</p>
                    <p className="truncate text-demo-caption">{review.place}</p>
                  </div>
                </Link>
              </li>
            ))}
        </ul>
      </HorizontalScroll>
    </section>
  );
}
