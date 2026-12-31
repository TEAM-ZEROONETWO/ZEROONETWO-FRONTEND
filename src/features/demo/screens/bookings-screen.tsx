"use client";

import Link from "next/link";

import { ButtonLink } from "@/features/demo/components/button";
import { Icon } from "@/features/demo/components/icon";
import { Photo } from "@/features/demo/components/photo";
import { QuotesHeader } from "@/features/demo/components/quotes-header";
import { Screen } from "@/features/demo/components/screen";
import { TabBar } from "@/features/demo/components/tab-bar";
import { StatusBadge } from "@/features/demo/components/tag";
import { type Company, findCompany, formatPrice } from "@/features/demo/data/companies";
import { useDemoStore } from "@/features/demo/stores/demo-store";

export function BookingsScreen() {
  const bookedCompanyId = useDemoStore((state) => state.bookedCompanyId);
  const company = bookedCompanyId ? findCompany(bookedCompanyId) : undefined;

  return (
    <Screen
      header={<QuotesHeader active="bookings" />}
      footer={<TabBar active="quotes" />}
      mainClassName="bg-demo-surface p-4"
    >
      {company ? (
        <BookingCard company={company} />
      ) : (
        <p className="pt-58 text-center text-body">아직 예약한 이사가 없어요</p>
      )}
    </Screen>
  );
}

function BookingCard({ company }: { company: Company }) {
  return (
    <section className="flex flex-col gap-3.5 rounded-xl bg-white px-4 pt-4.5 pb-4">
      <div className="flex items-center justify-between">
        <StatusBadge tone="progress">예약 확정</StatusBadge>
        <Link href="/move" className="flex items-center text-caption text-demo-caption">
          상세 보기
          <Icon name="next" size={16} />
        </Link>
      </div>
      <div className="flex flex-col gap-0.5">
        <h2 className="text-title-lg">12월 15일 (화) 오전 8:00</h2>
        <p className="text-caption text-demo-description">포장이사 · 전주 완산구 → 서울 신촌동</p>
      </div>
      <div className="flex items-center gap-3 border-t border-demo-line pt-3.5">
        <Photo src={company.photo} alt="" width={44} height={44} className="size-11 rounded-full" />
        <div className="flex-1">
          <h3 className="text-body font-medium">{company.name}</h3>
          <p className="text-caption text-demo-caption">짐 7개</p>
        </div>
        <strong className="text-title">{formatPrice(company.quote.price)}</strong>
      </div>
      <ButtonLink variant="outline" size="md" href={`/chats/${company.id}`}>
        업체와 채팅
      </ButtonLink>
    </section>
  );
}
