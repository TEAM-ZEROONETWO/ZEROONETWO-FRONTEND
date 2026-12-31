import { CompanyActions } from "@/features/demo/components/company-actions";
import { PaymentTags } from "@/features/demo/components/company-summary";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { Photo } from "@/features/demo/components/photo";
import { Divider, Screen } from "@/features/demo/components/screen";
import type { Company } from "@/features/demo/data/companies";
import {
  COMPANY_DOCUMENTS,
  COMPANY_FACTS,
  COMPANY_INTRO,
  COMPANY_PHOTOS,
  COMPANY_PRICES,
  COMPANY_REVIEWS,
  COMPANY_SERVICES,
  REVIEW_KEYWORDS,
} from "@/features/demo/data/company-detail";

export function CompanyScreen({ company }: { company: Company }) {
  const tabs = [
    { label: "업체 정보", href: "#info" },
    { label: "활동 사진", href: "#photos" },
    { label: "예상 견적", href: "#prices" },
    { label: `리뷰 ${company.reviewCount}`, href: "#reviews" },
    { label: "질문/답변" },
  ];

  return (
    <Screen
      header={<SubHeader title="" backHref="/quotes" />}
      footer={<CompanyActions company={company} />}
    >
      <section className="flex flex-col gap-3 px-4 pt-1 pb-4">
        <Photo src={company.photo} alt="" width={80} height={80} className="size-20 rounded-full" />
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-4">
            <h2 className="flex-1 text-headline">{company.name}</h2>
            <Icon name="share" />
            <Icon name="heart" />
          </div>
          <p className="flex items-center gap-[3px] text-body text-demo-description">
            <Icon name="star" size={18} className="text-demo-star" />
            <span className="font-medium text-demo-title">{company.rating}</span>
            <span>
              ({company.reviewCount}) · 완료 {company.doneCount}건
            </span>
          </p>
          <PaymentTags payments={company.payments} />
        </div>
      </section>

      <nav
        aria-label="업체 상세 메뉴"
        className="flex scrollbar-none gap-6 overflow-x-auto border-b border-demo-line pl-4 text-body whitespace-nowrap text-demo-caption"
      >
        {tabs.map((tab, index) => (
          <a
            key={tab.label}
            href={tab.href}
            className={`py-2.5 ${index === 0 ? "border-b-2 border-demo-title font-medium text-demo-title" : ""}`}
          >
            {tab.label}
          </a>
        ))}
      </nav>

      <section id="info" className="flex flex-col gap-3.5 px-4 py-6">
        <div className="flex items-center justify-between">
          <h3 className="text-title">업체 정보</h3>
          <span className="text-caption text-demo-caption">신고</span>
        </div>
        <ul className="flex flex-col gap-3.5">
          {COMPANY_FACTS.map((fact) => (
            <li key={fact.text} className="flex items-center gap-3 text-body">
              <Icon name={fact.icon} size={20} className="text-demo-caption" />
              {fact.text}
            </li>
          ))}
        </ul>
        <ul className="flex gap-1 pl-8 text-caption font-medium whitespace-nowrap text-demo-primary">
          {COMPANY_DOCUMENTS.map((document) => (
            <li key={document} className="rounded-[3px] bg-demo-primary-soft px-1.5 py-0.5">
              {document}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3 border-t border-demo-line px-4 pt-6 pb-7">
        <h3 className="text-title">소개글</h3>
        <p className="text-body whitespace-pre-line">{COMPANY_INTRO}</p>
        <p className="flex h-11 items-center justify-center gap-1 rounded-md border border-demo-line text-body font-medium">
          소개글 전체 보기
          <Icon name="down" size={16} />
        </p>
      </section>
      <Divider />

      <section id="photos" className="flex flex-col gap-3 py-6">
        <h3 className="px-4 text-title">활동 사진 24</h3>
        <ul className="flex scrollbar-none gap-2 overflow-x-auto px-4">
          {COMPANY_PHOTOS.map((photo) => (
            <li key={photo} className="shrink-0">
              <Photo src={photo} alt="" width={120} height={120} className="size-30 rounded-lg" />
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3 border-t border-demo-line px-4 pt-6 pb-7">
        <h3 className="text-title">제공 서비스</h3>
        <ul className="flex gap-2 text-caption font-medium">
          {COMPANY_SERVICES.map((service) => (
            <li key={service} className="rounded-md border border-demo-line px-3.5 py-2">
              {service}
            </li>
          ))}
        </ul>
      </section>
      <Divider />

      <section id="prices" className="flex flex-col gap-3.5 px-4 pt-6 pb-7">
        <h3 className="text-title">예상 견적</h3>
        <dl className="flex flex-col gap-3.5 text-body">
          {COMPANY_PRICES.map(({ name, price }) => (
            <div key={name} className="flex justify-between">
              <dt>{name}</dt>
              <dd className="font-medium">{price}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Divider />

      <section id="reviews" className="flex flex-col gap-3 px-4 pt-6 pb-7">
        <h3 className="text-title">리뷰</h3>
        <div className="flex items-center gap-1.5">
          <Icon name="star" size={28} className="text-demo-star" />
          <strong className="text-headline">{company.rating}</strong>
          <span className="flex-1 text-body text-demo-caption">({company.reviewCount})</span>
          <span className="flex items-center text-caption text-demo-description">
            전체 보기
            <Icon name="next" size={16} />
          </span>
        </div>
        <ul className="flex flex-col gap-3 text-body font-medium">
          {REVIEW_KEYWORDS.map((keyword) => (
            <li
              key={keyword.text}
              className="relative flex h-11 items-center justify-between rounded-lg bg-demo-surface px-4"
            >
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 rounded-lg bg-demo-primary-soft"
                style={{ width: `${keyword.width}%` }}
              />
              <span className="relative">{keyword.text}</span>
              <span className="relative">{keyword.count}</span>
            </li>
          ))}
        </ul>
        {COMPANY_REVIEWS.map((review) => (
          <article key={review.author} className="flex flex-col gap-2 pt-4">
            <p className="flex items-center gap-1.5">
              <span className="text-body font-medium">{review.author}</span>
              <Icon name="star" size={14} className="text-demo-star" />
              <span className="text-caption font-medium">{review.rating}</span>
              <span className="text-caption text-demo-caption">{review.info}</span>
            </p>
            <p className="text-body">{review.text}</p>
            {review.photos.length > 0 && (
              <div className="flex gap-2">
                {review.photos.map((photo) => (
                  <Photo
                    key={photo}
                    src={photo}
                    alt="리뷰 사진"
                    width={88}
                    height={88}
                    className="size-22 rounded-lg"
                  />
                ))}
              </div>
            )}
          </article>
        ))}
      </section>
    </Screen>
  );
}
