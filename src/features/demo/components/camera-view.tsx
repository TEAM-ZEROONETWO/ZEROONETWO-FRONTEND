import { CAMERA_PHOTO } from "@/features/demo/data/chats";

import { Icon } from "./icon";
import { Photo } from "./photo";
import { HomeIndicator, StatusBar } from "./screen";

interface CameraViewProps {
  onClose: () => void;
  onShoot: () => void;
}

/** 시연용 카메라 화면이다. 실제 카메라는 켜지 않고 준비한 사진을 보낸다. */
export function CameraView({ onClose, onShoot }: CameraViewProps) {
  return (
    <section
      role="dialog"
      aria-modal
      aria-label="사진 촬영"
      className="absolute inset-0 z-50 flex animate-demo-fade-in flex-col bg-black text-white in-data-closing:animate-demo-fade-out"
    >
      <StatusBar tone="light" />
      <div className="flex h-[62px] shrink-0 items-center justify-between px-4 pb-1.5">
        <button type="button" aria-label="닫기" onClick={onClose} className="cursor-pointer">
          <Icon name="close" size={28} />
        </button>
        <Icon name="sparkles" />
      </div>
      <div className="relative min-h-0 flex-1 sm:flex-none">
        <Photo
          src={CAMERA_PHOTO.src}
          alt="카메라에 보이는 모니터"
          width={667}
          height={500}
          className="h-full w-full sm:h-[500px]"
        />
        <div aria-hidden className="absolute inset-0 grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }, (_, index) => (
            <span
              key={index}
              className={`border-white/28 ${index % 3 < 2 ? "border-r" : ""} ${index < 6 ? "border-b" : ""}`}
            />
          ))}
        </div>
      </div>
      <div className="flex shrink-0 items-center justify-between px-7 pt-[50px] pb-[72px]">
        <Photo
          src="/demo/photos/monitor-broken-part.webp"
          alt=""
          width={48}
          height={48}
          className="size-12 rounded-lg"
        />
        <button
          type="button"
          aria-label="촬영"
          onClick={onShoot}
          className="size-21 cursor-pointer rounded-full border-3 border-white p-[3px]"
        >
          <span className="block size-full rounded-full bg-white" />
        </button>
        <span className="flex size-12 items-center justify-center rounded-full bg-demo-camera-control">
          <Icon name="refresh" />
        </span>
      </div>
      <HomeIndicator tone="light" />
    </section>
  );
}
