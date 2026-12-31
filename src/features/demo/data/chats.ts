export interface ChatPhoto {
  src: string;
  title: string;
  takenAt: string;
}

export interface ChatMessage {
  id: string;
  from: "company" | "me";
  time: string;
  text?: string;
  photos?: ChatPhoto[];
  isRead?: boolean;
  /** 이 말부터 날짜가 바뀔 때 위에 보여 줄 날짜 */
  dateLabel?: string;
}

export interface Chat {
  companyId: string;
  updatedAt: string;
  unreadCount: number;
  booking?: string;
  messages: ChatMessage[];
}

const DAY_14 = "12월 14일 (월)";

export const CHATS: Chat[] = [
  {
    companyId: "hangyeol",
    updatedAt: "오후 5:24",
    unreadCount: 1,
    booking: "420,000원 · 이사 완료",
    messages: [
      {
        id: "1",
        from: "company",
        time: "오후 8:02",
        text: "안녕하세요, 한결이사입니다. 내일 오전 8시에 도착할게요.",
        dateLabel: DAY_14,
      },
      { id: "2", from: "me", time: "오후 8:05", text: "네, 내일 뵐게요", isRead: true },
      {
        id: "3",
        from: "company",
        time: "오전 11:08",
        photos: [
          {
            src: "/demo/photos/loaded-truck.webp",
            title: "짐 실은 트럭",
            takenAt: "12월 15일 오전 11:08",
          },
        ],
        dateLabel: "12월 15일 (화)",
      },
      { id: "4", from: "company", time: "오전 11:10", text: "짐 다 실었고 지금 출발합니다." },
      { id: "5", from: "me", time: "오전 11:12", text: "네, 감사합니다", isRead: true },
      {
        id: "6",
        from: "company",
        time: "오후 5:24",
        text: "짐을 모두 옮겨드렸어요. 확인 부탁드려요.",
      },
    ],
  },
  {
    companyId: "saebom",
    updatedAt: "12월 14일",
    unreadCount: 0,
    messages: [
      {
        id: "1",
        from: "company",
        time: "오후 7:40",
        text: "네, 다음에 또 찾아 주세요. 감사합니다!",
        dateLabel: DAY_14,
      },
    ],
  },
  {
    companyId: "haru",
    updatedAt: "12월 14일",
    unreadCount: 0,
    messages: [
      {
        id: "1",
        from: "company",
        time: "오후 6:15",
        text: "견적 확인하시고 편하게 물어보세요.",
        dateLabel: DAY_14,
      },
    ],
  },
  {
    companyId: "yeopjip",
    updatedAt: "12월 14일",
    unreadCount: 0,
    messages: [
      {
        id: "1",
        from: "company",
        time: "오후 5:50",
        text: "안녕하세요. 견적 보내드립니다.",
        dateLabel: DAY_14,
      },
    ],
  },
];

const album = (name: string, title: string): ChatPhoto => ({
  src: `/demo/photos/${name}.webp`,
  title,
  takenAt: "12월 20일 오후 2:08",
});

export const CAMERA_PHOTO = album("monitor-broken", "모니터 전체");

export const ALBUM_PHOTOS: ChatPhoto[] = [
  CAMERA_PHOTO,
  album("monitor-broken-part", "파손 부위"),
  album("monitor-screen", "화면을 켠 모습"),
  album("monitor-label", "제품 라벨"),
  album("monitor", "이사 전 모니터"),
  album("monitor-side", "이사 전 모니터 옆면"),
  album("empty-room", "이사 간 방"),
  album("clothes-box", "옷 상자"),
  album("book-box", "책 상자"),
  album("bed-frame", "침대 프레임"),
  album("bedding", "이불과 베개"),
  album("air-fryer", "에어프라이어"),
  album("laptop", "노트북"),
  album("studio", "자취방"),
  album("balcony", "베란다 풍경"),
  album("tidy-room", "정리된 방"),
  album("wrapped-furniture", "포장한 가구"),
];
