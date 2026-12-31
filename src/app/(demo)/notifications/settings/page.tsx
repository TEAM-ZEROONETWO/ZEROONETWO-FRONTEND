import type { Metadata } from "next";

import { NotificationSettingsScreen } from "@/features/demo/screens/notification-settings-screen";

export const metadata: Metadata = { title: "알림 설정" };

export default function Page() {
  return <NotificationSettingsScreen />;
}
