import Link from "next/link";
import type { ReactNode } from "react";

import { ButtonLink } from "@/features/demo/components/button";
import { CheckedCount } from "@/features/demo/components/checked-count";
import { CompanySummary } from "@/features/demo/components/company-summary";
import { SubHeader } from "@/features/demo/components/header";
import { Icon, type IconName } from "@/features/demo/components/icon";
import { InfoRow } from "@/features/demo/components/info-row";
import { Divider, Screen } from "@/features/demo/components/screen";
import { StatusBadge } from "@/features/demo/components/tag";
import { COMPANIES } from "@/features/demo/data/companies";
import { MOVING_ITEMS } from "@/features/demo/data/items";

const STEPS = [
  { name: "예약", time: "12.14" },
  { name: "포장", time: "8:30" },
  { name: "출발", time: "11:10" },
  { name: "도착", time: "14:40" },
  { name: "완료", time: "17:20" },
];

const [company] = COMPANIES;

export function MoveScreen() {
  return (
    <Screen header={<SubHeader title="내 이사" backHref="/my" />}>
      <section className="flex flex-col items-start gap-1.5 px-4 pt-3 pb-6">
        <StatusBadge tone="success">이사 완료</StatusBadge>
        <h2 className="text-headline">12월 15일 (화) 포장이사</h2>
        <p className="flex items-center gap-1.5 text-body text-demo-description">
          <Icon name="truck" size={20} />
          전주 완산구 → 서울 신촌동
        </p>
        <ol className="flex w-full pt-4.5">
          {STEPS.map((step, index) => (
            <li key={step.name} className="relative flex flex-1 flex-col items-center gap-1">
              {index > 0 && (
                <span
                  aria-hidden
                  className="absolute top-[9px] right-1/2 h-0.5 w-full bg-demo-primary"
                />
              )}
              <span className="relative z-10 flex size-5 items-center justify-center rounded-full bg-demo-primary text-white">
                <Icon name="check" size={14} />
              </span>
              <span className="text-caption font-medium">{step.name}</span>
              <span className="text-label font-medium text-demo-caption">{step.time}</span>
            </li>
          ))}
        </ol>
      </section>
      <Divider />

      <CompanySummary company={company} />
      <div className="grid grid-cols-2 gap-2 px-4 pb-5">
        <ButtonLink variant="outline" href={`/chats/${company.id}`}>
          업체와 채팅
        </ButtonLink>
        <span className="flex h-13 items-center justify-center rounded-md border border-demo-line text-title">
          리뷰 쓰기
        </span>
      </div>
      <Divider />

      <ul className="py-1.5">
        <MenuRow
          icon="box"
          label="내 짐 목록"
          value={`${MOVING_ITEMS.length}개`}
          href="/move/items"
        />
        <MenuRow
          icon="check"
          label="짐 체크리스트"
          value={<CheckedCount />}
          href="/move/checklist"
        />
        <MenuRow icon="receipt" label="견적서와 계약 내용" href="/move/contract" />
        <MenuRow icon="headset" label="고객 상담" />
      </ul>
      <Divider />

      <section className="px-4 pt-5 pb-15">
        <h2 className="pb-3 text-title">결제 정보</h2>
        <dl className="flex flex-col gap-3">
          <InfoRow label="이사 금액" value="420,000원" />
          <InfoRow label="추가 비용" value="0원" />
          <InfoRow label="결제 방법" value="계좌이체" />
          <div className="flex justify-between border-t border-demo-line pt-3">
            <dt className="text-body font-medium">총 결제 금액</dt>
            <dd className="text-title">420,000원</dd>
          </div>
        </dl>
      </section>
    </Screen>
  );
}

interface MenuRowProps {
  icon: IconName;
  label: string;
  value?: ReactNode;
  href?: string;
}

function MenuRow({ icon, label, value, href }: MenuRowProps) {
  const className = "flex h-13 items-center gap-3 px-4 text-body";
  const content = (
    <>
      <Icon name={icon} size={22} className="text-demo-description" />
      <span className="flex-1">{label}</span>
      {value && <span className="font-medium text-demo-primary">{value}</span>}
      <Icon name="next" size={18} className="text-demo-caption" />
    </>
  );

  return (
    <li>
      {href ? (
        <Link href={href} className={className}>
          {content}
        </Link>
      ) : (
        <div className={className}>{content}</div>
      )}
    </li>
  );
}
