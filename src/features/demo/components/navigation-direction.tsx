"use client";

import { useEffect } from "react";

const setOffset = (offset: string) =>
  document.documentElement.style.setProperty("--demo-screen-from", offset);

/** 들어갈 때는 오른쪽, 돌아올 때는 왼쪽에서 화면이 나오게 한다. 탭끼리는 옆으로 움직이지 않는다. */
export function NavigationDirection() {
  useEffect(() => {
    const goForward = (event: MouseEvent) => {
      const isTab = event.target instanceof Element && event.target.closest("nav");
      setOffset(isTab ? "0px" : "28px");
    };
    const goBack = () => setOffset("-28px");

    window.addEventListener("click", goForward, true);
    window.addEventListener("popstate", goBack);
    return () => {
      window.removeEventListener("click", goForward, true);
      window.removeEventListener("popstate", goBack);
    };
  }, []);

  return null;
}
