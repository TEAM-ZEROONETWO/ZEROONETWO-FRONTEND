"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

import { Icon } from "./icon";

interface SubHeaderProps {
  title: string;
  /** 주소로 바로 들어와 이전 화면이 없을 때 갈 곳 */
  backHref?: string;
  children?: ReactNode;
}

export function SubHeader({ title, backHref = "/", children }: SubHeaderProps) {
  const router = useRouter();

  return (
    <header className="flex h-13 shrink-0 items-center bg-white pr-4 pl-3.5">
      <button
        type="button"
        aria-label="뒤로 가기"
        onClick={() => (window.history.length > 1 ? router.back() : router.push(backHref))}
        className="mr-4.5 cursor-pointer"
      >
        <Icon name="back" />
      </button>
      <h1 className="text-title">{title}</h1>
      {children}
    </header>
  );
}

export function TabHeader({ title, logo }: { title: string; logo?: ReactNode }) {
  return (
    <header className="flex h-13 shrink-0 items-center gap-4 bg-white px-4">
      <h1 className="flex-1 text-title-lg">{logo ?? title}</h1>
      <Link href="/notifications" aria-label="알림">
        <Icon name="bell" />
      </Link>
      <Link href="/my" aria-label="마이페이지">
        <Icon name="user" />
      </Link>
    </header>
  );
}
