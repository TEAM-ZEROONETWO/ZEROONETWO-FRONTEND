import { expect, test } from "@playwright/test";

test("작성하던 이사 신청을 마치고 받은 견적으로 예약한다", async ({ page }) => {
  await page.goto("/request");
  await page.getByRole("button", { name: "네, 조율할 수 있어요" }).click();
  await page.getByRole("button", { name: "7개 선택 완료" }).click();
  await page.getByRole("button", { name: "견적 요청하기" }).click();
  await expect(page).toHaveURL("/request/done");

  await page.getByRole("link", { name: "받은 견적 보기" }).click();
  await page.getByRole("link", { name: /한결이사/ }).click();
  await page.getByRole("button", { name: "42만원에 예약" }).click();

  await expect(page).toHaveURL("/quotes/bookings");
  await expect(page.getByText("예약 확정")).toBeVisible();
  await expect(page.getByRole("heading", { name: "한결이사" })).toBeVisible();
});

test("이사 후 체크리스트에서 짐을 확인하면 개수가 바뀐다", async ({ page }) => {
  await page.goto("/move/checklist");
  await expect(page.getByRole("heading", { name: "7개 중 5개 확인했어요" })).toBeVisible();

  await page.getByRole("button", { name: /27인치 모니터/ }).click();
  await expect(page.getByRole("heading", { name: "7개 중 6개 확인했어요" })).toBeVisible();

  await page.getByRole("link", { name: "저장하기" }).click();
  await expect(page.getByRole("link", { name: /짐 체크리스트/ })).toContainText("6/7");
});

test("홈의 가로 목록을 마우스로 끌어 넘기고, 눌러서 상세로 들어간다", async ({ page }) => {
  await page.goto("/");
  const first = page.getByRole("link", { name: "줄눈 시공" });
  await first.scrollIntoViewIfNeeded();
  const before = await first.boundingBox();
  if (!before) throw new Error("목록이 보이지 않는다");

  const y = before.y + 60;
  await page.mouse.move(before.x + 200, y);
  await page.mouse.down();
  await page.mouse.move(before.x + 40, y, { steps: 8 });
  await page.mouse.up();
  await expect(page).toHaveURL("/");
  expect((await first.boundingBox())?.x).toBeLessThan(before.x - 100);

  await page.getByRole("link", { name: "아파트 인테리어" }).click();
  await expect(page).toHaveURL("/services/apartment-interior");
});

test("없는 주소로 가면 404 화면에서 처음으로 돌아갈 수 있다", async ({ page }) => {
  const response = await page.goto("/unknown");
  expect(response?.status()).toBe(404);

  await page.getByRole("link", { name: "처음으로 돌아가기" }).click();
  await expect(page).toHaveURL("/");
});
