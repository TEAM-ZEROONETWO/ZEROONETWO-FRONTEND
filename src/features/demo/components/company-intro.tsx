"use client";

import { useState } from "react";

import { COMPANY_INTRO, COMPANY_INTRO_MORE } from "@/features/demo/data/company-detail";

import { Icon } from "./icon";

export function CompanyIntro() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <p className="text-body whitespace-pre-line">
        {isOpen ? `${COMPANY_INTRO}\n${COMPANY_INTRO_MORE}` : COMPANY_INTRO}
      </p>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-11 cursor-pointer items-center justify-center gap-1 rounded-md border border-demo-line text-body font-medium"
      >
        {isOpen ? "소개글 접기" : "소개글 전체 보기"}
        <Icon name="down" size={16} className={isOpen ? "rotate-180" : ""} />
      </button>
    </>
  );
}
