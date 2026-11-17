import { test, expect } from "@playwright/test";

// Teste end-to-end do fluxo completo: cadastro -> login -> favoritar ->
// ver favoritos -> remover favorito -> logout -> proteção de rota.
// Precisa do backend rodando em http://127.0.0.1:8000.
test("fluxo completo: cadastro, login, favoritos e logout", async ({ page }) => {
  const usuario = `e2euser${Date.now()}`;

  await page.goto("/");
  await expect(page).toHaveURL(/\/login$/);

  await page.click("text=Não tem conta? Cadastre-se");
  await page.fill("#nome", usuario);
  await page.fill("#email", `${usuario}@teste.com`);
  await page.fill("#senha", "senha123");
  await page.fill("#confirmarSenha", "senha123");
  await page.click('button:has-text("Cadastrar")');
  await expect(page).toHaveURL(/\/login$/);

  await page.fill("#usuario", usuario);
  await page.fill("#senha", "senha123");
  await page.click('button:has-text("Entrar")');
  await expect(page).toHaveURL(/\/filmes$/);

  await expect(page.locator(".card").first()).toBeVisible();

  await page.locator(".card").first().locator('button:has-text("Favoritar")').click();
  await expect(page.locator(".card.favoritado")).toHaveCount(1);

  await page.click("text=Meus favoritos");
  await expect(page).toHaveURL(/\/favoritos$/);
  await expect(page.locator(".card")).toHaveCount(1);

  await page.click('button:has-text("Remover dos favoritos")');
  await expect(page.getByText("Você ainda não tem filmes favoritos")).toBeVisible();

  await page.click('button:has-text("Sair")');
  await expect(page).toHaveURL(/\/login$/);

  await page.goto("/filmes");
  await expect(page).toHaveURL(/\/login$/);
});
