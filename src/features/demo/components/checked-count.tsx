"use client";

import { MOVING_ITEMS } from "@/features/demo/data/items";
import { useDemoStore } from "@/features/demo/stores/demo-store";

export function CheckedCount() {
  const checkedCount = useDemoStore((state) => state.checkedItemIds.length);

  return `${checkedCount}/${MOVING_ITEMS.length}`;
}
