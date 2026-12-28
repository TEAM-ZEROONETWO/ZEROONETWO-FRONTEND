// API 명세가 확정되기 전의 임시 타입이다. 확정되면 명세에 맞춘다.
export const INQUIRY_STATUS_LABEL = {
  AGENT_PROCESSING: "에이전트 처리 중",
  APPROVAL_PENDING: "승인 대기",
  CUSTOMER_PENDING: "고객 응답 대기",
  RESOLVED: "해결 완료",
} as const;

export type InquiryStatus = keyof typeof INQUIRY_STATUS_LABEL;

export interface Inquiry {
  id: string;
  orderId: string;
  customerName: string;
  title: string;
  status: InquiryStatus;
  /** ISO 8601 형식 */
  createdAt: string;
}
