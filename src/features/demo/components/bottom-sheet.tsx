"use client";

import { type ReactNode, useEffect } from "react";

import { Icon } from "./icon";

interface BottomSheetProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

export function BottomSheet({ title, onClose, children, className = "" }: BottomSheetProps) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end">
      <div aria-hidden onClick={onClose} className="absolute inset-0 bg-demo-title/45" />
      <section
        role="dialog"
        aria-modal
        aria-label={title}
        className={`relative flex max-h-[calc(100%-60px)] flex-col overflow-y-auto rounded-t-[20px] bg-white pt-7 ${className}`}
      >
        <div className="flex shrink-0 items-center justify-between px-[19px] pb-3">
          <h2 className="text-title-lg">{title}</h2>
          <button
            type="button"
            aria-label="닫기"
            autoFocus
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
