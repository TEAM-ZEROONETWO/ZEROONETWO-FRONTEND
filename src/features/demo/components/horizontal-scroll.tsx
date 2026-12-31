"use client";

import { type PointerEvent, type ReactNode, type RefObject, useRef } from "react";

const DRAG_THRESHOLD = 5;
/** 놓은 뒤 1ms마다 남는 속도의 비율 */
const FRICTION = 0.996;
const MIN_SPEED = 0.02;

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
  const glideFrame = useRef(0);

  const stopGlide = () => cancelAnimationFrame(glideFrame.current);

  /** 놓은 속도(px/ms)로 조금 더 미끄러지다 멈춘다. */
  const glide = (area: HTMLElement, startSpeed: number) => {
    let speed = startSpeed;
    let position = area.scrollLeft;
    let lastTime = performance.now();

    const step = (time: number) => {
      const elapsed = Math.max(0, time - lastTime);
      lastTime = time;
      position += speed * elapsed;
      speed *= FRICTION ** elapsed;
      area.scrollLeft = position;
      const isAtEdge = position <= 0 || position >= area.scrollWidth - area.clientWidth;
      if (Math.abs(speed) > MIN_SPEED && !isAtEdge)
        glideFrame.current = requestAnimationFrame(step);
    };
    glideFrame.current = requestAnimationFrame(step);
  };

  const startDrag = (event: PointerEvent) => {
    stopGlide();
    hasDragged.current = false;
    const area = ref.current;
    if (!area || event.pointerType !== "mouse" || event.button !== 0) return;

    const startX = event.clientX;
    const startLeft = area.scrollLeft;
    let speed = 0;
    let lastX = startX;
    let lastTime = event.timeStamp;

    const drag = (move: globalThis.PointerEvent) => {
      const distance = move.clientX - startX;
      if (!hasDragged.current && Math.abs(distance) < DRAG_THRESHOLD) return;
      hasDragged.current = true;
      area.style.scrollSnapType = "none";
      area.scrollLeft = startLeft - distance;

      const elapsed = move.timeStamp - lastTime;
      if (elapsed > 0) speed = 0.6 * ((lastX - move.clientX) / elapsed) + 0.4 * speed;
      lastX = move.clientX;
      lastTime = move.timeStamp;
    };

    const endDrag = (end: globalThis.PointerEvent) => {
      window.removeEventListener("pointermove", drag);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      if (!hasDragged.current) return;
      if (!isPaged) {
        // 잠깐 멈췄다가 놓으면 미끄러지지 않는다.
        if (end.timeStamp - lastTime < 80) glide(area, speed);
        return;
      }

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
      onWheel={stopGlide}
      onScroll={onScroll}
      className={`scrollbar-none overflow-x-auto overscroll-x-contain select-none ${isPaged ? "snap-x snap-mandatory" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
