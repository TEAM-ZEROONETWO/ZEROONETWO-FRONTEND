import "./globals.css";

import type { Metadata } from "next";

import { SERVICE_NAME } from "@/lib/constants";

import { Providers } from "./providers";

export const metadata: Metadata = {
  title: { default: SERVICE_NAME, template: `%s | ${SERVICE_NAME}` },
  description: "문제를 먼저 감지하고 해결까지 이어가는 CS 전용 AI 에이전트",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
