"use client";

import "./globals.css";

import { ErrorView } from "@/components/error-view";

// 루트 레이아웃에서 오류가 났을 때 레이아웃을 대신한다.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="ko">
      <body>
        <title>오류가 발생했습니다</title>
        <ErrorView onRetry={retry} />
      </body>
    </html>
  );
}
