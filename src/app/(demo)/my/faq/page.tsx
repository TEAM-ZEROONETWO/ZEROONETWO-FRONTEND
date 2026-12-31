import type { Metadata } from "next";

import { FAQS } from "@/features/demo/data/my";
import { HelpScreen } from "@/features/demo/screens/help-screen";

export const metadata: Metadata = { title: "자주 묻는 질문" };

export default function Page() {
  return <HelpScreen title="자주 묻는 질문" items={FAQS} />;
}
