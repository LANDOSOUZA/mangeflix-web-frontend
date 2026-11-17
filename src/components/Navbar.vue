<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function sair() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  router.push({ name: "login" });
}
</script>

<template>
  <nav class="navbar">
    <span class="marca">MangeFlix</span>
    <div class="links">
      <router-link to="/filmes">Catálogo</router-link>
      <router-link to="/favoritos">Meus favoritos</router-link>
      <button class="sair" @click="sair">Sair</button>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #141414;
  color: #fff;
  padding: 0.75rem 1.5rem;
}

.marca {
  font-weight: bold;
  font-size: 1.25rem;
  color: #e50914;
}

.links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.links a {
  color: #fff;
  text-decoration: none;
}

.links a.router-link-active {
  color: #e50914;
  font-weight: bold;
}

.sair {
  background: none;
  border: 1px solid #e50914;
  color: #fff;
  padding: 0.35rem 0.75rem;
  border-radius: 4px;
  cursor: pointer;
}

.sair:hover {
  background-color: #e50914;
}
</style>
