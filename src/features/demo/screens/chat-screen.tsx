"use client";

import Link from "next/link";
import { type FormEvent, Fragment, useEffect, useRef, useState } from "react";

import { AlbumPicker } from "@/features/demo/components/album-picker";
import { AttachSheet } from "@/features/demo/components/attach-sheet";
import { CameraView } from "@/features/demo/components/camera-view";
import { ChatBubble } from "@/features/demo/components/chat-bubble";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { Photo } from "@/features/demo/components/photo";
import { PhotoViewer } from "@/features/demo/components/photo-viewer";
import { Presence } from "@/features/demo/components/presence";
import { Screen } from "@/features/demo/components/screen";
import {
  CAMERA_PHOTO,
  type Chat,
  type ChatMessage,
  type ChatPhoto,
} from "@/features/demo/data/chats";
import type { Company } from "@/features/demo/data/companies";

type Panel =
  | { type: "attach" | "camera" | "album" }
  | { type: "viewer"; photos: ChatPhoto[]; index: number }
  | null;

export function ChatScreen({ chat, company }: { chat: Chat; company: Company }) {
  const [messages, setMessages] = useState(chat.messages);
  const [draft, setDraft] = useState("");
  const [panel, setPanel] = useState<Panel>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const hasSent = messages.length > chat.messages.length;

  useEffect(() => {
    if (hasSent)
      endRef.current
        ?.closest("main")
        ?.scrollTo({ top: endRef.current.offsetTop, behavior: "smooth" });
  }, [hasSent, messages]);

  const send = (content: Pick<ChatMessage, "text" | "photos">) => {
    const time = new Date().toLocaleTimeString("ko-KR", { hour: "numeric", minute: "2-digit" });
    setMessages((prev) => [...prev, { id: String(prev.length + 1), from: "me", time, ...content }]);
  };

  const sendText = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    send({ text });
    setDraft("");
  };

  const sendPhotos = (photos: ChatPhoto[]) => {
    send({ photos });
    setPanel(null);
  };

  return (
    <>
      <Screen
        header={<SubHeader title={company.name} backHref="/chats" />}
        mainClassName="bg-demo-chat"
        footer={
          <form
            onSubmit={sendText}
            className="flex shrink-0 items-center gap-2.5 bg-white px-4 pt-2.5 pb-7.5"
          >
            <button
              type="button"
              aria-label="사진 첨부"
              onClick={() => setPanel({ type: "attach" })}
              className="cursor-pointer text-demo-description"
            >
              <Icon name="camera" />
            </button>
            <input
              aria-label="메시지"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="메시지를 입력하세요"
              className="h-11 min-w-0 flex-1 rounded-full bg-demo-surface px-4 text-body outline-none placeholder:text-demo-caption"
            />
            <button type="submit" aria-label="보내기" className="cursor-pointer text-demo-primary">
              <Icon name="send" />
            </button>
          </form>
        }
      >
        <div className="flex flex-col gap-2 px-4 pt-3 pb-5">
          {chat.booking && (
            <Link
              href="/move"
              className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-caption"
            >
              <Photo
                src={company.photo}
                alt=""
                width={36}
                height={36}
                className="size-9 rounded-full"
              />
              <span className="flex-1">
                <span className="block font-medium">12월 15일 (화) 오전 · 포장이사</span>
                <span className="block text-demo-caption">{chat.booking}</span>
              </span>
              <Icon name="next" size={18} className="text-demo-caption" />
            </Link>
          )}
          {messages.map((message, index) => (
            <Fragment key={message.id}>
              {message.dateLabel && (
                <p className="pt-1.5 pb-0.5 text-center text-caption font-medium text-demo-caption">
                  {message.dateLabel}
                </p>
              )}
              <ChatBubble
                message={message}
                isNew={index >= chat.messages.length}
                onOpenPhoto={(photos, index) => setPanel({ type: "viewer", photos, index })}
              />
            </Fragment>
          ))}
        </div>
        <div ref={endRef} />
      </Screen>

      <Presence>
        {panel?.type === "attach" && (
          <AttachSheet
            onClose={() => setPanel(null)}
            onOpenCamera={() => setPanel({ type: "camera" })}
            onOpenAlbum={() => setPanel({ type: "album" })}
            onSubmit={sendPhotos}
          />
        )}
      </Presence>
      <Presence>
        {panel?.type === "camera" && (
          <CameraView onClose={() => setPanel(null)} onShoot={() => sendPhotos([CAMERA_PHOTO])} />
        )}
      </Presence>
      <Presence>
        {panel?.type === "album" && (
          <AlbumPicker
            onClose={() => setPanel(null)}
            onOpenCamera={() => setPanel({ type: "camera" })}
            onSubmit={sendPhotos}
          />
        )}
      </Presence>
      <Presence>
        {panel?.type === "viewer" && (
          <PhotoViewer
            photos={panel.photos}
            initialIndex={panel.index}
            onClose={() => setPanel(null)}
          />
        )}
      </Presence>
    </>
  );
}
