"use client";

import { type PointerEvent, type ReactNode, type RefObject, useRef } from "react";

const DRAG_THRESHOLD = 5;

interface HorizontalScrollProps {
  children: ReactNode;
  className?: string;
  /** 한 번에 한 장씩 멈춘다. 자식 하나의 너비가 이 영역과 같아야 한다. */
  isPaged?: boolean;
  scrollRef?: RefObject<HTMLDivElement | null>;
  onScroll?: () => void;
}

/** 가로로 넘기는 영역. 터치와 트랙패드는 브라우저가 처리하고, 마우스로 끄는 동작만 더한다. */
export function HorizontalScroll({
  children,
  className = "",
  isPaged = false,
  scrollRef,
  onScroll,
}: HorizontalScrollProps) {
  const ownRef = useRef<HTMLDivElement>(null);
  const ref = scrollRef ?? ownRef;
  const hasDragged = useRef(false);

  const startDrag = (event: PointerEvent) => {
    hasDragged.current = false;
    const area = ref.current;
    if (!area || event.pointerType !== "mouse" || event.button !== 0) return;

    const startX = event.clientX;
    const startLeft = area.scrollLeft;

    const drag = (move: globalThis.PointerEvent) => {
      const distance = move.clientX - startX;
      if (!hasDragged.current && Math.abs(distance) < DRAG_THRESHOLD) return;
      hasDragged.current = true;
      area.style.scrollSnapType = "none";
      area.scrollLeft = startLeft - distance;
    };

    const endDrag = () => {
      window.removeEventListener("pointermove", drag);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      if (!isPaged || !hasDragged.current) return;

      const width = area.clientWidth;
      const moved = area.scrollLeft - startLeft;
      const startPage = Math.round(startLeft / width);
      const page = Math.abs(moved) > width / 5 ? startPage + Math.sign(moved) : startPage;
      area.scrollTo({ left: page * width, behavior: "smooth" });
      // 바로 되돌리면 부드럽게 넘어가지 않고 튄다.
      setTimeout(() => area.style.removeProperty("scroll-snap-type"), 500);
    };

    window.addEventListener("pointermove", drag);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
  };

  return (
    <div
      ref={ref}
      onPointerDown={startDrag}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        // 끌다가 놓은 자리의 링크나 버튼이 눌리지 않게 한다.
        if (!hasDragged.current) return;
        event.preventDefault();
        event.stopPropagation();
      }}
      onScroll={onScroll}
      className={`scrollbar-none overflow-x-auto overscroll-x-contain select-none ${isPaged ? "snap-x snap-mandatory" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
