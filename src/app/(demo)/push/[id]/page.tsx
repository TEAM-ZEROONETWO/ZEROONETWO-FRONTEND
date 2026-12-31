import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PUSH_NOTIFICATIONS } from "@/features/demo/data/notifications";
import { PushScreen } from "@/features/demo/screens/push-screen";

export const metadata: Metadata = { title: "푸시 알림" };

export function generateStaticParams() {
  return PUSH_NOTIFICATIONS.map(({ id }) => ({ id }));
}

export default async function Page({ params }: PageProps<"/push/[id]">) {
  const { id } = await params;
  const push = PUSH_NOTIFICATIONS.find((notification) => notification.id === id);
  if (!push) notFound();

  return <PushScreen push={push} />;
}
