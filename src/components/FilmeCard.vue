<script setup>
defineProps({
  filme: { type: Object, required: true },
  favoritado: { type: Boolean, default: false },
});

defineEmits(["favoritar", "desfavoritar"]);
</script>

<template>
  <div class="card" :class="{ favoritado }">
    <img :src="filme.imagem" :alt="filme.titulo" class="poster" />
    <div class="info">
      <h3>{{ filme.titulo }}</h3>
      <p class="meta">
        {{ filme.ano_lancamento }}
        <span v-if="filme.duracao"> · {{ filme.duracao }}</span>
      </p>
      <p v-if="filme.nota" class="nota">Nota: {{ Number(filme.nota) }} / 5</p>
      <p v-if="filme.sinopse" class="sinopse">{{ filme.sinopse }}</p>

      <button
        v-if="!favoritado"
        class="botao favoritar"
        @click="$emit('favoritar', filme)"
      >
        ♡ Favoritar
      </button>
      <button v-else class="botao desfavoritar" @click="$emit('desfavoritar', filme)">
        ♥ Remover dos favoritos
      </button>
    </div>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  background-color: #1f1f1f;
  color: #eee;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid transparent;
  transition: border-color 0.2s;
}

.card.favoritado {
  border-color: #e50914;
}

.poster {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}

.info {
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  flex: 1;
}

.info h3 {
  margin: 0;
  font-size: 1rem;
}

.meta {
  margin: 0;
  font-size: 0.8rem;
  color: #aaa;
}

.nota {
  margin: 0;
  font-size: 0.85rem;
  font-weight: bold;
}

.sinopse {
  margin: 0;
  font-size: 0.85rem;
  flex: 1;
}

.botao {
  margin-top: auto;
  border: none;
  border-radius: 4px;
  padding: 0.5rem;
  cursor: pointer;
  font-weight: bold;
}

.favoritar {
  background-color: #e50914;
  color: #fff;
}

.desfavoritar {
  background-color: #333;
  color: #fff;
  border: 1px solid #e50914;
}
</style>
