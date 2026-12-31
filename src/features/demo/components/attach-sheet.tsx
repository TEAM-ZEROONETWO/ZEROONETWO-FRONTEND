import type { ChatPhoto } from "@/features/demo/data/chats";

import { BottomSheet } from "./bottom-sheet";
import { Icon } from "./icon";
import { PhotoInput } from "./photo-input";

const ROW = "flex h-14 w-full cursor-pointer items-center gap-3.5 text-body font-medium";

interface AttachSheetProps {
  onClose: () => void;
  onOpenCamera: () => void;
  onOpenAlbum: () => void;
  onSubmit: (photos: ChatPhoto[]) => void;
}

export function AttachSheet({ onClose, onOpenCamera, onOpenAlbum, onSubmit }: AttachSheetProps) {
  return (
    <BottomSheet title="사진 첨부" onClose={onClose}>
      <div className="px-demo-inset pb-10">
        <button type="button" onClick={onOpenCamera} className={ROW}>
          <Icon name="camera" className="text-demo-description" />
          카메라로 촬영
          <Icon name="next" size={18} className="ml-auto" />
        </button>
        <button type="button" onClick={onOpenAlbum} className={ROW}>
          <Icon name="image" className="text-demo-description" />
          앨범에서 선택
          <Icon name="next" size={18} className="ml-auto" />
        </button>
        <PhotoInput
          onSelect={(urls) =>
            onSubmit(urls.map((src) => ({ src, title: "첨부한 사진", takenAt: "" })))
          }
          className={ROW}
        >
          <Icon name="note" className="text-demo-description" />
          파일에서 선택
          <Icon name="next" size={18} className="ml-auto" />
        </PhotoInput>
      </div>
    </BottomSheet>
  );
}
