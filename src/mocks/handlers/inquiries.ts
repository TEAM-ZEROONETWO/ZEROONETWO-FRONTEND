import { http, HttpResponse } from "msw/http";

import { API_BASE_URL } from "@/lib/env";
import type { Inquiry } from "@/types/inquiry";

const inquiries: Inquiry[] = [
  {
    id: "1",
    orderId: "ORDER-1001",
    customerName: "고객 A",
    title: "출고 지연 확인 요청",
    status: "AGENT_PROCESSING",
    createdAt: "2026-12-28T09:00:00+09:00",
  },
  {
    id: "2",
    orderId: "ORDER-1002",
    customerName: "고객 B",
    title: "배송 지연 환불 요청",
    status: "APPROVAL_PENDING",
    createdAt: "2026-12-28T10:30:00+09:00",
  },
  {
    id: "3",
    orderId: "ORDER-1003",
    customerName: "고객 C",
    title: "파손 상품 교환 요청",
    status: "CUSTOMER_PENDING",
    createdAt: "2026-12-28T11:10:00+09:00",
  },
  {
    id: "4",
    orderId: "ORDER-1004",
    customerName: "고객 D",
    title: "배송 위치 문의",
    status: "RESOLVED",
    createdAt: "2026-12-27T15:20:00+09:00",
  },
];

export const inquiryHandlers = [
  http.get(`${API_BASE_URL}/api/inquiries`, ({ request }) => {
    const status = new URL(request.url).searchParams.get("status");
    return HttpResponse.json(
      status ? inquiries.filter((inquiry) => inquiry.status === status) : inquiries,
    );
  }),
];
