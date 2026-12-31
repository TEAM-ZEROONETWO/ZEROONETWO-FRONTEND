export interface Company {
  id: string;
  name: string;
  photo: string;
  services: string;
  rating: string;
  reviewCount: number;
  doneCount: number;
  payments: ("카드결제" | "계좌이체" | "현금결제")[];
  quote: { message: string; receivedAt: string; price: number };
}

// 가격이 낮은 순서다.
export const COMPANIES: Company[] = [
  {
    id: "hangyeol",
    name: "한결이사",
    photo: "/demo/companies/truck.webp",
    services: "소형이사, 포장이사, 용달",
    rating: "4.9",
    reviewCount: 128,
    doneCount: 340,
    payments: ["카드결제", "계좌이체", "현금결제"],
    quote: {
      message: "두 명이 가고 그릇과 전자제품은 따로 포장해 드려요. 추가 비용 없습니다.",
      receivedAt: "12분 전",
      price: 420000,
    },
  },
  {
    id: "haru",
    name: "하루이사",
    photo: "/demo/companies/box.webp",
    services: "소형이사, 용달/화물 운송",
    rating: "4.7",
    reviewCount: 86,
    doneCount: 212,
    payments: ["계좌이체", "현금결제"],
    quote: {
      message: "신촌 3층 계단 작업까지 포함한 금액입니다.",
      receivedAt: "25분 전",
      price: 450000,
    },
  },
  {
    id: "saebom",
    name: "새봄이사",
    photo: "/demo/companies/ladder-truck.webp",
    services: "가정이사, 포장이사",
    rating: "4.8",
    reviewCount: 203,
    doneCount: 561,
    payments: ["카드결제", "계좌이체", "현금결제"],
    quote: {
      message: "포장 자재와 폐박스 수거를 포함했습니다.",
      receivedAt: "31분 전",
      price: 480000,
    },
  },
  {
    id: "yeopjip",
    name: "옆집이사",
    photo: "/demo/companies/packing.webp",
    services: "소형이사, 가구 이동",
    rating: "4.6",
    reviewCount: 54,
    doneCount: 97,
    payments: ["계좌이체"],
    quote: { message: "오전 8시부터 가능합니다.", receivedAt: "1시간 전", price: 510000 },
  },
];

export const findCompany = (id: string) => COMPANIES.find((company) => company.id === id);

export const formatPrice = (price: number) => `${price.toLocaleString("ko-KR")}원`;
