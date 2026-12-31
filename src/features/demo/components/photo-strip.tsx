"use client";

import { useState } from "react";

import type { ChatPhoto } from "@/features/demo/data/chats";

import { HorizontalScroll } from "./horizontal-scroll";
import { Photo } from "./photo";
import { PhotoViewer } from "./photo-viewer";
import { Presence } from "./presence";

interface PhotoStripProps {
  photos: ChatPhoto[];
  /** 사진 한 장의 크기 */
  photoClassName: string;
  className?: string;
}

/** 옆으로 넘겨 보고, 누르면 크게 보는 작은 사진 묶음 */
export function PhotoStrip({ photos, photoClassName, className = "" }: PhotoStripProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <HorizontalScroll>
        <ul className={`flex w-max gap-2 ${className}`}>
          {photos.map((photo, index) => (
            <li key={photo.src}>
              <button
                type="button"
                aria-label={`${photo.title} 크게 보기`}
                onClick={() => setOpenIndex(index)}
                className="block cursor-pointer"
              >
                <Photo
                  src={photo.src}
                  alt=""
                  width={120}
                  height={120}
                  className={`rounded-lg ${photoClassName}`}
                />
              </button>
            </li>
          ))}
        </ul>
      </HorizontalScroll>
      <Presence>
        {openIndex !== null && (
          <PhotoViewer
            photos={photos}
            initialIndex={openIndex}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </Presence>
    </>
  );
}
