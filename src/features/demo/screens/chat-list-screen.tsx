import Link from "next/link";

import { TabHeader } from "@/features/demo/components/header";
import { Photo } from "@/features/demo/components/photo";
import { Screen } from "@/features/demo/components/screen";
import { TabBar } from "@/features/demo/components/tab-bar";
import { CHATS } from "@/features/demo/data/chats";
import { findCompany } from "@/features/demo/data/companies";

export function ChatListScreen() {
  return (
    <Screen header={<TabHeader title="채팅" />} footer={<TabBar active="chats" />}>
      <ul className="pb-22">
        {CHATS.map((chat) => {
          const company = findCompany(chat.companyId);
          if (!company) return null;
          return (
            <li key={chat.companyId}>
              <Link href={`/chats/${chat.companyId}`} className="flex h-19 items-center gap-3 px-4">
                <Photo
                  src={company.photo}
                  alt=""
                  width={52}
                  height={52}
                  className="size-13 rounded-full"
                />
                <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
                  <span className="flex items-center justify-between">
                    <span className="text-title">{company.name}</span>
                    <span className="text-caption text-demo-caption">{chat.updatedAt}</span>
                  </span>
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`flex-1 truncate text-body ${chat.unreadCount > 0 ? "" : "text-demo-description"}`}
                    >
                      {chat.messages.at(-1)?.text}
                    </span>
                    {chat.unreadCount > 0 && (
                      <span
                        aria-label={`안 읽은 메시지 ${chat.unreadCount}개`}
                        className="flex size-5 items-center justify-center rounded-full bg-demo-fail text-label font-medium text-white"
                      >
                        {chat.unreadCount}
                      </span>
                    )}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Screen>
  );
}
