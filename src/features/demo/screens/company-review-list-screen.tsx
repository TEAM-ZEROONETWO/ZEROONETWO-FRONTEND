import { CompanyReviewItem } from "@/features/demo/components/company-review";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { Screen } from "@/features/demo/components/screen";
import type { Company } from "@/features/demo/data/companies";
import { COMPANY_REVIEWS } from "@/features/demo/data/company-detail";

export function CompanyReviewListScreen({ company }: { company: Company }) {
  return (
    <Screen
      header={<SubHeader title={`${company.name} 리뷰`} backHref={`/companies/${company.id}`} />}
    >
      <p className="flex items-center gap-1.5 px-4 pt-3 pb-2">
        <Icon name="star" size={28} className="text-demo-star" />
        <strong className="text-headline">{company.rating}</strong>
        <span className="text-body text-demo-caption">({company.reviewCount})</span>
      </p>
      <ul className="px-4 pb-12">
        {COMPANY_REVIEWS.map((review) => (
          <li key={review.author} className="border-b border-demo-line pb-5 last:border-b-0">
            <CompanyReviewItem review={review} />
          </li>
        ))}
      </ul>
    </Screen>
  );
}
