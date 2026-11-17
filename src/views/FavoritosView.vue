<script setup>
import { onMounted, ref } from "vue";
import Navbar from "../components/Navbar.vue";
import FilmeCard from "../components/FilmeCard.vue";
import api, { extrairMensagemDeErro } from "../services/api";

const favoritos = ref([]); // cada item: { id (do favorito), filme_detalhe }
const carregando = ref(true);
const mensagemErro = ref("");

async function carregar() {
  carregando.value = true;
  mensagemErro.value = "";
  try {
    const resposta = await api.get("/favoritos/");
    favoritos.value = resposta.data;
  } catch (erro) {
    mensagemErro.value = extrairMensagemDeErro(erro);
  } finally {
    carregando.value = false;
  }
}

async function desfavoritar(favorito) {
  try {
    await api.delete(`/favoritos/${favorito.id}/`);
    favoritos.value = favoritos.value.filter((f) => f.id !== favorito.id);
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
      <h1>Meus favoritos</h1>

      <p v-if="carregando">Carregando...</p>
      <p v-else-if="mensagemErro" class="erro">{{ mensagemErro }}</p>
      <p v-else-if="favoritos.length === 0">
        Você ainda não tem filmes favoritos. Vá até o catálogo e favorite alguns!
      </p>

      <div v-else class="grade">
        <FilmeCard
          v-for="favorito in favoritos"
          :key="favorito.id"
          :filme="favorito.filme_detalhe"
          :favoritado="true"
          @desfavoritar="() => desfavoritar(favorito)"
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
