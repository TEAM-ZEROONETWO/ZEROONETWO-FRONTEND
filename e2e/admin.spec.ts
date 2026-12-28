import { expect, test } from "@playwright/test";

test("어드민에서 문의 목록과 상태를 확인한다", async ({ page }) => {
  await page.goto("/admin");
  const inquiries = page.getByRole("main").getByRole("listitem");

  await expect(inquiries).toHaveCount(4);
  await expect(inquiries.filter({ hasText: "배송 지연 환불 요청" })).toContainText("승인 대기");
});
