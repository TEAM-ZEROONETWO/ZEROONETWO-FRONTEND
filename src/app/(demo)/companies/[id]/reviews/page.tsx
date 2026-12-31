import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { COMPANIES, findCompany } from "@/features/demo/data/companies";
import { CompanyReviewListScreen } from "@/features/demo/screens/company-review-list-screen";

export const metadata: Metadata = { title: "업체 리뷰" };

// 빌드할 때 모두 만들어 두는 화면이라 기다리는 동안 보여 줄 화면이 필요 없다.
export const instant = false;

export function generateStaticParams() {
  return COMPANIES.map(({ id }) => ({ id }));
}

export default async function Page({ params }: PageProps<"/companies/[id]/reviews">) {
  const company = findCompany((await params).id);
  if (!company) notFound();

  return <CompanyReviewListScreen company={company} />;
}
