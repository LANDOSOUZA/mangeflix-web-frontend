<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api, { extrairMensagemDeErro } from "../services/api";

const router = useRouter();

const nome = ref("");
const email = ref("");
const senha = ref("");
const confirmarSenha = ref("");
const carregando = ref(false);
const mensagemErro = ref("");
const mensagemSucesso = ref("");

async function cadastrar() {
  mensagemErro.value = "";
  mensagemSucesso.value = "";

  if (!nome.value || !email.value || !senha.value || !confirmarSenha.value) {
    mensagemErro.value = "Preencha todos os campos obrigatórios.";
    return;
  }
  if (senha.value !== confirmarSenha.value) {
    mensagemErro.value = "As senhas não coincidem.";
    return;
  }

  carregando.value = true;
  try {
    await api.post("/cadastro/", {
      nome: nome.value,
      email: email.value,
      password: senha.value,
      confirmar_senha: confirmarSenha.value,
    });
    mensagemSucesso.value = "Cadastro realizado! Redirecionando para o login...";
    setTimeout(() => router.push({ name: "login" }), 1200);
  } catch (erro) {
    mensagemErro.value = extrairMensagemDeErro(erro);
  } finally {
    carregando.value = false;
  }
}
</script>

<template>
  <div class="tela-centralizada">
    <form class="caixa" @submit.prevent="cadastrar">
      <h1>Criar conta</h1>

      <label for="nome">Nome de usuário</label>
      <input id="nome" v-model="nome" type="text" autocomplete="username" />

      <label for="email">E-mail</label>
      <input id="email" v-model="email" type="email" autocomplete="email" />

      <label for="senha">Senha</label>
      <input id="senha" v-model="senha" type="password" autocomplete="new-password" />

      <label for="confirmarSenha">Confirmação de senha</label>
      <input
        id="confirmarSenha"
        v-model="confirmarSenha"
        type="password"
        autocomplete="new-password"
      />

      <p v-if="mensagemErro" class="erro">{{ mensagemErro }}</p>
      <p v-if="mensagemSucesso" class="sucesso">{{ mensagemSucesso }}</p>

      <button type="submit" :disabled="carregando">
        {{ carregando ? "Cadastrando..." : "Cadastrar" }}
      </button>

      <router-link to="/login" class="link-cadastro">Já tem conta? Faça login</router-link>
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

.sucesso {
  color: #4caf50;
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
