import { defineConfig } from "@playwright/test";

// Teste end-to-end: exige o backend Django já rodando em
// http://127.0.0.1:8000 (python manage.py runserver). O Vite é subido
// automaticamente pelo Playwright antes dos testes.
export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:5173",
  },
  webServer: {
    command: "npm run dev -- --port 5173",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
