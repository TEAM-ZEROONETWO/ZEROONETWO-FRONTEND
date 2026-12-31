import type { CompanyReview } from "@/features/demo/data/company-detail";

import { Icon } from "./icon";
import { PhotoStrip } from "./photo-strip";

export function CompanyReviewItem({ review }: { review: CompanyReview }) {
  return (
    <article className="flex flex-col gap-2 pt-4">
      <p className="flex items-center gap-1.5">
        <span className="text-body font-medium">{review.author}</span>
        <Icon name="star" size={14} className="text-demo-star" />
        <span className="text-caption font-medium">{review.rating}</span>
        <span className="text-caption text-demo-caption">{review.info}</span>
      </p>
      <p className="text-body">{review.text}</p>
      {review.photos.length > 0 && <PhotoStrip photos={review.photos} photoClassName="size-22" />}
    </article>
  );
}
