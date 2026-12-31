import type { Metadata } from "next";

import { ChatListScreen } from "@/features/demo/screens/chat-list-screen";

export const metadata: Metadata = { title: "채팅" };

export default function Page() {
  return <ChatListScreen />;
}
