import Image from "next/image";
import Link from "next/link";

import { Photo } from "@/features/demo/components/photo";
import { HomeIndicator } from "@/features/demo/components/screen";
import type { PushNotification } from "@/features/demo/data/notifications";

export function PushScreen({ push }: { push: PushNotification }) {
  return (
    <main className="relative h-full overflow-hidden text-white">
      <Photo
        src="/demo/photos/lock-screen.webp"
        alt=""
        width={514}
        height={1200}
        className="absolute inset-0 size-full"
      />
      <div aria-hidden className="absolute inset-0 bg-demo-lock-shade/12" />
      <Image
        src="/demo/status-bar-lock.svg"
        alt=""
        width={375}
        height={50}
        loading="eager"
        className="absolute top-0 hidden sm:block"
      />

      <div className="relative flex flex-col items-center pt-19">
        <p className="flex items-center gap-[7px] text-[20px]/6 font-medium tracking-[-0.02em]">
          {push.date}
          <Image src="/demo/lock-cloud.svg" alt="흐림" width={21} height={15} className="ml-2" />
          {push.temperature}
        </p>
        <p className="-mt-[9px] font-(family-name:--font-clock) text-[116px]/[126px] font-bold tracking-[-0.03em] text-white/68">
          {push.clock}
        </p>
      </div>

      <div className="absolute inset-x-2 bottom-11.5 flex flex-col gap-4">
        <Link
          href={push.href}
          className="flex animate-demo-rise items-center gap-3 rounded-3xl border border-white/30 bg-white/56 p-3.5 text-demo-title backdrop-blur-lg [animation-delay:250ms]"
        >
          <Image src="/demo/app-icon.svg" alt="짐줘" width={40} height={40} />
          <span className="flex flex-1 flex-col gap-px">
            <span className="flex items-center justify-between">
              <strong className="text-[15px]/[21px] font-bold tracking-[-0.02em]">
                {push.title}
              </strong>
              <span className="text-caption text-demo-lock-caption">지금</span>
            </span>
            <span className="text-body">{push.text}</span>
          </span>
        </Link>
        <div aria-hidden className="flex justify-between px-9">
          {[
            { src: "/demo/lock-torch.svg", width: 14, height: 31 },
            { src: "/demo/lock-camera.svg", width: 28, height: 22 },
          ].map((control) => (
            <span
              key={control.src}
              className="flex size-14 items-center justify-center rounded-full border border-white/20 bg-white/12 opacity-85 backdrop-blur-xs"
            >
              <Image {...control} alt="" />
            </span>
          ))}
        </div>
      </div>
      <HomeIndicator tone="light" />
    </main>
  );
}
