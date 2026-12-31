"use client";

import { useState } from "react";

import { SubHeader } from "@/features/demo/components/header";
import { HorizontalScroll } from "@/features/demo/components/horizontal-scroll";
import { InfoRow } from "@/features/demo/components/info-row";
import { Photo } from "@/features/demo/components/photo";
import { PhotoCarousel } from "@/features/demo/components/photo-carousel";
import { PhotoInput } from "@/features/demo/components/photo-input";
import { FixedFooter, Screen } from "@/features/demo/components/screen";
import type { MovingItem } from "@/features/demo/data/items";

export function ItemDetailScreen({ item }: { item: MovingItem }) {
  const [photos, setPhotos] = useState(item.photos);
  const [shownIndex, setShownIndex] = useState(0);

  return (
    <Screen
      header={<SubHeader title={item.name} backHref="/move/items" />}
      footer={
        <FixedFooter>
          <PhotoInput
            onSelect={(urls) => {
              setPhotos((prev) => [...prev, ...urls]);
              setShownIndex(photos.length);
            }}
            className="flex h-13 items-center justify-center rounded-md border border-demo-line text-title"
          >
            사진 추가하기
          </PhotoInput>
        </FixedFooter>
      }
    >
      <div className="relative">
        <PhotoCarousel
          photos={photos.map((src, index) => ({ src, alt: `${item.name} 사진 ${index + 1}` }))}
          index={shownIndex}
          onIndexChange={setShownIndex}
        />
        <span className="absolute right-4 bottom-3 rounded-full bg-demo-title/60 px-[9px] py-0.5 text-caption font-medium text-white">
          {shownIndex + 1} / {photos.length}
        </span>
      </div>
      <div className="flex flex-col px-4 pt-4 pb-5">
        <HorizontalScroll className="-mx-4 pb-4">
          <ul className="flex w-max gap-1.5 px-4">
            {photos.map((photo, index) => (
              <li key={photo}>
                <button
                  type="button"
                  aria-label={`사진 ${index + 1} 보기`}
                  aria-pressed={index === shownIndex}
                  onClick={() => setShownIndex(index)}
                  className="relative block size-13 cursor-pointer overflow-hidden rounded-md"
                >
                  <Photo src={photo} alt="" width={64} height={64} className="size-full" />
                  {index === shownIndex && (
                    <span className="absolute inset-0 rounded-md border-2 border-demo-primary" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </HorizontalScroll>
        <h2 className="text-headline">{item.name}</h2>
        <p className="text-caption text-demo-caption">12월 14일 오후 5:40에 올린 사진</p>
        <dl className="mt-4 flex flex-col gap-[11px] rounded-xl border border-demo-line p-4">
          <InfoRow label="포장" value={item.packingDetail ?? item.packing} />
          <InfoRow label="옮긴 업체" value="한결이사" />
          <InfoRow label="옮긴 날" value="12월 15일 (화)" />
        </dl>
      </div>
    </Screen>
  );
}
