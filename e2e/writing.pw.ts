import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("小說正文")).toBeVisible();
});

test("摘錄後回正文續寫，重開不搶焦點", async ({ page }) => {
  const prose = page.getByLabel("小說正文");
  const note = page.getByLabel("便條內容");
  await prose.click();
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("Shift+End");
  await page.getByText("在旁邊寫便條", { exact: true }).click();
  await expect(note).toBeFocused();
  await expect(note).toHaveValue(/摘錄：雨夜的來客/);
  await page.keyboard.insertText("下章呼應。");
  await page.keyboard.press("Escape");
  await expect(prose).toBeFocused();
  await page.keyboard.insertText("續寫");
  await expect(prose).toContainText("雨夜的來客續寫");
  await expect(page.getByText("已儲存於本作品", { exact: true })).toBeVisible();
  await page.reload();
  await expect(note).toHaveValue(/下章呼應。/);
  await expect(note).not.toBeFocused();
  await expect(page.getByLabel("場景標題")).toBeInViewport();
});

test("專注浮窗可收回，Esc 先回正文再離開專注", async ({ page }) => {
  await page.getByRole("button", { name: "專注", exact: true }).click();
  await page.getByRole("button", { name: "便條紙", exact: true }).click();
  await page.getByRole("button", { name: "＋新增" }).click();
  const note = page.getByLabel("便條內容");
  await expect(note).toBeFocused();
  await note.fill("保持原句");
  await page.keyboard.press("Escape");
  await expect(note).toBeHidden();
  await expect(page.getByLabel("小說正文")).toBeFocused();
  await expect(page.getByText("退出專注 · Esc")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(note).toHaveValue("保持原句");
});

test("重新搜尋後修改關鍵字不會跳去另一張便條", async ({ page }) => {
  const add = page.getByRole("button", { name: "＋新增" });
  const note = page.getByLabel("便條內容");
  await add.click();
  await note.fill("鐘樓甲");
  await add.click();
  await note.fill("鐘樓乙");
  await page.getByLabel("搜尋便條紙").fill("鐘樓乙");
  await note.fill("新句");
  await expect(note).toHaveValue("新句");
  await expect(page.getByLabel("搜尋便條紙")).toHaveValue("");
  await page.getByLabel("搜尋便條紙").fill("鐘樓甲");
  await expect(note).toHaveValue("鐘樓甲");
});

for (const scale of [100, 150, 175]) {
  test(`專注便條在 ${scale}% 縮放可完整操作`, async ({ page }, info) => {
    await page.getByLabel("開啟專案與備份選單").click();
    await page.getByRole("menuitem", { name: /介面與字型/ }).click();
    await page.getByRole("button", { name: scale + "%", exact: true }).click();
    await page.getByRole("button", { name: "關閉設定" }).click();
    await page.getByRole("button", { name: "專注", exact: true }).click();
    await page.keyboard.press("Control+Shift+n");
    await page.getByRole("button", { name: "＋新增" }).click();
    const panel = page.getByLabel("隨手便條紙");
    const note = page.getByLabel("便條內容");
    await note.fill("鐘樓的第十三聲，只有他聽得見。");
    await expect(note).toBeInViewport();
    await expect(panel).toBeVisible();
    const bounds = await panel.boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(1281);
    await page.screenshot({ path: info.outputPath("writing-" + scale + ".png") });
    await page.getByRole("button", { name: /回正文/ }).click();
    await expect(page.getByLabel("小說正文")).toBeFocused();
  });
}
