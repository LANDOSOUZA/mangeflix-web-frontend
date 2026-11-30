# MangeFlix — Frontend (Aplicações Web)

Frontend em **Vue.js** (Vite + Vue Router + Axios) da atividade somativa
**MangeFlix**, da disciplina de Aplicações Web. Consome a API do repositório
[`mangeflix-web-backend`](https://github.com/LANDOSOUZA/mangeflix-web-backend).

## Telas

- `LoginView.vue` — login
- `CadastroView.vue` — cadastro de novos usuários
- `FilmesView.vue` — catálogo de filmes, com botão de favoritar/desfavoritar
- `FavoritosView.vue` — lista de filmes favoritados pelo usuário logado

Componentes reutilizáveis: `Navbar.vue` (menu de navegação e logout) e
`FilmeCard.vue` (cartão de exibição de um filme).

## Como rodar localmente

1. Suba o backend primeiro (veja o README do `mangeflix-web-backend`), rodando em
   `http://127.0.0.1:8000`.
2. Nesta pasta:

```bash
npm install
npm run dev
```

A aplicação sobe em `http://127.0.0.1:5173`.

> O endereço do backend está configurado em `src/services/api.js`
> (`baseURL`). Ao publicar o backend em produção, troque esse endereço pela
> URL/IP real.

## Build de produção

```bash
npm run build
```

Gera os arquivos estáticos em `dist/`.

## Teste automatizado end-to-end

Testa o fluxo completo (cadastro, login, favoritar, remover favorito,
logout, proteção de rota) num navegador real, usando Playwright.

```bash
npx playwright install chromium   # só na primeira vez
npm run dev                       # numa aba, com o backend também rodando
npx playwright test               # em outra aba
```

## Autenticação

O token JWT recebido no login é salvo no `localStorage` do navegador
(`access_token` / `refresh_token`) e enviado automaticamente em toda
requisição autenticada (interceptor do Axios em `src/services/api.js`). Se a
API responder 401 (token expirado), o usuário é deslogado e redirecionado
para o login.

## Estrutura

```
src/
  components/   Navbar.vue, FilmeCard.vue
  views/        LoginView.vue, CadastroView.vue, FilmesView.vue, FavoritosView.vue
  router/       rotas e guarda de autenticação
  services/     api.js (instância do axios)
```

## Publicação (AWS Lightsail)

A aplicação está publicada em **http://54.232.145.168** (Ubuntu 24.04 + nginx +
gunicorn). O nginx entrega o site Vue em `/` e encaminha `/api/` para a API
Django. O build de produção usa a variável `VITE_API_URL=/api`:

```bash
VITE_API_URL=/api npm run build
```
