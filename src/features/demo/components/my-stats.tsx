"use client";

import Link from "next/link";

import { COMPANIES } from "@/features/demo/data/companies";
import { useDemoStore } from "@/features/demo/stores/demo-store";

import { Icon, type IconName } from "./icon";

export function MyStats() {
  const { hasRequested, likedCompanyIds, myReview } = useDemoStore();

  const stats: {
    label: string;
    count: number;
    href: string;
    icon: IconName;
    iconClassName?: string;
  }[] = [
    {
      label: "받은 견적",
      count: hasRequested ? COMPANIES.length : 0,
      href: "/quotes",
      icon: "quote",
    },
    { label: "예약", count: 1, href: "/move", icon: "truck" },
    { label: "찜한 업체", count: likedCompanyIds.length, href: "/my/likes", icon: "heart" },
    {
      label: "내 리뷰",
      count: myReview ? 1 : 0,
      href: "/my/reviews",
      icon: "star",
      iconClassName: "text-demo-star",
    },
  ];

  return (
    <ul className="flex rounded-xl bg-white py-4.5">
      {stats.map((stat) => (
        <li key={stat.label} className="flex-1">
          <Link href={stat.href} className="flex flex-col items-center gap-1">
            <Icon name={stat.icon} className={stat.iconClassName} />
            <span className="text-caption text-demo-description">{stat.label}</span>
            <strong className="text-title">{stat.count}</strong>
          </Link>
        </li>
      ))}
    </ul>
  );
}
