import Link from "next/link";

import { Accordion } from "@/features/demo/components/accordion";
import { CompanyActions } from "@/features/demo/components/company-actions";
import { CompanyIntro } from "@/features/demo/components/company-intro";
import { CompanyReviewItem } from "@/features/demo/components/company-review";
import { PaymentTags } from "@/features/demo/components/company-summary";
import { CompanyTabs } from "@/features/demo/components/company-tabs";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { LikeButton } from "@/features/demo/components/like-button";
import { Photo } from "@/features/demo/components/photo";
import { PhotoStrip } from "@/features/demo/components/photo-strip";
import { Divider, Screen } from "@/features/demo/components/screen";
import type { Company } from "@/features/demo/data/companies";
import {
  COMPANY_DOCUMENTS,
  COMPANY_FACTS,
  COMPANY_PHOTOS,
  COMPANY_PRICES,
  COMPANY_QUESTIONS,
  COMPANY_REVIEWS,
  COMPANY_SERVICES,
  REVIEW_KEYWORDS,
} from "@/features/demo/data/company-detail";

export function CompanyScreen({ company }: { company: Company }) {
  const tabs = [
    { id: "info", label: "업체 정보" },
    { id: "photos", label: "활동 사진" },
    { id: "prices", label: "예상 견적" },
    { id: "reviews", label: `리뷰 ${company.reviewCount}` },
    { id: "questions", label: "질문/답변" },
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
            <LikeButton companyId={company.id} />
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

      <CompanyTabs tabs={tabs} />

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
            <li key={document} className="rounded-demo-xs bg-demo-primary-soft px-1.5 py-0.5">
              {document}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3 border-t border-demo-line px-4 pt-6 pb-7">
        <h3 className="text-title">소개글</h3>
        <CompanyIntro />
      </section>
      <Divider />

      <section id="photos" className="flex flex-col gap-3 py-6">
        <h3 className="px-4 text-title">활동 사진 {COMPANY_PHOTOS.length}</h3>
        <PhotoStrip photos={COMPANY_PHOTOS} photoClassName="size-30" className="px-4" />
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
          <Link
            href={`/companies/${company.id}/reviews`}
            className="flex items-center text-caption text-demo-description"
          >
            전체 보기
            <Icon name="next" size={16} />
          </Link>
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
        {COMPANY_REVIEWS.slice(0, 2).map((review) => (
          <CompanyReviewItem key={review.author} review={review} />
        ))}
      </section>
      <Divider />

      <section id="questions" className="pt-6 pb-7">
        <h3 className="px-4 pb-1 text-title">질문/답변</h3>
        <Accordion items={COMPANY_QUESTIONS} />
      </section>
    </Screen>
  );
}
