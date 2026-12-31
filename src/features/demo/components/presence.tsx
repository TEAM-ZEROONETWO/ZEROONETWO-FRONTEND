"use client";

import { type ReactNode, useEffect, useState } from "react";

/** globals.css의 demo-*-out 애니메이션 길이와 맞춘다. */
const EXIT_DURATION = 200;

/** 시트나 사진 보기가 닫힐 때, 사라지는 애니메이션이 끝날 때까지 화면에 남겨 둔다. */
export function Presence({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(children);
  if (children && children !== shown) setShown(children);
  const isClosing = !children && Boolean(shown);

  useEffect(() => {
    if (!isClosing) return;
    const remove = () => setShown(null);
    const timer = setTimeout(remove, EXIT_DURATION);
    return () => {
      clearTimeout(timer);
      // 닫히는 중에 다른 화면으로 가도, 돌아왔을 때 다시 보이지 않게 한다.
      remove();
    };
  }, [isClosing]);

  return (
    <div className="contents" data-closing={isClosing || undefined} inert={isClosing}>
      {children || shown}
    </div>
  );
}
