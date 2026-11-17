<script setup>
import { onMounted, ref } from "vue";
import Navbar from "../components/Navbar.vue";
import FilmeCard from "../components/FilmeCard.vue";
import api, { extrairMensagemDeErro } from "../services/api";

const filmes = ref([]);
// Mapa filme.id -> id do registro de Favorito (precisamos dele pra poder
// remover o favorito, já que DELETE /api/favoritos/{id}/ usa o id do
// favorito, não o id do filme).
const mapaFavoritos = ref({});
const carregando = ref(true);
const mensagemErro = ref("");

async function carregar() {
  carregando.value = true;
  mensagemErro.value = "";
  try {
    const [respFilmes, respFavoritos] = await Promise.all([
      api.get("/filmes/"),
      api.get("/favoritos/"),
    ]);
    filmes.value = respFilmes.data;
    mapaFavoritos.value = Object.fromEntries(
      respFavoritos.data.map((f) => [f.filme, f.id])
    );
  } catch (erro) {
    mensagemErro.value = extrairMensagemDeErro(erro);
  } finally {
    carregando.value = false;
  }
}

async function favoritar(filme) {
  try {
    const resposta = await api.post("/favoritos/", { filme: filme.id });
    mapaFavoritos.value[filme.id] = resposta.data.id;
    filme.favoritado = true;
  } catch (erro) {
    mensagemErro.value = extrairMensagemDeErro(erro);
  }
}

async function desfavoritar(filme) {
  const idFavorito = mapaFavoritos.value[filme.id];
  if (!idFavorito) return;
  try {
    await api.delete(`/favoritos/${idFavorito}/`);
    delete mapaFavoritos.value[filme.id];
    filme.favoritado = false;
  } catch (erro) {
    mensagemErro.value = extrairMensagemDeErro(erro);
  }
}

onMounted(carregar);
</script>

<template>
  <div class="pagina">
    <Navbar />
    <main>
      <h1>Catálogo de filmes</h1>

      <p v-if="carregando">Carregando...</p>
      <p v-else-if="mensagemErro" class="erro">{{ mensagemErro }}</p>
      <p v-else-if="filmes.length === 0">Nenhum filme encontrado.</p>

      <div v-else class="grade">
        <FilmeCard
          v-for="filme in filmes"
          :key="filme.id"
          :filme="filme"
          :favoritado="filme.favoritado"
          @favoritar="favoritar"
          @desfavoritar="desfavoritar"
        />
      </div>
    </main>
  </div>
</template>

<style scoped>
.pagina {
  min-height: 100vh;
  background-color: #141414;
  color: #fff;
}

main {
  padding: 1.5rem;
}

h1 {
  margin-top: 0;
}

.erro {
  color: #ff6b6b;
}

.grade {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}
</style>
