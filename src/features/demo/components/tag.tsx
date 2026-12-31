import type { ReactNode } from "react";

const TONES = {
  progress: "bg-demo-primary-soft text-demo-primary",
  success: "bg-demo-success-soft text-demo-success",
  neutral: "bg-demo-surface text-demo-description",
};

export type TagTone = keyof typeof TONES;

/** 결제 방법처럼 정보를 덧붙이는 작은 표시 */
export function Tag({ tone, children }: { tone: TagTone; children: ReactNode }) {
  return (
    <span className={`rounded-demo-xs px-[5px] py-px text-label font-medium ${TONES[tone]}`}>
      {children}
    </span>
  );
}

/** 예약 확정, 확인 완료 같은 상태 표시 */
export function StatusBadge({ tone, children }: { tone: TagTone; children: ReactNode }) {
  return (
    <span
      className={`shrink-0 rounded-lg px-2 py-1 text-caption font-medium whitespace-nowrap transition-colors ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
