"use client";

import { useState } from "react";

import { ALBUM_PHOTOS, type ChatPhoto } from "@/features/demo/data/chats";

import { Button } from "./button";
import { Icon } from "./icon";
import { Photo } from "./photo";
import { FixedFooter, HomeIndicator, StatusBar } from "./screen";

interface AlbumPickerProps {
  onClose: () => void;
  onOpenCamera: () => void;
  onSubmit: (photos: ChatPhoto[]) => void;
}

export function AlbumPicker({ onClose, onOpenCamera, onSubmit }: AlbumPickerProps) {
  const [selected, setSelected] = useState<ChatPhoto[]>([]);
  const toggle = (photo: ChatPhoto) =>
    setSelected((prev) =>
      prev.includes(photo) ? prev.filter((other) => other !== photo) : [...prev, photo],
    );

  return (
    <section
      role="dialog"
      aria-modal
      aria-label="앨범 선택"
      className="absolute inset-0 z-50 flex animate-demo-sheet-in flex-col bg-white in-data-closing:animate-demo-sheet-out"
    >
      <StatusBar />
      <div className="flex h-13 shrink-0 items-center gap-2 px-4">
        <button type="button" aria-label="닫기" onClick={onClose} className="cursor-pointer">
          <Icon name="close" size={26} />
        </button>
        <h2 className="flex flex-1 items-center justify-center gap-1 text-title">
          최근 항목
          <Icon name="down" size={16} />
        </h2>
        <button
          type="button"
          disabled={selected.length === 0}
          onClick={() => onSubmit(selected)}
          className="cursor-pointer text-title text-demo-primary disabled:opacity-40"
        >
          완료
        </button>
      </div>
      <ul className="grid min-h-0 flex-1 scrollbar-none grid-cols-3 content-start gap-[3px] overflow-y-auto">
        <li>
          <button
            type="button"
            aria-label="카메라로 촬영"
            onClick={onOpenCamera}
            className="flex aspect-square w-full cursor-pointer items-center justify-center bg-demo-surface text-demo-description"
          >
            <Icon name="camera" size={28} />
          </button>
        </li>
        {ALBUM_PHOTOS.map((photo) => {
          const order = selected.indexOf(photo) + 1;
          return (
            <li key={photo.src}>
              <button
                type="button"
                aria-label={photo.title}
                aria-pressed={order > 0}
                onClick={() => toggle(photo)}
                className="relative block aspect-square w-full cursor-pointer"
              >
                <Photo src={photo.src} alt="" width={160} height={160} className="size-full" />
                {order > 0 && <span className="absolute inset-0 border-3 border-demo-primary" />}
                <span
                  className={`absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full text-caption font-medium text-white ${order > 0 ? "bg-demo-primary" : "border-[1.5px] border-white bg-black/18"}`}
                >
                  {order || ""}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <FixedFooter>
        <Button disabled={selected.length === 0} onClick={() => onSubmit(selected)}>
          {selected.length}장 첨부하기
        </Button>
      </FixedFooter>
      <HomeIndicator />
    </section>
  );
}
