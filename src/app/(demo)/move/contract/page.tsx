import type { Metadata } from "next";

import { ContractScreen } from "@/features/demo/screens/contract-screen";

export const metadata: Metadata = { title: "견적서와 계약 내용" };

export default function Page() {
  return <ContractScreen />;
}
