import type { IconName } from "@/features/demo/components/icon";
import type { ChatPhoto } from "@/features/demo/data/chats";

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

export const COMPANY_INTRO_MORE =
  "사다리차가 필요한 집은 미리 확인해서 견적에 넣어 드리고, 이사 당일에 금액이 바뀌는 일은 없습니다.\n출발과 도착 때 사진을 보내 드려요.";

const photo = (name: string, title: string, takenAt: string): ChatPhoto => ({
  src: `/demo/photos/${name}.webp`,
  title,
  takenAt,
});

export const COMPANY_PHOTOS = [
  photo("loaded-truck", "짐 실은 트럭", "2026.12.10"),
  photo("wrapped-furniture", "가구 포장", "2026.12.04"),
  photo("entrance", "바닥 보호 작업", "2026.11.27"),
  photo("empty-room", "이사 마친 방", "2026.11.22"),
  photo("tied-truck", "짐 고정 작업", "2026.11.15"),
  photo("furniture-moving", "가구 옮기기", "2026.11.08"),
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

export interface CompanyReview {
  author: string;
  rating: string;
  info: string;
  text: string;
  photos: ChatPhoto[];
}

export const COMPANY_REVIEWS: CompanyReview[] = [
  {
    author: "이*은",
    rating: "5.0",
    info: "2026.11.22 · 소형이사",
    text: "약속한 시간보다 10분 일찍 오셨고 침대 조립까지 해 주셨어요. 그릇도 하나 안 깨지고 잘 도착했습니다.",
    photos: [
      photo("tidy-room", "정리된 방", "2026.11.22"),
      photo("empty-room", "이사 마친 방", "2026.11.22"),
    ],
  },
  {
    author: "박*수",
    rating: "5.0",
    info: "2026.11.15 · 포장이사",
    text: "서울까지 가는 이사라 걱정했는데 중간에 위치도 알려 주셔서 편했어요.",
    photos: [],
  },
  {
    author: "최*아",
    rating: "4.5",
    info: "2026.11.08 · 소형이사",
    text: "길이 막혀서 조금 늦으셨지만 미리 연락을 주셨고, 짐은 꼼꼼하게 옮겨 주셨어요.",
    photos: [photo("furniture-moving", "가구 옮기기", "2026.11.08")],
  },
  {
    author: "정*호",
    rating: "5.0",
    info: "2026.10.31 · 포장이사",
    text: "처음 견적 그대로였고 추가 비용 이야기가 전혀 없었습니다. 폐박스도 다 가져가셨어요.",
    photos: [],
  },
  {
    author: "한*진",
    rating: "5.0",
    info: "2026.10.24 · 용달",
    text: "책상 하나와 상자 몇 개뿐이었는데도 친절하게 옮겨 주셨어요.",
    photos: [],
  },
];

export const COMPANY_QUESTIONS = [
  {
    title: "엘리베이터가 없는 3층도 되나요?",
    body: "네, 계단으로 옮기거나 사다리차를 씁니다. 어느 쪽이든 견적에 미리 넣어 드려요.",
  },
  {
    title: "침대 분해와 조립도 해 주시나요?",
    body: "기본으로 해 드립니다. 분해가 어려운 제품이면 사진을 먼저 보내 주세요.",
  },
  {
    title: "비가 오면 어떻게 하나요?",
    body: "비닐로 한 번 더 감싸고 덮개가 있는 트럭으로 옮깁니다. 비가 많이 오면 날짜를 상의드려요.",
  },
];
