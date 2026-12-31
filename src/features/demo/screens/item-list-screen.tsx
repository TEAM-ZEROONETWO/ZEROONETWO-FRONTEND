"use client";

import Link from "next/link";
import { useState } from "react";

import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { Photo } from "@/features/demo/components/photo";
import { Screen } from "@/features/demo/components/screen";
import { MOVING_ITEMS } from "@/features/demo/data/items";

const FILTERS = ["전체", "방", "주방"] as const;
type Filter = (typeof FILTERS)[number];

const filterItems = (filter: Filter) =>
  MOVING_ITEMS.filter((item) => filter === "전체" || item.room === filter);

export function ItemListScreen() {
  const [filter, setFilter] = useState<Filter>("전체");

  return (
    <Screen header={<SubHeader title="내 짐 목록" backHref="/move" />}>
      <section className="flex flex-col gap-0.5 px-4 pt-2 pb-4">
        <h2 className="text-headline">옮긴 짐 {MOVING_ITEMS.length}개</h2>
        <p className="text-body text-demo-caption">12월 15일 (화) · 한결이사</p>
      </section>
      <div className="flex gap-2 px-4 pb-2">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
            className={`cursor-pointer rounded-full border px-3.5 py-[7px] text-caption font-medium ${name === filter ? "border-demo-title bg-demo-title text-white" : "border-demo-line text-demo-description"}`}
          >
            {name} {filterItems(name).length}
          </button>
        ))}
      </div>
      <ul className="pb-10">
        {filterItems(filter).map((item) => (
          <li key={item.id}>
            <Link href={`/move/items/${item.id}`} className="flex items-center gap-3.5 px-4 py-2">
              <Photo
                src={item.photos[0]}
                alt=""
                width={80}
                height={80}
                className="size-15 rounded-lg"
              />
              <span className="flex flex-1 flex-col gap-px">
                <span className="text-body font-medium">{item.name}</span>
                <span className="text-caption text-demo-caption">
                  {item.room} · {item.packing}
                </span>
              </span>
              <Icon name="next" size={18} className="text-demo-caption" />
            </Link>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
