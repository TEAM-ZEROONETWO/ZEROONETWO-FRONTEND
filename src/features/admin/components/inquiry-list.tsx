"use client";

import { useQuery } from "@tanstack/react-query";

import { ErrorView } from "@/components/error-view";
import { LoadingView } from "@/components/loading-view";
import { inquiryQueries } from "@/features/admin/api/inquiries";
import { INQUIRY_STATUS_LABEL } from "@/types/inquiry";

export function InquiryList() {
  const { data: inquiries, error, isPending, refetch } = useQuery(inquiryQueries.list());

  if (isPending) return <LoadingView />;
  if (error) return <ErrorView message={error.message} onRetry={refetch} />;
  if (inquiries.length === 0) return <p className="mt-6">접수된 문의가 없습니다.</p>;

  return (
    <ul className="mt-6 divide-y divide-gray-200">
      {inquiries.map((inquiry) => (
        <li key={inquiry.id} className="flex justify-between gap-4 py-3">
          <span>
            {inquiry.title} · {inquiry.customerName}
          </span>
          <span className="shrink-0 text-gray-600">{INQUIRY_STATUS_LABEL[inquiry.status]}</span>
        </li>
      ))}
    </ul>
  );
}
