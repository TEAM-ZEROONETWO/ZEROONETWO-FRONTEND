import type { IconName } from "@/features/demo/components/icon";

export interface MovingItem {
  id: string;
  name: string;
  icon: IconName;
  room: "방" | "주방";
  packing: string;
  /** 짐 상세에서 보여 줄 자세한 포장 방법 */
  packingDetail?: string;
  /** 상자처럼 개수를 고르는 짐의 처음 개수 */
  count?: number;
  photos: string[];
}

const photo = (name: string) => `/demo/photos/${name}.webp`;

export const MOVING_ITEMS: MovingItem[] = [
  {
    id: "monitor",
    name: "27인치 모니터",
    icon: "monitor",
    room: "방",
    packing: "완충 포장",
    packingDetail: "에어캡으로 완충 포장",
    photos: [photo("monitor"), photo("monitor-side")],
  },
  {
    id: "air-fryer",
    name: "에어프라이어",
    icon: "pot",
    room: "주방",
    packing: "상자 1번",
    photos: [photo("air-fryer")],
  },
  {
    id: "laptop",
    name: "노트북",
    icon: "laptop",
    room: "방",
    packing: "직접 옮김",
    photos: [photo("laptop")],
  },
  {
    id: "bed-frame",
    name: "침대 프레임",
    icon: "bed",
    room: "방",
    packing: "분해해서 옮김",
    photos: [photo("bed-frame")],
  },
  {
    id: "clothes-box",
    name: "옷 상자",
    icon: "shirt",
    room: "방",
    packing: "상자 3개",
    count: 3,
    photos: [photo("clothes-box")],
  },
  {
    id: "book-box",
    name: "책 상자",
    icon: "book",
    room: "방",
    packing: "상자 2개",
    count: 2,
    photos: [photo("book-box")],
  },
  {
    id: "bedding",
    name: "이불과 베개",
    icon: "box",
    room: "방",
    packing: "압축 포장",
    photos: [photo("bedding")],
  },
];
