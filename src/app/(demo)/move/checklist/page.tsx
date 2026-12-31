import type { Metadata } from "next";

import { ChecklistScreen } from "@/features/demo/screens/checklist-screen";

export const metadata: Metadata = { title: "짐 체크리스트" };

export default function Page() {
  return <ChecklistScreen />;
}
