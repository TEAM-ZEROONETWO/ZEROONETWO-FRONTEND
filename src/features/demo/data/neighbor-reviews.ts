export interface NeighborReview {
  id: string;
  photo: string;
  text: string;
  /** 자세히 볼 때 이어지는 내용 */
  more: string;
  place: string;
  date: string;
}

const review = (
  id: string,
  text: string,
  more: string,
  place: string,
  date: string,
): NeighborReview => ({ id, photo: `/demo/photos/${id}.webp`, text, more, place, date });

export const REVIEW_BOARDS = {
  services: {
    title: "이웃들의 서비스 리뷰",
    tab: "서비스 리뷰",
    reviews: [
      review(
        "tied-truck",
        "아침 일찍 오셔서 짐이 많은데도 두 시간 만에 다 실어 주셨어요",
        "끈으로 단단히 묶고 출발 전에 사진도 보내 주셨어요. 도착해서 보니 흔들린 짐이 하나도 없었습니다.",
        "가람3길 7 · 소형이사",
        "2026.12.08",
      ),
      review(
        "parking-truck",
        "보관이사였는데 상자마다 번호를 붙여 주셔서 찾기 편했어요",
        "입주일이 2주 밀려서 급하게 맡겼는데, 찾는 날도 원하는 시간에 맞춰 주셨어요.",
        "온새미오피스텔 · 소형이사",
        "2026.12.03",
      ),
      review(
        "entrance",
        "복도 바닥까지 꼼꼼히 깔아 주셔서 안심하고 맡겼습니다",
        "엘리베이터 안쪽도 덮개를 씌우고 시작하셨고, 끝난 뒤에는 복도까지 쓸어 주고 가셨어요.",
        "도담하우스 · 포장이사",
        "2026.11.27",
      ),
      review(
        "kitchen",
        "싱크대 안쪽까지 닦아 주셔서 바로 그릇을 넣었어요",
        "후드에 낀 기름때가 걱정이었는데 새것처럼 닦였어요. 끝나고 같이 돌아보며 확인했습니다.",
        "해솔마을 · 입주 청소",
        "2026.11.20",
      ),
    ],
  },
  houses: {
    title: "이웃들의 살아본 후기",
    tab: "살아본 후기",
    reviews: [
      review(
        "balcony",
        "창밖이 바로 공원이라 답답하지 않고 낮에는 불을 안 켜도 돼요",
        "아침 산책하기 좋아요. 여름에는 벌레가 조금 들어와서 방충망을 꼭 확인하세요.",
        "푸른솔아파트",
        "2026.12.05",
      ),
      review(
        "studio",
        "방은 작아도 조용하고 관리실에서 택배를 잘 챙겨 주세요",
        "혼자 살기 딱 좋은 크기예요. 세탁기가 방 안에 있어서 밤에는 돌리기 어렵습니다.",
        "한울원룸",
        "2026.11.30",
      ),
      review(
        "tidy-room",
        "역까지 걸어서 7분이고 겨울에도 따뜻한 편이에요",
        "가까운 곳에 시장이 있어서 장보기도 편해요. 주차는 한 집에 한 대만 됩니다.",
        "다온오피스텔",
        "2026.11.24",
      ),
      review(
        "empty-room",
        "거실이 넓고 볕이 잘 들어서 빨래가 금방 말라요",
        "계단으로 3층이라 이사할 때 사다리차를 불렀어요. 살면서는 불편한 점이 없었습니다.",
        "늘봄빌라",
        "2026.11.18",
      ),
    ],
  },
};

export type ReviewKind = keyof typeof REVIEW_BOARDS;

export const REVIEW_KINDS = Object.keys(REVIEW_BOARDS) as ReviewKind[];

export const isReviewKind = (kind: string): kind is ReviewKind => kind in REVIEW_BOARDS;

export const findNeighborReview = (kind: ReviewKind, id: string) =>
  REVIEW_BOARDS[kind].reviews.find((item) => item.id === id);
