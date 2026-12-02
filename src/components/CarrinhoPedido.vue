<script setup>
import { ref, computed } from 'vue'
import { moeda } from '../formatar.js'

const props = defineProps({
  itens: { type: Array, required: true },
  cupons: { type: Object, required: true }
})

const emit = defineEmits(['adicionar', 'diminuir', 'finalizar'])

const entrega = ref(true)
const codigoCupom = ref('')

const quantidadeTotal = computed(() =>
  props.itens.reduce((soma, item) => soma + item.quantidade, 0)
)

const subtotal = computed(() =>
  props.itens.reduce(
    (soma, item) => soma + item.produto.preco * item.quantidade,
    0
  )
)

const cupomLimpo = computed(() => codigoCupom.value.trim().toUpperCase())

const percentualCupom = computed(() => {
  if (!cupomLimpo.value) return 0
  return props.cupons[cupomLimpo.value] || 0
})

const cupomInvalido = computed(() => {
  return cupomLimpo.value.length > 0 && !props.cupons[cupomLimpo.value]
})

const desconto = computed(() => (subtotal.value * percentualCupom.value) / 100)

const taxaEntrega = computed(() => {
  if (!entrega.value || subtotal.value === 0 || subtotal.value >= 80) return 0
  return 7
})

const total = computed(() => Math.max(0, subtotal.value - desconto.value + taxaEntrega.value))

function enviarPedido() {
  if (props.itens.length === 0) return

  emit('finalizar', {
    quantidade: quantidadeTotal.value,
    total: total.value,
    tempo: entrega.value ? '45 min' : '20 min',
    entrega: entrega.value
  })
}
</script>

<template>
  <aside class="carrinho">
    <h2>🛒 Seu pedido</h2>

    <p v-if="itens.length === 0" class="vazio">
      Seu carrinho está vazio. Escolha itens no cardápio ao lado.
    </p>

    <template v-else>
      <ul class="lista-itens">
        <li v-for="item in itens" :key="item.produto.id" class="linha-item">
          <span class="nome-item">{{ item.produto.nome }}</span>

          <div class="controles-qtd">
            <button type="button" @click="emit('diminuir', item.produto.id)">−</button>
            <span>{{ item.quantidade }}</span>
            <button type="button" @click="emit('adicionar', item.produto)">+</button>
          </div>

          <span class="valor-item">{{ moeda(item.produto.preco * item.quantidade) }}</span>
        </li>
      </ul>

      <label class="opcao-entrega">
        <input v-model="entrega" type="checkbox" />
        <span>Entrega em casa</span>
      </label>

      <div class="bloco-cupom">
        <input
          v-model="codigoCupom"
          type="text"
          placeholder="Cupom (ALUNO10 ou VUE20)"
        />
        <p v-if="cupomInvalido" class="erro-cupom">Cupom inválido</p>
      </div>

      <div class="resumo-valores">
        <div class="linha-valor">
          <span>Subtotal</span>
          <span>{{ moeda(subtotal) }}</span>
        </div>

        <div v-if="percentualCupom > 0" class="linha-valor desconto">
          <span>Desconto ({{ percentualCupom }}%)</span>
          <span>− {{ moeda(desconto) }}</span>
        </div>

        <div class="linha-valor">
          <span>Entrega</span>
          <span>{{ taxaEntrega === 0 ? 'Grátis' : moeda(taxaEntrega) }}</span>
        </div>

        <div class="linha-valor total">
          <strong>Total</strong>
          <strong>{{ moeda(total) }}</strong>
        </div>
      </div>

      <button type="button" class="btn-finalizar" @click="enviarPedido">
        Finalizar pedido ({{ quantidadeTotal }} {{ quantidadeTotal === 1 ? 'item' : 'itens' }})
      </button>
    </template>
  </aside>
</template>

<style scoped>
.carrinho {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-self: start;
}
h2 {
  margin: 0;
  font-size: 1.2rem;
  color: #1e293b;
}
.vazio {
  margin: 0;
  color: #64748b;
  font-size: 0.92rem;
}
.lista-itens {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.linha-item {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 10px;
  font-size: 0.92rem;
}
.controles-qtd {
  display: flex;
  align-items: center;
  gap: 8px;
}
.controles-qtd button {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  font-weight: 700;
  cursor: pointer;
}
.valor-item {
  font-weight: 500;
  min-width: 72px;
  text-align: right;
}
.opcao-entrega {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.92rem;
  cursor: pointer;
}
.bloco-cupom input {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.92rem;
}
.erro-cupom {
  margin: 4px 0 0;
  color: #dc2626;
  font-size: 0.85rem;
  font-weight: 600;
}
.resumo-valores {
  border-top: 1px solid #e2e8f0;
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.92rem;
}
.linha-valor {
  display: flex;
  justify-content: space-between;
}
.linha-valor.desconto {
  color: #16a34a;
}
.linha-valor.total {
  font-size: 1.08rem;
  margin-top: 4px;
}
.btn-finalizar {
  background: #16a34a;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 12px;
  font-size: 0.98rem;
  font-weight: 600;
  cursor: pointer;
}
.btn-finalizar:hover {
  background: #15803d;
}
</style>
