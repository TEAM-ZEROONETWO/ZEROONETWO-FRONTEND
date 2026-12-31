"use client";

import Link from "next/link";

import { REQUEST_PROGRESS, useDemoStore } from "@/features/demo/stores/demo-store";

import { Icon } from "./icon";
import { Divider } from "./screen";

export function RequestDraftCard() {
  const { request, hasRequested } = useDemoStore();
  const progress = REQUEST_PROGRESS[request.step];

  if (hasRequested) return null;

  return (
    <>
      <Divider />
      <section className="flex flex-col gap-4 px-4 py-6">
        <h2 className="text-title">작성 중인 요청</h2>
        <div className="flex items-center gap-6">
          <div className="flex flex-1 flex-col gap-2.5">
            <p className="flex items-center gap-1.5 text-body font-medium">
              {request.service}
              <span className="rounded-demo-xs bg-demo-surface px-1.5 py-px text-caption text-demo-description">
                {progress}%
              </span>
            </p>
            <div className="h-1 rounded-xs bg-demo-line">
              <div
                className="h-full rounded-xs bg-demo-primary"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <Link
            href="/request"
            className="flex items-center gap-0.5 text-caption font-medium text-demo-primary"
          >
            이어가기
            <Icon name="next" size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
