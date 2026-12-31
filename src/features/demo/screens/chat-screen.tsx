"use client";

import Link from "next/link";
import { type FormEvent, Fragment, useEffect, useRef, useState } from "react";

import { AlbumPicker } from "@/features/demo/components/album-picker";
import { BottomSheet } from "@/features/demo/components/bottom-sheet";
import { CameraView } from "@/features/demo/components/camera-view";
import { SubHeader } from "@/features/demo/components/header";
import { Icon } from "@/features/demo/components/icon";
import { Photo } from "@/features/demo/components/photo";
import { PhotoInput } from "@/features/demo/components/photo-input";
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

const ATTACH_ROW = "flex h-14 w-full cursor-pointer items-center gap-3.5 text-body font-medium";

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
              <Message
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
          <BottomSheet title="사진 첨부" onClose={() => setPanel(null)}>
            <div className="px-[19px] pb-10">
              <button
                type="button"
                onClick={() => setPanel({ type: "camera" })}
                className={ATTACH_ROW}
              >
                <Icon name="camera" className="text-demo-description" />
                카메라로 촬영
                <Icon name="next" size={18} className="ml-auto" />
              </button>
              <button
                type="button"
                onClick={() => setPanel({ type: "album" })}
                className={ATTACH_ROW}
              >
                <Icon name="image" className="text-demo-description" />
                앨범에서 선택
                <Icon name="next" size={18} className="ml-auto" />
              </button>
              <PhotoInput
                onSelect={(urls) =>
                  sendPhotos(urls.map((src) => ({ src, title: "첨부한 사진", takenAt: "" })))
                }
                className={ATTACH_ROW}
              >
                <Icon name="note" className="text-demo-description" />
                파일에서 선택
                <Icon name="next" size={18} className="ml-auto" />
              </PhotoInput>
            </div>
          </BottomSheet>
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

interface MessageProps {
  message: ChatMessage;
  /** 방금 보낸 말 */
  isNew: boolean;
  onOpenPhoto: (photos: ChatPhoto[], index: number) => void;
}

function Message({ message, isNew, onOpenPhoto }: MessageProps) {
  const isMine = message.from === "me";

  return (
    <div
      className={`flex items-end gap-1.5 ${isMine ? "flex-row-reverse" : ""} ${isNew ? "animate-demo-rise" : ""}`}
    >
      {message.text && (
        <p
          className={`max-w-[248px] rounded-[20px] text-body wrap-anywhere ${isMine ? "rounded-tr-sm bg-demo-primary-strong px-[19px] py-3.5 text-white shadow-demo-bubble" : "rounded-tl-[3px] bg-white px-3.5 py-2.5"}`}
        >
          {message.text}
        </p>
      )}
      {message.photos && (
        <div className="flex flex-col gap-1.5">
          {message.photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              aria-label={`${photo.title} 크게 보기`}
              onClick={() => onOpenPhoto(message.photos ?? [], index)}
              className="cursor-pointer"
            >
              <Photo
                src={photo.src}
                alt={photo.title}
                width={240}
                height={180}
                className="h-[142px] w-[190px] rounded-xl"
              />
            </button>
          ))}
        </div>
      )}
      <span
        className={`text-label font-medium whitespace-nowrap text-demo-caption ${isMine ? "text-right" : ""}`}
      >
        {message.isRead && <span className="block">읽음</span>}
        {message.time}
      </span>
    </div>
  );
}
