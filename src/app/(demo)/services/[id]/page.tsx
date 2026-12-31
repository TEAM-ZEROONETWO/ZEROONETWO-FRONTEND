import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { findService, SERVICES } from "@/features/demo/data/services";
import { ServiceScreen } from "@/features/demo/screens/service-screen";

export const metadata: Metadata = { title: "서비스 상세" };

// 빌드할 때 모두 만들어 두는 화면이라 기다리는 동안 보여 줄 화면이 필요 없다.
export const instant = false;

export function generateStaticParams() {
  return SERVICES.map(({ id }) => ({ id }));
}

export default async function Page({ params }: PageProps<"/services/[id]">) {
  const service = findService((await params).id);
  if (!service) notFound();

  return <ServiceScreen service={service} />;
}
