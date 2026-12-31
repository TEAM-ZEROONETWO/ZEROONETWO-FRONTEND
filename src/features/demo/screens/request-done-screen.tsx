"use client";

import Link from "next/link";

import { ButtonLink } from "@/features/demo/components/button";
import { formatDate } from "@/features/demo/components/date-time-sheets";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { InfoRow } from "@/features/demo/components/info-row";
import { Photo } from "@/features/demo/components/photo";
import { FixedFooter, Screen } from "@/features/demo/components/screen";
import { MOVING_ITEMS } from "@/features/demo/data/items";
import { useDemoStore } from "@/features/demo/stores/demo-store";

const SHOWN_PHOTOS = 5;

export function RequestDoneScreen() {
  const request = useDemoStore((state) => state.request);
  const items = MOVING_ITEMS.filter((item) => request.itemIds.includes(item.id));
  const hiddenCount = items.length - SHOWN_PHOTOS + 1;

  return (
    <Screen
      header={<SubHeader title="견적 신청" />}
      footer={
        <FixedFooter>
          <ButtonLink href="/quotes">받은 견적 보기</ButtonLink>
        </FixedFooter>
      }
    >
      <div className="flex flex-col p-4 pt-5">
        <span className="flex size-14 animate-demo-pop items-center justify-center rounded-full bg-demo-primary text-white">
          <Icon name="check" size={32} />
        </span>
        <h2 className="pt-4 text-headline">견적을 요청했어요</h2>
        <p className="text-body text-demo-description">업체가 견적을 보내면 바로 알려 드릴게요</p>

        <section className="mt-6 flex flex-col gap-3 rounded-xl border border-demo-line px-4 py-4.5">
          <div className="flex items-center justify-between">
            <h3 className="text-title">요청 내용</h3>
            <Link href="/request" className="text-caption text-demo-caption">
              변경
            </Link>
          </div>
          <dl className="flex flex-col gap-3">
            <InfoRow label="이사 종류" value={request.moveType} />
            <InfoRow label="예정일" value={`${formatDate(request.date, true)} ${request.time}`} />
            <InfoRow label="출발지" value="전주 완산구, 2층" />
            <InfoRow label="도착지" value="서울 신촌동, 3층" />
            <InfoRow label="짐" value={`${items.length}개`} />
          </dl>
          <ul className="grid grid-cols-5 gap-1.5">
            {items.slice(0, SHOWN_PHOTOS).map((item, index) => (
              <li key={item.id} className="relative aspect-square overflow-hidden rounded-md">
                <Photo
                  src={item.photos[0]}
                  alt={item.name}
                  width={76}
                  height={76}
                  className="size-full"
                />
                {index === SHOWN_PHOTOS - 1 && hiddenCount > 1 && (
                  <span className="absolute inset-0 flex items-center justify-center bg-demo-title/55 text-title text-white">
                    +{hiddenCount}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-5 flex items-center gap-2.5 rounded-xl bg-demo-surface px-4 py-3.5 text-caption text-demo-description">
          <Icon name="shield" size={20} className="text-demo-primary" />
          연락처는 업체를 고르기 전까지 보이지 않아요
        </p>
      </div>
    </Screen>
  );
}
