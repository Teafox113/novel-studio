import { expect, test } from "@playwright/test";

test("跨作品預覽與資料夾離線後清除舊還原入口", async ({ page }) => {
  await page.goto("/scripts/manual-tests/backup-history.html");
  await page.getByText("備份歷史與還原預覽", { exact: true }).click();
  const refresh = page.getByRole("button", { name: "讀取／重新整理歷史" });
  await refresh.click();
  await expect(page.getByText(/共 251 份備份/)).toBeVisible();
  await page.getByRole("searchbox").fill("另一部作品");
  await page.getByRole("button", { name: /Novel-另一部作品/ }).click();
  await expect(page.getByText(/這是另一部作品的備份/)).toBeVisible();
  const restore = page.getByRole("button", { name: /還原這份備份/ });
  await expect(restore).toBeVisible();
  await page.getByLabel("模擬讀取失敗").check();
  await refresh.click();
  await expect(page.getByRole("alert")).toContainText("模擬資料夾離線");
  await expect(restore).toHaveCount(0);
  await expect(page.getByText(/共 251 份備份/)).toHaveCount(0);
});
