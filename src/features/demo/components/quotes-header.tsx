import Link from "next/link";

import { TabHeader } from "./header";

const TABS = [
  { id: "requests", label: "요청 현황", href: "/quotes" },
  { id: "bookings", label: "예약 일정", href: "/quotes/bookings" },
];

export function QuotesHeader({ active }: { active: "requests" | "bookings" }) {
  return (
    <>
      <TabHeader title="받은 견적" />
      <nav
        aria-label="받은 견적 메뉴"
        className="flex h-11 shrink-0 gap-[23px] border-b border-demo-line bg-white px-4"
      >
        {TABS.map((tab) => (
          <Link
            key={tab.id}
            href={tab.href}
            aria-current={tab.id === active ? "page" : undefined}
            className={`-mb-px flex items-center border-b-2 ${tab.id === active ? "border-demo-title text-title" : "border-transparent text-body text-demo-caption"}`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
