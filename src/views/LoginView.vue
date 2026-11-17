<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api, { extrairMensagemDeErro } from "../services/api";

const router = useRouter();

const usuario = ref("");
const senha = ref("");
const carregando = ref(false);
const mensagemErro = ref("");

async function entrar() {
  mensagemErro.value = "";

  if (!usuario.value || !senha.value) {
    mensagemErro.value = "Preencha usuário e senha.";
    return;
  }

  carregando.value = true;
  try {
    const resposta = await api.post("/login/", {
      username: usuario.value,
      password: senha.value,
    });
    localStorage.setItem("access_token", resposta.data.access);
    localStorage.setItem("refresh_token", resposta.data.refresh);
    router.push({ name: "filmes" });
  } catch (erro) {
    if (erro.response?.status === 401) {
      mensagemErro.value = "Usuário ou senha inválidos.";
    } else {
      mensagemErro.value = extrairMensagemDeErro(erro);
    }
  } finally {
    carregando.value = false;
  }
}
</script>

<template>
  <div class="tela-centralizada">
    <form class="caixa" @submit.prevent="entrar">
      <h1>MangeFlix</h1>

      <label for="usuario">Usuário ou e-mail</label>
      <input id="usuario" v-model="usuario" type="text" autocomplete="username" />

      <label for="senha">Senha</label>
      <input id="senha" v-model="senha" type="password" autocomplete="current-password" />

      <p v-if="mensagemErro" class="erro">{{ mensagemErro }}</p>

      <button type="submit" :disabled="carregando">
        {{ carregando ? "Entrando..." : "Entrar" }}
      </button>

      <router-link to="/cadastro" class="link-cadastro">
        Não tem conta? Cadastre-se
      </router-link>
    </form>
  </div>
</template>

<style scoped>
.tela-centralizada {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #141414;
}

.caixa {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  max-width: 320px;
  padding: 2rem;
  background-color: #1f1f1f;
  border-radius: 8px;
}

.caixa h1 {
  text-align: center;
  color: #e50914;
  margin: 0 0 0.5rem;
}

label {
  color: #ccc;
  font-size: 0.85rem;
}

input {
  padding: 0.6rem;
  border-radius: 4px;
  border: 1px solid #444;
  background-color: #2a2a2a;
  color: #fff;
}

button {
  margin-top: 0.5rem;
  padding: 0.7rem;
  border: none;
  border-radius: 4px;
  background-color: #e50914;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: default;
}

.erro {
  color: #ff6b6b;
  font-size: 0.85rem;
  margin: 0;
}

.link-cadastro {
  text-align: center;
  color: #aaa;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}
</style>
