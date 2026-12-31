"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/features/demo/components/button";
import { CompanySummary } from "@/features/demo/components/company-summary";
import { Icon } from "@/features/demo/components/icon";
import { QuotesHeader } from "@/features/demo/components/quotes-header";
import { Divider, Screen } from "@/features/demo/components/screen";
import { ServiceSheet } from "@/features/demo/components/service-sheet";
import { TabBar } from "@/features/demo/components/tab-bar";
import { COMPANIES, formatPrice } from "@/features/demo/data/companies";
import { useDemoStore } from "@/features/demo/stores/demo-store";

export function QuotesScreen() {
  const hasRequested = useDemoStore((state) => state.hasRequested);

  return hasRequested ? <QuoteList /> : <EmptyQuotes />;
}

function EmptyQuotes() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <>
      <Screen
        header={<QuotesHeader active="requests" />}
        footer={<TabBar active="quotes" />}
        mainClassName="flex flex-col items-center justify-center gap-6 bg-demo-surface pb-22"
      >
        <p className="text-body">필요한 서비스를 골라 견적을 받아 보세요</p>
        <Button size="sm" onClick={() => setIsSheetOpen(true)} className="px-7">
          시작하기
        </Button>
      </Screen>
      {isSheetOpen && <ServiceSheet onClose={() => setIsSheetOpen(false)} />}
    </>
  );
}

function QuoteList() {
  return (
    <Screen header={<QuotesHeader active="requests" />} footer={<TabBar active="quotes" />}>
      <Link
        href="/request/done"
        className="mx-4 my-4 flex items-center gap-2 rounded-xl bg-demo-surface px-4 py-3.5"
      >
        <span className="flex flex-1 flex-col gap-0.5">
          <span className="text-body font-medium">12월 15일 (화) 오전 · 포장이사</span>
          <span className="text-caption text-demo-description">
            전주 완산구 → 서울 신촌동 · 짐 7개
          </span>
        </span>
        <Icon name="next" size={20} className="text-demo-caption" />
      </Link>
      <Divider />
      <div className="flex items-center justify-between px-4 pt-4 pb-1">
        <h2 className="text-title">
          도착한 견적 <span className="text-demo-primary">{COMPANIES.length}</span>
        </h2>
        <span className="flex items-center gap-0.5 text-caption font-medium text-demo-description">
          낮은 가격순
          <Icon name="down" size={16} />
        </span>
      </div>
      <ul className="pb-27">
        {COMPANIES.map((company) => (
          <li key={company.id} className="border-b border-demo-line">
            <Link href={`/companies/${company.id}`} className="block pb-4">
              <CompanySummary company={company} />
              <div className="flex flex-col gap-3 px-4">
                <p className="rounded-lg bg-demo-surface px-3 py-2.5 text-caption text-demo-description">
                  {company.quote.message}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-caption text-demo-caption">{company.quote.receivedAt}</span>
                  <strong className="text-title-lg">{formatPrice(company.quote.price)}</strong>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
