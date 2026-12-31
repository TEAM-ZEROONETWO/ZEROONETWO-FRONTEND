import { create } from "zustand";

import { MOVING_ITEMS } from "@/features/demo/data/items";

export const REQUEST_STEPS = ["type", "date", "flexible", "items", "photos"] as const;
export type RequestStep = (typeof REQUEST_STEPS)[number];

/** 단계별 진행률(%). 홈의 "작성 중인 요청"과 신청 화면 위 막대가 함께 쓴다. */
export const REQUEST_PROGRESS: Record<RequestStep, number> = {
  type: 0,
  date: 23,
  flexible: 33,
  items: 60,
  photos: 85,
};

interface RequestDraft {
  service: string;
  step: RequestStep;
  moveType: string;
  /** YYYY-MM-DD */
  date: string;
  time: string;
  flexible: string;
  itemIds: string[];
}

export interface MyReview {
  rating: number;
  keywords: string[];
  text: string;
}

interface DemoState {
  request: RequestDraft;
  hasRequested: boolean;
  bookedCompanyId: string | null;
  /** 이사 후 체크리스트에서 확인한 짐 */
  checkedItemIds: string[];
  likedCompanyIds: string[];
  myReview: MyReview | null;
  startRequest: (service: string) => void;
  updateRequest: (draft: Partial<RequestDraft>) => void;
  submitRequest: () => void;
  book: (companyId: string) => void;
  toggleChecked: (itemId: string) => void;
  toggleLiked: (companyId: string) => void;
  submitReview: (review: MyReview) => void;
}

const toggleId = (ids: string[], id: string) =>
  ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];

const ALL_ITEM_IDS = MOVING_ITEMS.map((item) => item.id);

// 처음에는 신청을 33%까지 작성하다 만 상태로 시작한다. 새로고침하면 처음으로 돌아간다.
const INITIAL_REQUEST: RequestDraft = {
  service: "소형이사",
  step: "flexible",
  moveType: "포장이사",
  date: "2026-12-15",
  time: "오전 8:00",
  flexible: "",
  itemIds: ALL_ITEM_IDS,
};

export const useDemoStore = create<DemoState>((set) => ({
  request: INITIAL_REQUEST,
  hasRequested: false,
  bookedCompanyId: null,
  checkedItemIds: ALL_ITEM_IDS.filter((id) => id !== "monitor" && id !== "book-box"),
  likedCompanyIds: ["hangyeol", "saebom"],
  myReview: null,
  startRequest: (service) => set({ request: { ...INITIAL_REQUEST, service, step: "type" } }),
  updateRequest: (draft) => set((state) => ({ request: { ...state.request, ...draft } })),
  submitRequest: () => set({ hasRequested: true }),
  book: (companyId) => set({ bookedCompanyId: companyId }),
  toggleChecked: (itemId) =>
    set((state) => ({ checkedItemIds: toggleId(state.checkedItemIds, itemId) })),
  toggleLiked: (companyId) =>
    set((state) => ({ likedCompanyIds: toggleId(state.likedCompanyIds, companyId) })),
  submitReview: (review) => set({ myReview: review }),
}));
