"use client";

import { Button, ButtonLink } from "@/features/demo/components/button";
import { SubHeader } from "@/features/demo/components/header";
import { Photo } from "@/features/demo/components/photo";
import { FixedFooter, Screen } from "@/features/demo/components/screen";
import { StatusBadge } from "@/features/demo/components/tag";
import { MOVING_ITEMS } from "@/features/demo/data/items";
import { useDemoStore } from "@/features/demo/stores/demo-store";

export function ChecklistScreen() {
  const { checkedItemIds, toggleChecked } = useDemoStore();
  const checkedCount = checkedItemIds.length;

  return (
    <Screen
      header={<SubHeader title="짐 체크리스트" backHref="/move" />}
      footer={
        <FixedFooter>
          {/* TODO: 파손 문의를 받는 에이전트 대화가 만들어지면 여기에서 연다. */}
          <Button variant="outline">문제가 있어요</Button>
          <ButtonLink href="/move">저장하기</ButtonLink>
        </FixedFooter>
      }
    >
      <section className="flex flex-col gap-2.5 px-4 pt-2 pb-4">
        <h2 className="text-headline">
          {MOVING_ITEMS.length}개 중 {checkedCount}개 확인했어요
        </h2>
        <div className="h-1.5 overflow-hidden rounded-demo-xs bg-demo-line">
          <div
            className="h-full bg-demo-primary transition-[width] duration-500 ease-demo"
            style={{ width: `${(checkedCount / MOVING_ITEMS.length) * 100}%` }}
          />
        </div>
        <p className="text-body text-demo-description">
          짐이 잘 도착했는지 하나씩 눌러 확인해 주세요
        </p>
      </section>
      <ul className="pb-6">
        {MOVING_ITEMS.map((item) => {
          const isChecked = checkedItemIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={isChecked}
                onClick={() => toggleChecked(item.id)}
                className="flex w-full cursor-pointer items-center gap-3.5 px-4 py-2 text-left"
              >
                <Photo
                  src={item.photos[0]}
                  alt=""
                  width={80}
                  height={80}
                  className="size-14 rounded-lg"
                />
                <span className="flex-1">
                  <span className="block text-body font-medium">{item.name}</span>
                  <span className="block text-caption text-demo-caption">
                    {item.room} · {item.packing}
                  </span>
                </span>
                <StatusBadge tone={isChecked ? "success" : "neutral"}>
                  {isChecked ? "확인 완료" : "확인 전"}
                </StatusBadge>
              </button>
            </li>
          );
        })}
      </ul>
    </Screen>
  );
}
