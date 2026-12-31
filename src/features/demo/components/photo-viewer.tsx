"use client";

import { useState } from "react";

import type { ChatPhoto } from "@/features/demo/data/chats";

import { HorizontalScroll } from "./horizontal-scroll";
import { Icon } from "./icon";
import { Photo } from "./photo";
import { PhotoCarousel } from "./photo-carousel";
import { HomeIndicator, StatusBar } from "./screen";

interface PhotoViewerProps {
  photos: ChatPhoto[];
  initialIndex: number;
  onClose: () => void;
}

export function PhotoViewer({ photos, initialIndex, onClose }: PhotoViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const photo = photos[index];

  return (
    <section
      role="dialog"
      aria-modal
      aria-label="사진 크게 보기"
      className="absolute inset-0 z-50 flex animate-demo-zoom-in flex-col bg-black text-white in-data-closing:animate-demo-zoom-out"
    >
      <StatusBar tone="light" />
      <div className="flex h-13 shrink-0 items-center px-4">
        <button type="button" aria-label="닫기" onClick={onClose} className="cursor-pointer">
          <Icon name="close" size={28} />
        </button>
        <p className="flex-1 pr-7 text-center text-title">
          {index + 1} / {photos.length}
        </p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-6 pt-10.5">
        <PhotoCarousel
          photos={photos.map(({ src, title }) => ({ src, alt: title }))}
          index={index}
          onIndexChange={setIndex}
        />
        <p className="flex flex-col items-center gap-0.5">
          <span className="text-body font-medium">{photo.title}</span>
          <span className="text-caption text-demo-line-strong">{photo.takenAt}</span>
        </p>
      </div>
      <HorizontalScroll className="h-30.5 shrink-0">
        <ul className="mx-auto flex w-max gap-2 px-4">
          {photos.length > 1 &&
            photos.map((thumbnail, thumbnailIndex) => (
              <li key={thumbnail.src}>
                <button
                  type="button"
                  aria-label={`${thumbnail.title} 보기`}
                  aria-pressed={thumbnailIndex === index}
                  onClick={() => setIndex(thumbnailIndex)}
                  className={`block size-14 cursor-pointer overflow-hidden rounded-lg ${thumbnailIndex === index ? "border-2 border-white" : "opacity-60"}`}
                >
                  <Photo src={thumbnail.src} alt="" width={72} height={72} className="size-full" />
                </button>
              </li>
            ))}
        </ul>
      </HorizontalScroll>
      <HomeIndicator tone="light" />
    </section>
  );
}
