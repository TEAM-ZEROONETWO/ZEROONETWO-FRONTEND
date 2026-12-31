import type { ChatMessage, ChatPhoto } from "@/features/demo/data/chats";

import { Photo } from "./photo";

interface ChatBubbleProps {
  message: ChatMessage;
  /** 방금 보낸 말 */
  isNew: boolean;
  onOpenPhoto: (photos: ChatPhoto[], index: number) => void;
}

export function ChatBubble({ message, isNew, onOpenPhoto }: ChatBubbleProps) {
  const isMine = message.from === "me";

  return (
    <div
      className={`flex items-end gap-1.5 ${isMine ? "flex-row-reverse" : ""} ${isNew ? "animate-demo-rise" : ""}`}
    >
      {message.text && (
        <p
          className={`max-w-[248px] rounded-demo-lg text-body wrap-anywhere ${isMine ? "rounded-tr-sm bg-demo-primary-strong px-demo-inset py-3.5 text-white shadow-demo-bubble" : "rounded-tl-demo-xs bg-white px-3.5 py-2.5"}`}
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
