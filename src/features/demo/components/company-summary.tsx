import type { Company } from "@/features/demo/data/companies";

import { Icon } from "./icon";
import { Photo } from "./photo";
import { Tag } from "./tag";

const PAYMENT_TONES = { 카드결제: "success", 계좌이체: "progress", 현금결제: "neutral" } as const;

export function PaymentTags({ payments }: { payments: Company["payments"] }) {
  return (
    <span className="flex gap-1">
      {payments.map((payment) => (
        <Tag key={payment} tone={PAYMENT_TONES[payment]}>
          {payment}
        </Tag>
      ))}
    </span>
  );
}

export function CompanySummary({ company }: { company: Company }) {
  return (
    <div className="flex gap-3 p-4">
      <Photo src={company.photo} alt="" width={72} height={72} className="size-18 rounded-full" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h3 className="text-title">{company.name}</h3>
        <p className="text-caption text-demo-caption">{company.services}</p>
        <p className="flex items-center gap-[3px] text-caption">
          <Icon name="star" size={16} className="text-demo-star" />
          <span className="font-medium">{company.rating}</span>
          <span>
            ({company.reviewCount}) · 완료 {company.doneCount}건
          </span>
        </p>
        <span className="pt-1">
          <PaymentTags payments={company.payments} />
        </span>
      </div>
    </div>
  );
}
