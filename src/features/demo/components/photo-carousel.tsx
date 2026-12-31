"use client";

import { useEffect, useRef } from "react";

import { HorizontalScroll } from "./horizontal-scroll";
import { Photo } from "./photo";

interface PhotoCarouselProps {
  photos: { src: string; alt: string }[];
  index: number;
  onIndexChange: (index: number) => void;
}

/** 옆으로 넘겨 보는 큰 사진 */
export function PhotoCarousel({ photos, index, onIndexChange }: PhotoCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const getShownIndex = (area: HTMLDivElement) => Math.round(area.scrollLeft / area.clientWidth);

  useEffect(() => {
    const area = scrollRef.current;
    if (area && getShownIndex(area) !== index) area.scrollLeft = index * area.clientWidth;
  }, [index]);

  return (
    <HorizontalScroll
      isPaged
      scrollRef={scrollRef}
      onScroll={() => {
        const area = scrollRef.current;
        if (!area) return;
        const shownIndex = getShownIndex(area);
        if (shownIndex !== index) onIndexChange(shownIndex);
      }}
      className="w-full"
    >
      <ul className="flex">
        {photos.map((photo) => (
          <li key={photo.src} className="w-full shrink-0 snap-start">
            <Photo {...photo} width={480} height={360} className="h-[281px] w-full" />
          </li>
        ))}
      </ul>
    </HorizontalScroll>
  );
}
