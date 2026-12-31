import type { IconName } from "@/features/demo/components/icon";

// 시안에 있는 한결이사 내용을 모든 업체 상세에서 함께 쓴다.
export const COMPANY_FACTS: { icon: IconName; text: string }[] = [
  { icon: "pin", text: "전주 완산구 외 12개 지역에서 활동해요" },
  { icon: "card", text: "카드결제, 계좌이체, 현금결제 가능" },
  { icon: "receipt", text: "세금계산서, 현금영수증 발행 가능" },
  { icon: "badge", text: "사업자 자격 · 인증 서류" },
];

export const COMPANY_DOCUMENTS = ["사업자등록증", "화물운송 종사 자격증", "배상책임보험"];

export const COMPANY_INTRO =
  "전주에서 9년째 원룸과 투룸 이사를 하고 있습니다. 짐이 적어도 두 명이 가고, 그릇과 전자제품은 따로 완충 포장합니다.\n가구는 원하시는 자리에 놓아 드리고 폐박스도 가져갑니다.";

export const COMPANY_PHOTOS = [
  "/demo/photos/loaded-truck.webp",
  "/demo/photos/wrapped-furniture.webp",
  "/demo/photos/entrance.webp",
  "/demo/photos/empty-room.webp",
];

export const COMPANY_SERVICES = ["소형이사", "포장이사", "용달/화물 운송"];

export const COMPANY_PRICES = [
  { name: "용달", price: "120,000원~" },
  { name: "일반이사", price: "180,000원~" },
  { name: "반포장이사", price: "260,000원~" },
  { name: "포장이사", price: "340,000원~" },
];

/** width는 막대 길이(%)다. */
export const REVIEW_KEYWORDS = [
  { text: "포장이 꼼꼼해요", count: 96, width: 96 },
  { text: "시간 약속을 잘 지켜요", count: 88, width: 88 },
  { text: "설명이 친절해요", count: 81, width: 81 },
  { text: "추가 비용이 없어요", count: 64, width: 64 },
];

export const COMPANY_REVIEWS = [
  {
    author: "이*은",
    rating: "5.0",
    info: "2026.11.22 · 소형이사",
    text: "약속한 시간보다 10분 일찍 오셨고 침대 조립까지 해 주셨어요. 그릇도 하나 안 깨지고 잘 도착했습니다.",
    photos: ["/demo/photos/tidy-room.webp", "/demo/photos/empty-room.webp"],
  },
  {
    author: "박*수",
    rating: "5.0",
    info: "2026.11.15 · 포장이사",
    text: "서울까지 가는 이사라 걱정했는데 중간에 위치도 알려 주셔서 편했어요.",
    photos: [],
  },
];
