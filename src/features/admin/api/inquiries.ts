import { queryOptions } from "@tanstack/react-query";

import { api } from "@/lib/api-client";
import type { Inquiry, InquiryStatus } from "@/types/inquiry";

interface InquiryFilters {
  status?: InquiryStatus;
}

export const inquiryQueries = {
  all: () => ["inquiries"] as const,
  list: (filters: InquiryFilters = {}) =>
    queryOptions({
      queryKey: [...inquiryQueries.all(), "list", filters] as const,
      queryFn: ({ signal }) =>
        api.get<Inquiry[]>("/api/inquiries", { params: { ...filters }, signal }),
    }),
};
