"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { Icon } from "./icon";

interface BottomSheetProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

export function BottomSheet({ title, onClose, children, className = "" }: BottomSheetProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // 시트가 아래에서 올라오는 중이라, 그냥 초점을 주면 화면이 시트 쪽으로 밀린다.
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end">
      <div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 animate-demo-fade-in bg-demo-title/45 in-data-closing:animate-demo-fade-out"
      />
      <section
        role="dialog"
        aria-modal
        aria-label={title}
        className={`relative flex max-h-[calc(100%-60px)] animate-demo-sheet-in flex-col overflow-y-auto rounded-t-demo-lg bg-white pt-7 in-data-closing:animate-demo-sheet-out ${className}`}
      >
        <div className="flex shrink-0 items-center justify-between px-demo-inset pb-3">
          <h2 className="text-title-lg">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="cursor-pointer"
          >
            <Icon name="close" size={28} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
