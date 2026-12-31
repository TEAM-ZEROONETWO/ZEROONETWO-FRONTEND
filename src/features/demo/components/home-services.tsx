"use client";

import { useState } from "react";

import { SERVICE_CATEGORIES } from "@/features/demo/data/services";

import { Icon } from "./icon";
import { Photo } from "./photo";
import { Presence } from "./presence";
import { ServiceSheet } from "./service-sheet";

export function HomeServices() {
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);

  return (
    <>
      <div className="px-4 pt-5 pb-6">
        <button
          type="button"
          onClick={() => setOpenCategoryId("moving")}
          className="flex h-12 w-full cursor-pointer items-center gap-3 rounded-full border-[1.5px] border-transparent bg-[linear-gradient(white,white),linear-gradient(90deg,var(--color-demo-search-from),var(--color-demo-search-to))] [background-clip:padding-box,border-box] bg-origin-border px-5 text-body text-demo-description"
        >
          <Icon name="search" size={20} className="text-demo-title" />
          어떤 도움이 필요하세요?
        </button>
      </div>
      <ul className="grid grid-cols-5 gap-y-5 px-2 pb-8">
        {SERVICE_CATEGORIES.map((category) => (
          <li key={category.id}>
            <button
              type="button"
              onClick={() => setOpenCategoryId(category.id)}
              className="flex w-full cursor-pointer flex-col items-center gap-1.5 text-caption font-medium whitespace-nowrap"
            >
              <Photo
                src={`/demo/services/${category.id}.webp`}
                alt=""
                width={52}
                height={52}
                className="size-13"
              />
              {category.name}
            </button>
          </li>
        ))}
      </ul>
      <Presence>
        {openCategoryId && (
          <ServiceSheet
            initialCategoryId={openCategoryId}
            onClose={() => setOpenCategoryId(null)}
          />
        )}
      </Presence>
    </>
  );
}
