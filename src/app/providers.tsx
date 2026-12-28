"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { ReactNode } from "react";

import { getQueryClient } from "@/lib/query-client";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={getQueryClient()}>
      {children}
      {/* 개발 환경에서만 보인다. 오른쪽 아래는 에이전트 버튼 자리다. */}
      <ReactQueryDevtools buttonPosition="top-right" />
    </QueryClientProvider>
  );
}
