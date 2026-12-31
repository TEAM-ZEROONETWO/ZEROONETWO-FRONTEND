import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CHATS } from "@/features/demo/data/chats";
import { findCompany } from "@/features/demo/data/companies";
import { ChatScreen } from "@/features/demo/screens/chat-screen";

export const metadata: Metadata = { title: "업체 채팅" };

// 빌드할 때 모두 만들어 두는 화면이라 기다리는 동안 보여 줄 화면이 필요 없다.
export const instant = false;

export function generateStaticParams() {
  return CHATS.map(({ companyId }) => ({ id: companyId }));
}

export default async function Page({ params }: PageProps<"/chats/[id]">) {
  const { id } = await params;
  const chat = CHATS.find(({ companyId }) => companyId === id);
  const company = findCompany(id);
  if (!chat || !company) notFound();

  return <ChatScreen chat={chat} company={company} />;
}
