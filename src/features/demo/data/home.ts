export interface Review {
  photo: string;
  text: string;
  place: string;
}

const photo = (name: string) => `/demo/photos/${name}.webp`;

export const RECOMMENDED_SERVICES = [
  { name: "소형이사", description: "원룸, 투룸, 20평 미만", photo: photo("small-move") },
  { name: "가정이사", description: "방 3개, 20평 이상", photo: photo("family-move") },
  { name: "이사/입주 청소", description: "이사 전후 전문 청소", photo: photo("move-in-cleaning") },
  { name: "인터넷 가입", description: "통신사 혜택 비교", photo: photo("internet") },
  { name: "에어컨 청소", description: "분해해서 씻고 말려요", photo: photo("aircon-cleaning") },
  { name: "정리 수납 전문가", description: "정리 전문가 방문", photo: photo("closet") },
];

export const SERVICE_REVIEWS: Review[] = [
  {
    photo: photo("tied-truck"),
    text: "아침 일찍 오셔서 짐이 많은데도 두 시간 만에 다 실어 주셨어요",
    place: "가람3길 7 · 소형이사",
  },
  {
    photo: photo("parking-truck"),
    text: "보관이사였는데 상자마다 번호를 붙여 주셔서 찾기 편했어요",
    place: "온새미오피스텔 · 소형이사",
  },
  {
    photo: photo("entrance"),
    text: "복도 바닥까지 꼼꼼히 깔아 주셔서 안심하고 맡겼습니다",
    place: "도담하우스 · 포장이사",
  },
  {
    photo: photo("kitchen"),
    text: "싱크대 안쪽까지 닦아 주셔서 바로 그릇을 넣었어요",
    place: "해솔마을 · 입주 청소",
  },
];

export const HOUSE_REVIEWS: Review[] = [
  {
    photo: photo("balcony"),
    text: "창밖이 바로 공원이라 답답하지 않고 낮에는 불을 안 켜도 돼요",
    place: "푸른솔아파트",
  },
  {
    photo: photo("studio"),
    text: "방은 작아도 조용하고 관리실에서 택배를 잘 챙겨 주세요",
    place: "한울원룸",
  },
  {
    photo: photo("tidy-room"),
    text: "역까지 걸어서 7분이고 겨울에도 따뜻한 편이에요",
    place: "다온오피스텔",
  },
  {
    photo: photo("empty-room"),
    text: "거실이 넓고 볕이 잘 들어서 빨래가 금방 말라요",
    place: "늘봄빌라",
  },
];

export const SERVICE_SHELVES = [
  {
    title: "새 집처럼, 다시",
    services: [
      { name: "줄눈 시공", photo: photo("tile-grout") },
      { name: "아파트 인테리어", photo: photo("apartment-interior") },
      { name: "도배 시공", photo: photo("wallpaper") },
    ],
  },
  {
    title: "쌓인 것까지, 깔끔하게",
    services: [
      { name: "폐기물 처리", photo: photo("waste") },
      { name: "거주 청소", photo: photo("home-cleaning") },
      { name: "에어컨 청소", photo: photo("aircon-cleaning") },
    ],
  },
  {
    title: "혼자 하기 힘든 일도, 손쉽게",
    services: [
      { name: "에어컨 설치/수리", photo: photo("aircon-install") },
      { name: "가구 이동/재배치", photo: photo("furniture-moving") },
      { name: "가구 조립/설치", photo: photo("furniture-assembly") },
    ],
  },
];

export const FOOTER_LINKS = [
  "사업자정보 확인",
  "이용약관",
  "개인정보 처리방침",
  "업체 가입",
  "채용",
  "마케팅 · 제휴",
  "사이트맵",
];
