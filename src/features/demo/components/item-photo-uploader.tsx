"use client";

import { useState } from "react";

import { MOVING_ITEMS } from "@/features/demo/data/items";

import { Button } from "./button";
import { Icon } from "./icon";
import { Photo } from "./photo";
import { PhotoInput } from "./photo-input";

const MAX_PHOTOS = 10;

interface ItemPhotoUploaderProps {
  itemIds: string[];
  onSubmit: () => void;
}

export function ItemPhotoUploader({ itemIds, onSubmit }: ItemPhotoUploaderProps) {
  const [photos, setPhotos] = useState(() =>
    MOVING_ITEMS.filter((item) => itemIds.includes(item.id)).map((item) => ({
      src: item.photos[0],
      name: item.name,
    })),
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between">
        <h2 className="text-body">짐 사진을 올려 주세요.</h2>
        <span className="text-caption font-medium text-demo-primary">
          {photos.length}/{MAX_PHOTOS}
        </span>
      </div>
      <ul className="grid grid-cols-3 gap-x-[7px] gap-y-3">
        {photos.map((photo) => (
          <li key={photo.src} className="relative size-18">
            <Photo
              src={photo.src}
              alt={photo.name}
              width={96}
              height={96}
              className="size-full rounded-lg"
            />
            <button
              type="button"
              aria-label={`${photo.name} 사진 지우기`}
              onClick={() => setPhotos((prev) => prev.filter((other) => other !== photo))}
              className="absolute top-1 right-1 flex size-4.5 cursor-pointer items-center justify-center rounded-full bg-demo-title/65 text-white"
            >
              <Icon name="close" size={11} />
            </button>
          </li>
        ))}
        {photos.length < MAX_PHOTOS && (
          <li>
            <PhotoInput
              onSelect={(urls) =>
                setPhotos((prev) =>
                  [...prev, ...urls.map((src) => ({ src, name: "추가한" }))].slice(0, MAX_PHOTOS),
                )
              }
              className="flex size-18 flex-col items-center justify-center gap-0.5 rounded-lg border border-dashed border-demo-line bg-demo-surface text-caption text-demo-caption"
            >
              <Icon name="camera" size={22} />
              추가
            </PhotoInput>
          </li>
        )}
      </ul>
      <label className="flex flex-col gap-0.5 rounded-lg bg-demo-surface px-3 py-2.5 text-caption text-demo-caption">
        전하고 싶은 말
        <input
          defaultValue="엘리베이터 없는 3층이에요"
          className="text-body text-demo-title outline-none"
        />
      </label>
      <Button size="md" onClick={onSubmit}>
        견적 요청하기
      </Button>
    </div>
  );
}
