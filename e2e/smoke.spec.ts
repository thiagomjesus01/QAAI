import { test, expect } from "@playwright/test";

async function dismissWelcomeModal(page: import("@playwright/test").Page) {
  const explore = page.getByRole("button", { name: "Explore on My Own" });
  if (await explore.isVisible().catch(() => false)) {
    await explore.click();
  }
}

async function startFromCleanStorage(page: import("@playwright/test").Page) {
  // Carrega a app, fecha onboarding (se aparecer), limpa storage e recarrega.
  // Assim garantimos isolamento sem “limpar de novo” a cada reload do próprio teste.
  await page.goto("/");
  await dismissWelcomeModal(page);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await dismissWelcomeModal(page);
}

test("criar contrato pelo menu (New Contract)", async ({ page }) => {
  await startFromCleanStorage(page);

  // Abre switcher de contrato (dropdown no header)
  await page.locator('[data-tour="contract-switcher"] button').first().click();
  await page.getByRole("menuitem", { name: "New Contract" }).click();

  await page.getByLabel("Contract Name").fill("E2E - NDA");
  await page.getByRole("button", { name: "Create Contract" }).click();

  await expect(page.getByRole("heading", { name: "Clause Items" })).toBeVisible();
});

test("adicionar cláusula e ver no grid", async ({ page }) => {
  await startFromCleanStorage(page);

  await page.getByRole("button", { name: "Add Clause" }).click();

  await page.getByLabel("Topic *").fill("Liability");
  await page.getByLabel("Issue Summary *").fill("E2E - limitar responsabilidade");

  await page.getByRole("button", { name: "Add Clause" }).nth(1).click();

  await expect(page.getByText("E2E - limitar responsabilidade")).toBeVisible();
});

test("persistir após reload (localStorage)", async ({ page }) => {
  await startFromCleanStorage(page);

  await page.getByRole("button", { name: "Add Clause" }).click();

  await page.getByLabel("Topic *").fill("Confidentiality");
  await page.getByLabel("Issue Summary *").fill("E2E - confidencialidade 2 anos");

  await page.getByRole("button", { name: "Add Clause" }).nth(1).click();
  await expect(page.getByText("E2E - confidencialidade 2 anos")).toBeVisible();

  await page.reload();
  await dismissWelcomeModal(page);
  await expect(page.getByText("E2E - confidencialidade 2 anos")).toBeVisible();
});

