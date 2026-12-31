import type { Metadata } from "next";

import { NOTICES } from "@/features/demo/data/my";
import { HelpScreen } from "@/features/demo/screens/help-screen";

export const metadata: Metadata = { title: "공지사항" };

export default function Page() {
  return <HelpScreen title="공지사항" items={NOTICES} />;
}
