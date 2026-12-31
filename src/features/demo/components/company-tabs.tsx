"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";

import { HorizontalScroll } from "./horizontal-scroll";

interface CompanyTabsProps {
  tabs: { id: string; label: string }[];
}

/** 누르면 그 내용으로 내려가고, 화면을 내리면 지금 보는 내용이 표시된다. */
export function CompanyTabs({ tabs }: CompanyTabsProps) {
  const navRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(tabs[0].id);

  useEffect(() => {
    const nav = navRef.current;
    const main = nav?.closest("main");
    if (!nav || !main) return;

    const updateActive = () => {
      const line = nav.getBoundingClientRect().bottom + 8;
      const passed = tabs.filter((tab) => {
        const section = document.getElementById(tab.id);
        return section && section.getBoundingClientRect().top <= line;
      });
      const isAtEnd = main.scrollTop + main.clientHeight >= main.scrollHeight - 2;
      setActiveId((isAtEnd ? tabs.at(-1) : passed.at(-1))?.id ?? tabs[0].id);
    };

    main.addEventListener("scroll", updateActive, { passive: true });
    return () => main.removeEventListener("scroll", updateActive);
  }, [tabs]);

  useEffect(() => {
    const area = scrollRef.current;
    const tab = area?.querySelector<HTMLElement>("[aria-current]");
    if (!area || !tab) return;
    const center = tab.offsetLeft - area.offsetLeft - (area.clientWidth - tab.offsetWidth) / 2;
    area.scrollTo({ left: center, behavior: "smooth" });
  }, [activeId]);

  const goTo = (event: MouseEvent, id: string) => {
    const nav = navRef.current;
    const main = nav?.closest("main");
    const section = document.getElementById(id);
    if (!nav || !main || !section) return;

    event.preventDefault();
    const distance = section.getBoundingClientRect().top - main.getBoundingClientRect().top;
    main.scrollTo({ top: main.scrollTop + distance - nav.offsetHeight, behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      aria-label="업체 상세 메뉴"
      className="sticky top-0 z-10 border-b border-demo-line bg-white"
    >
      <HorizontalScroll scrollRef={scrollRef}>
        <div className="flex w-max gap-6 px-4 text-body whitespace-nowrap text-demo-caption">
          {tabs.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={(event) => goTo(event, tab.id)}
              aria-current={tab.id === activeId ? "true" : undefined}
              className={`border-b-2 pt-2.5 pb-2 ${tab.id === activeId ? "border-demo-title font-medium text-demo-title" : "border-transparent"}`}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </HorizontalScroll>
    </nav>
  );
}
