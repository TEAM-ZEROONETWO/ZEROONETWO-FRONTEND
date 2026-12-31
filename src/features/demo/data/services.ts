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
      {
        title: "전문 청소/정리",
        services: [{ name: "에어컨 청소" }, { name: "정리 수납 전문가" }, { name: "폐기물 처리" }],
      },
    ],
  },
  {
    id: "interior",
    name: "인테리어",
    groups: [
      {
        title: "시공",
        services: [{ name: "도배 시공" }, { name: "줄눈 시공" }, { name: "아파트 인테리어" }],
      },
    ],
  },
  {
    id: "repair",
    name: "설치/수리",
    groups: [
      {
        title: "가전/가구",
        services: [{ name: "에어컨 설치/수리" }, { name: "가구 조립/설치" }],
      },
    ],
  },
  {
    id: "internet",
    name: "인터넷/통신",
    groups: [{ title: "인터넷", services: [{ name: "인터넷 가입" }] }],
  },
  { id: "rental", name: "가전 렌탈", groups: [] },
  { id: "car", name: "자동차", groups: [] },
  { id: "etc", name: "기타", groups: [] },
];

/** 홈과 서비스 상세에서 보여 주는 서비스 */
export interface Service {
  id: string;
  name: string;
  description: string;
  photo: string;
  intro: string;
  points: string[];
  canRequest: boolean;
}

const service = (
  id: string,
  name: string,
  description: string,
  intro: string,
  points: string[],
  canRequest = false,
): Service => ({
  id,
  name,
  description,
  photo: `/demo/photos/${id}.webp`,
  intro,
  points,
  canRequest,
});

export const SERVICES: Service[] = [
  service(
    "small-move",
    "소형이사",
    "원룸, 투룸, 20평 미만",
    "짐이 많지 않은 원룸과 투룸 이사예요. 짐 사진을 올리면 여러 업체의 견적을 한 번에 비교할 수 있어요.",
    ["큰 가구 분해와 조립", "포장 자재 제공", "폐박스 수거"],
    true,
  ),
  service(
    "family-move",
    "가정이사",
    "방 3개, 20평 이상",
    "가구와 살림이 많은 집을 위한 이사예요. 방마다 나눠 포장하고 새집에서 같은 자리에 정리해 드려요.",
    ["방별 포장과 정리", "사다리차 상담", "가전 이전 상담"],
    true,
  ),
  service(
    "move-in-cleaning",
    "이사/입주 청소",
    "이사 전후 전문 청소",
    "짐이 들어오기 전 빈집을 구석구석 청소해요. 이사 전날이나 당일 오전에 많이 맡겨요.",
    ["창틀과 베란다", "주방 기름때", "욕실 물때"],
  ),
  service(
    "internet",
    "인터넷 가입",
    "통신사 혜택 비교",
    "통신사별 요금과 혜택을 비교하고 이사하는 날에 맞춰 설치해요.",
    ["요금제 비교", "이전 설치 상담", "설치 날짜 예약"],
  ),
  service(
    "aircon-cleaning",
    "에어컨 청소",
    "분해해서 씻고 말려요",
    "겉만 닦지 않고 분해해서 안쪽 곰팡이와 먼지까지 씻어 내요.",
    ["필터와 날개 세척", "고압 세척", "건조와 시험 가동"],
  ),
  service(
    "closet",
    "정리 수납 전문가",
    "정리 전문가 방문",
    "쓰는 습관에 맞춰 물건의 자리를 정해 드려요. 이사 뒤 짐 정리가 막막할 때 좋아요.",
    ["옷장과 드레스룸", "주방 수납", "버릴 물건 분류"],
  ),
  service(
    "tile-grout",
    "줄눈 시공",
    "욕실과 현관 타일",
    "타일 사이를 메워 물때와 곰팡이가 덜 생기게 해요. 입주 전에 하면 가장 편해요.",
    ["욕실 바닥과 벽", "현관 바닥", "베란다"],
  ),
  service(
    "apartment-interior",
    "아파트 인테리어",
    "부분 시공부터 전체까지",
    "원하는 분위기와 예산을 알려 주면 맞는 업체의 제안을 비교할 수 있어요.",
    ["현장 방문 상담", "공간별 견적", "시공 후 점검"],
  ),
  service(
    "wallpaper",
    "도배 시공",
    "방 하나부터 가능해요",
    "낡은 벽지를 걷어 내고 새로 발라요. 짐이 있는 집도 상담할 수 있어요.",
    ["벽지 고르기 상담", "기존 벽지 제거", "마무리 청소"],
  ),
  service(
    "waste",
    "폐기물 처리",
    "큰 짐도 대신 버려요",
    "혼자 내놓기 힘든 가구와 가전을 집 안에서부터 옮겨 처리해요.",
    ["집 안에서 수거", "가구와 가전", "당일 방문 상담"],
  ),
  service(
    "home-cleaning",
    "거주 청소",
    "살고 있는 집 그대로",
    "짐이 있는 집을 그대로 두고 청소해요. 필요한 곳만 골라 맡길 수 있어요.",
    ["주방과 욕실", "방과 거실", "원하는 곳만 선택"],
  ),
  service(
    "aircon-install",
    "에어컨 설치/수리",
    "이전 설치도 해요",
    "이사할 때 떼어 낸 에어컨을 새집에 다시 달아요. 고장 난 에어컨 점검도 상담할 수 있어요.",
    ["철거와 이전 설치", "배관 점검", "냉매 확인"],
  ),
  service(
    "furniture-moving",
    "가구 이동/재배치",
    "무거운 가구도 안전하게",
    "집 안에서 가구 자리만 바꾸고 싶을 때 불러 주세요. 바닥이 긁히지 않게 옮겨요.",
    ["바닥 보호", "분해와 조립", "방 사이 이동"],
  ),
  service(
    "furniture-assembly",
    "가구 조립/설치",
    "새로 산 가구를 대신",
    "배송 온 가구를 설명서대로 조립하고 원하는 자리에 놓아 드려요.",
    ["침대와 책상", "선반 벽 고정", "포장재 정리"],
  ),
];

export const findService = (id: string) => SERVICES.find((item) => item.id === id);

const pickServices = (ids: string[]) => SERVICES.filter((item) => ids.includes(item.id));

export const RECOMMENDED_SERVICES = pickServices([
  "small-move",
  "family-move",
  "move-in-cleaning",
  "internet",
  "aircon-cleaning",
  "closet",
]);

export const SERVICE_SHELVES = [
  {
    title: "새 집처럼, 다시",
    services: pickServices(["tile-grout", "apartment-interior", "wallpaper"]),
  },
  {
    title: "쌓인 것까지, 깔끔하게",
    services: pickServices(["waste", "home-cleaning", "aircon-cleaning"]),
  },
  {
    title: "혼자 하기 힘든 일도, 손쉽게",
    services: pickServices(["aircon-install", "furniture-moving", "furniture-assembly"]),
  },
];
