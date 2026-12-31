import Link from "next/link";

import { Icon, type IconName } from "./icon";

const TABS: { id: string; label: string; href: string; icon: IconName; activeIcon: IconName }[] = [
  { id: "home", label: "홈", href: "/", icon: "house", activeIcon: "house-fill" },
  { id: "quotes", label: "내 견적", href: "/quotes", icon: "quote", activeIcon: "quote-fill" },
  { id: "chats", label: "채팅", href: "/chats", icon: "chat", activeIcon: "chat" },
];

export function TabBar({ active }: { active: "home" | "quotes" | "chats" }) {
  return (
    <nav
      aria-label="하단 메뉴"
      className="absolute inset-x-4 bottom-5.5 z-10 flex h-15.5 rounded-full border border-white/90 bg-white/82 p-1 shadow-demo-tab-bar backdrop-blur-xl"
    >
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex flex-1 flex-col items-center justify-center gap-[3px] rounded-full text-label font-medium ${isActive ? "bg-demo-tab-active/10" : ""}`}
          >
            <Icon name={isActive ? tab.activeIcon : tab.icon} />
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
