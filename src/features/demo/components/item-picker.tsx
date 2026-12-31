"use client";

import { useState } from "react";

import { MOVING_ITEMS } from "@/features/demo/data/items";

import { Button } from "./button";
import { Icon } from "./icon";

// 시안의 순서대로 큰 짐부터 보여 준다.
const PICKER_ORDER = [
  "bed-frame",
  "laptop",
  "monitor",
  "air-fryer",
  "clothes-box",
  "book-box",
  "bedding",
];
const ITEMS = PICKER_ORDER.flatMap((id) => MOVING_ITEMS.filter((item) => item.id === id));

interface ItemPickerProps {
  selectedIds: string[];
  onSubmit: (itemIds: string[]) => void;
}

export function ItemPicker({ selectedIds: initialIds, onSubmit }: ItemPickerProps) {
  const [selectedIds, setSelectedIds] = useState(initialIds);
  const toggle = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((selectedId) => selectedId !== id) : [...prev, id],
    );

  return (
    <>
      <ul className="pt-1 pb-2">
        {ITEMS.map((item) => (
          <li key={item.id} className="flex h-11.5 items-center gap-2.5">
            <Icon name={item.icon} size={22} className="text-demo-description" />
            <span className="flex-1 text-body">{item.name}</span>
            {item.count && <Counter name={item.name} initialCount={item.count} />}
            <label className="flex size-5.5 cursor-pointer items-center justify-center rounded-md border border-demo-line-strong text-transparent has-checked:border-demo-primary has-checked:bg-demo-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
              <input
                type="checkbox"
                aria-label={item.name}
                checked={selectedIds.includes(item.id)}
                onChange={() => toggle(item.id)}
                className="sr-only"
              />
              <Icon name="check" size={16} />
            </label>
          </li>
        ))}
      </ul>
      <Button
        size="md"
        disabled={selectedIds.length === 0}
        onClick={() =>
          onSubmit(MOVING_ITEMS.map((item) => item.id).filter((id) => selectedIds.includes(id)))
        }
      >
        {selectedIds.length}개 선택 완료
      </Button>
    </>
  );
}

function Counter({ name, initialCount }: { name: string; initialCount: number }) {
  const [count, setCount] = useState(initialCount);

  return (
    <span className="flex h-7 items-center gap-1.5 rounded-md border border-demo-line-strong px-[7px] text-demo-description">
      <button
        type="button"
        aria-label={`${name} 하나 빼기`}
        onClick={() => setCount((prev) => Math.max(1, prev - 1))}
        className="cursor-pointer"
      >
        <Icon name="minus" size={14} />
      </button>
      <span className="min-w-[9px] text-center text-body font-medium text-demo-title">{count}</span>
      <button
        type="button"
        aria-label={`${name} 하나 더하기`}
        onClick={() => setCount((prev) => prev + 1)}
        className="cursor-pointer"
      >
        <Icon name="plus" size={14} />
      </button>
    </span>
  );
}
