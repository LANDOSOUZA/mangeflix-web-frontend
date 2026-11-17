import { createRouter, createWebHistory } from "vue-router";

import LoginView from "../views/LoginView.vue";
import CadastroView from "../views/CadastroView.vue";
import FilmesView from "../views/FilmesView.vue";
import FavoritosView from "../views/FavoritosView.vue";

const routes = [
  { path: "/", redirect: "/filmes" },
  { path: "/login", name: "login", component: LoginView, meta: { publica: true } },
  { path: "/cadastro", name: "cadastro", component: CadastroView, meta: { publica: true } },
  { path: "/filmes", name: "filmes", component: FilmesView },
  { path: "/favoritos", name: "favoritos", component: FavoritosView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Protege as telas de catálogo e favoritos: sem token, manda pro login.
router.beforeEach((to) => {
  const autenticado = !!localStorage.getItem("access_token");

  if (!to.meta.publica && !autenticado) {
    return { name: "login" };
  }

  if (to.meta.publica && autenticado) {
    return { name: "filmes" };
  }
});

export default router;
