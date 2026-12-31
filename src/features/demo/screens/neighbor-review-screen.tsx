import { SubHeader } from "@/features/demo/components/header";
import { NeighborReviewShelf } from "@/features/demo/components/neighbor-review-shelf";
import { Photo } from "@/features/demo/components/photo";
import { Divider, Screen } from "@/features/demo/components/screen";
import {
  type NeighborReview,
  REVIEW_BOARDS,
  type ReviewKind,
} from "@/features/demo/data/neighbor-reviews";

interface NeighborReviewScreenProps {
  kind: ReviewKind;
  review: NeighborReview;
}

export function NeighborReviewScreen({ kind, review }: NeighborReviewScreenProps) {
  return (
    <Screen header={<SubHeader title={REVIEW_BOARDS[kind].tab} backHref={`/reviews/${kind}`} />}>
      <Photo src={review.photo} alt="" width={480} height={400} className="h-[320px] w-full" />
      <article className="flex flex-col gap-3 px-4 pt-5 pb-8">
        <p className="text-caption text-demo-caption">
          {review.place} · {review.date}
        </p>
        <h2 className="text-title-lg">{review.text}</h2>
        <p className="text-body text-demo-description">{review.more}</p>
      </article>
      <Divider />
      <NeighborReviewShelf kind={kind} title="다른 이웃의 이야기" excludedId={review.id} />
    </Screen>
  );
}
