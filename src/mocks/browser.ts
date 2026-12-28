import { setupWorker } from "msw/browser";

import { inquiryHandlers } from "@/mocks/handlers/inquiries";

const worker = setupWorker(...inquiryHandlers);

let startPromise: Promise<unknown> | undefined;

export function startMocking() {
  // 여러 요청이 동시에 불러도 한 번만 시작한다. 목이 없는 요청은 실제 서버로 보낸다.
  startPromise ??= worker.start({ onUnhandledFrame: "bypass" });
  return startPromise;
}
