import type { IconName } from "@/features/demo/components/icon";

export interface AppNotification {
  icon: IconName;
  iconClassName?: string;
  title: string;
  text: string;
  time: string;
  isUnread?: boolean;
  href?: string;
}

export const NOTIFICATIONS: AppNotification[] = [
  {
    icon: "star",
    iconClassName: "text-demo-star",
    title: "이사는 잘 마치셨나요?",
    text: "한결이사와 함께한 이사가 끝났어요. 짐을 확인하고 리뷰를 남겨 주세요.",
    time: "오늘 오전 11:00",
    isUnread: true,
    href: "/move/checklist",
  },
  {
    icon: "truck",
    title: "이사가 끝났어요",
    text: "한결이사가 짐 7개를 모두 옮겼어요.",
    time: "12월 15일",
    href: "/move",
  },
  {
    icon: "calendar",
    title: "예약이 확정됐어요",
    text: "12월 15일 (화) 오전 8:00, 한결이사 포장이사예요.",
    time: "12월 14일",
  },
  {
    icon: "quote",
    title: "견적 4건이 도착했어요",
    text: "가장 낮은 견적은 420,000원이에요.",
    time: "12월 14일",
  },
  {
    icon: "check",
    title: "견적을 요청했어요",
    text: "업체가 견적을 보내면 바로 알려 드릴게요.",
    time: "12월 14일",
  },
];

/** 파손 문의를 접수한 뒤의 알림 */
export const CLAIM_NOTIFICATIONS: AppNotification[] = [
  {
    icon: "card",
    iconClassName: "text-demo-primary",
    title: "보상금이 들어오는 날이에요",
    text: "180,000원이 입금됐는지 확인해 주세요.",
    time: "오늘 오후 6:00",
    isUnread: true,
  },
  {
    icon: "bell",
    title: "문의 결과가 나왔어요",
    text: "한결이사가 180,000원을 제안했어요.",
    time: "12월 23일",
  },
  {
    icon: "note",
    title: "수리 견적서가 필요해요",
    text: "보상 금액을 정하려면 견적서를 보내 주세요.",
    time: "12월 21일",
  },
  {
    icon: "chat",
    title: "한결이사 답변이 도착했어요",
    text: "담당자가 내용을 검토하고 있어요.",
    time: "12월 21일",
  },
  {
    icon: "check",
    title: "파손 문의를 접수했어요",
    text: "27인치 모니터, 접수번호 CS-001",
    time: "12월 20일",
  },
];

export interface PushNotification {
  id: string;
  date: string;
  temperature: string;
  clock: string;
  title: string;
  text: string;
  href: string;
}

/** 잠금화면에 뜨는 푸시 알림. 주소는 /push/[id]다. */
export const PUSH_NOTIFICATIONS: PushNotification[] = [
  {
    id: "review",
    date: "12월 16일 (수)",
    temperature: "4°",
    clock: "11:00",
    title: "어제 이사는 잘 마치셨나요?",
    text: "한결이사와 함께한 이사가 끝났어요. 짐을 확인하고 리뷰를 남겨 주세요.",
    href: "/notifications",
  },
  {
    id: "deadline",
    date: "12월 20일 (일)",
    temperature: "2°",
    clock: "2:00",
    title: "파손·분실 접수 기한이 다가와요",
    text: "짐을 모두 확인하셨나요? 문제가 있으면 기한 안에 알려 주세요.",
    href: "/move/checklist",
  },
  {
    id: "offer",
    date: "12월 23일 (수)",
    temperature: "-1°",
    clock: "1:00",
    title: "모니터 파손 문의 결과가 나왔어요",
    text: "한결이사가 보상 금액을 제안했어요. 눌러서 확인해 주세요.",
    href: "/notifications/claim",
  },
  {
    id: "deposit",
    date: "12월 26일 (토)",
    temperature: "3°",
    clock: "6:00",
    title: "보상금이 들어오는 날이에요",
    text: "180,000원이 입금됐는지 확인해 주세요.",
    href: "/notifications/claim",
  },
];
