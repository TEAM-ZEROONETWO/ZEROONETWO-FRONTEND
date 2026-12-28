import { expect, test } from "@playwright/test";

test("쇼핑몰에서 에이전트 대화창을 열고 닫는다", async ({ page }) => {
  await page.goto("/");
  const chat = page.getByRole("region", { name: /대화창/ });
  await expect(chat).toBeHidden();

  await page.getByRole("button", { name: "문의하기" }).click();
  await expect(chat).toBeVisible();

  await page.getByRole("button", { name: "닫기" }).click();
  await expect(chat).toBeHidden();
});

test("없는 주소로 가면 404 화면에서 처음으로 돌아갈 수 있다", async ({ page }) => {
  const response = await page.goto("/unknown");
  expect(response?.status()).toBe(404);

  await page.getByRole("link", { name: "처음으로 돌아가기" }).click();
  await expect(page).toHaveURL("/");
});
