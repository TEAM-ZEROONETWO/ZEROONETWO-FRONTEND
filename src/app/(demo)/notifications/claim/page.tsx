import type { Metadata } from "next";

import { CLAIM_NOTIFICATIONS } from "@/features/demo/data/notifications";
import { NotificationListScreen } from "@/features/demo/screens/notification-list-screen";

export const metadata: Metadata = { title: "알림" };

export default function Page() {
  return <NotificationListScreen notifications={CLAIM_NOTIFICATIONS} />;
}
