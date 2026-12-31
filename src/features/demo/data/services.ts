export interface ServiceGroup {
  title: string;
  services: { name: string; description?: string; canRequest?: boolean }[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  groups: ServiceGroup[];
}

// 시연에서는 이사 견적만 신청할 수 있다.
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "moving",
    name: "이사/운반",
    groups: [
      {
        title: "이사",
        services: [
          { name: "소형이사", description: "원룸, 투룸, 20평 미만", canRequest: true },
          { name: "가정이사", description: "방 3개, 20평 이상", canRequest: true },
          { name: "사무실 이사", canRequest: true },
          { name: "입주 전 점검" },
        ],
      },
      {
        title: "운반",
        services: [
          { name: "용달/화물 운송" },
          { name: "가구 이동/재배치" },
          { name: "짐 보관" },
          { name: "냉장 차량 운송" },
        ],
      },
    ],
  },
  {
    id: "cleaning",
    name: "청소/정리",
    groups: [
      {
        title: "입주/집 청소",
        services: [
          { name: "이사/입주 청소", description: "이사 전후 전문 청소" },
          { name: "거주 청소" },
        ],
      },
    ],
  },
  { id: "interior", name: "인테리어", groups: [] },
  { id: "repair", name: "설치/수리", groups: [] },
  { id: "internet", name: "인터넷/통신", groups: [] },
  { id: "rental", name: "가전 렌탈", groups: [] },
  { id: "car", name: "자동차", groups: [] },
  { id: "etc", name: "기타", groups: [] },
];
