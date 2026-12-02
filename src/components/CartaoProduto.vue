<script setup>
import { moeda } from '../formatar.js'

defineProps({
  produto: { type: Object, required: true },
  quantidade: { type: Number, default: 0 }
})

const emit = defineEmits(['adicionar'])
</script>

<template>
  <article class="cartao">
    <div class="topo-cartao">
      <slot name="selo"></slot>
      <h3>{{ produto.nome }}</h3>
      <span class="categoria">{{ produto.categoria }}</span>
      <p class="preco">{{ moeda(produto.preco) }}</p>
    </div>

    <button type="button" class="btn-adicionar" @click="emit('adicionar', produto)">
      <span>Adicionar</span>
      <span v-show="quantidade > 0" class="contador">{{ quantidade }}</span>
    </button>
  </article>
</template>

<style scoped>
.cartao {
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}
.topo-cartao {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
h3 {
  margin: 4px 0 0;
  font-size: 1.05rem;
  color: #1e293b;
}
.categoria {
  font-size: 0.85rem;
  color: #64748b;
}
.preco {
  margin: 4px 0 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: #c2410c;
}
.btn-adicionar {
  background: #ea580c;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.btn-adicionar:hover {
  background: #c2410c;
}
.contador {
  background: #ffffff;
  color: #ea580c;
  border-radius: 999px;
  padding: 1px 8px;
  font-size: 0.82rem;
  font-weight: 700;
}
</style>
