"use client";

import Link from "next/link";

import { CompanySummary } from "@/features/demo/components/company-summary";
import { SubHeader } from "@/features/demo/components/header";
import { LikeButton } from "@/features/demo/components/like-button";
import { Screen } from "@/features/demo/components/screen";
import { COMPANIES } from "@/features/demo/data/companies";
import { useDemoStore } from "@/features/demo/stores/demo-store";

export function LikesScreen() {
  const likedCompanyIds = useDemoStore((state) => state.likedCompanyIds);
  const companies = COMPANIES.filter((company) => likedCompanyIds.includes(company.id));

  return (
    <Screen header={<SubHeader title="찜한 업체" backHref="/my" />}>
      {companies.length === 0 && (
        <p className="pt-58 text-center text-body">아직 찜한 업체가 없어요</p>
      )}
      <ul>
        {companies.map((company) => (
          <li key={company.id} className="relative border-b border-demo-line">
            <Link href={`/companies/${company.id}`} className="block">
              <CompanySummary company={company} />
            </Link>
            <span className="absolute top-4 right-4">
              <LikeButton companyId={company.id} />
            </span>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
