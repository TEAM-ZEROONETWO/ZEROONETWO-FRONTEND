import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PUSH_NOTIFICATIONS } from "@/features/demo/data/notifications";
import { PushScreen } from "@/features/demo/screens/push-screen";

export const metadata: Metadata = { title: "푸시 알림" };

// 빌드할 때 모두 만들어 두는 화면이라 기다리는 동안 보여 줄 화면이 필요 없다.
export const instant = false;

export function generateStaticParams() {
  return PUSH_NOTIFICATIONS.map(({ id }) => ({ id }));
}

export default async function Page({ params }: PageProps<"/push/[id]">) {
  const { id } = await params;
  const push = PUSH_NOTIFICATIONS.find((notification) => notification.id === id);
  if (!push) notFound();

  return <PushScreen push={push} />;
}
