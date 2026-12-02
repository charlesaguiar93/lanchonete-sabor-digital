<script setup>
import { ref, computed } from 'vue'
import { categorias, produtos, cupons } from './dados/cardapio.js'
import { moeda } from './formatar.js'
import CartaoProduto from './components/CartaoProduto.vue'
import CarrinhoPedido from './components/CarrinhoPedido.vue'
import JanelaModal from './components/JanelaModal.vue'

const categoriaSelecionada = ref('Todas')
const carrinho = ref([])
const resumoPedido = ref(null)

const produtosFiltrados = computed(() => {
  if (categoriaSelecionada.value === 'Todas') return produtos
  return produtos.filter((p) => p.categoria === categoriaSelecionada.value)
})

function adicionar(produto) {
  const existente = carrinho.value.find((item) => item.produto.id === produto.id)
  if (existente) {
    existente.quantidade++
  } else {
    carrinho.value.push({ produto, quantidade: 1 })
  }
}

function diminuir(id) {
  const indice = carrinho.value.findIndex((item) => item.produto.id === id)
  if (indice === -1) return

  if (carrinho.value[indice].quantidade > 1) {
    carrinho.value[indice].quantidade--
  } else {
    carrinho.value.splice(indice, 1)
  }
}

function quantidadeNoCarrinho(id) {
  const item = carrinho.value.find((i) => i.produto.id === id)
  return item ? item.quantidade : 0
}

function abrirConfirmacao(resumo) {
  resumoPedido.value = resumo
}

function novoPedido() {
  carrinho.value = []
  resumoPedido.value = null
}
</script>

<template>
  <div class="pagina">
    <header class="cabecalho">
      <h1>🍔 Lanchonete Sabor Digital</h1>
    </header>

    <main class="layout">
      <section class="coluna-cardapio">
        <div class="filtros">
          <button
            v-for="cat in ['Todas', ...categorias]"
            :key="cat"
            type="button"
            class="btn-categoria"
            :class="{ ativa: categoriaSelecionada === cat }"
            @click="categoriaSelecionada = cat"
          >
            {{ cat }}
          </button>
        </div>

        <div class="grade-produtos">
          <CartaoProduto
            v-for="prod in produtosFiltrados"
            :key="prod.id"
            :produto="prod"
            :quantidade="quantidadeNoCarrinho(prod.id)"
            @adicionar="adicionar"
          >
            <template v-if="prod.destaque" #selo>
              <span class="selo-destaque">⭐ Mais pedido</span>
            </template>
          </CartaoProduto>
        </div>
      </section>

      <CarrinhoPedido
        :itens="carrinho"
        :cupons="cupons"
        @adicionar="adicionar"
        @diminuir="diminuir"
        @finalizar="abrirConfirmacao"
      />
    </main>

    <JanelaModal v-if="resumoPedido" @fechar="resumoPedido = null">
      <template #titulo>✅ Pedido confirmado!</template>

      <p>
        Seu pedido com <strong>{{ resumoPedido.quantidade }} {{ resumoPedido.quantidade === 1 ? 'item' : 'itens' }}</strong>
        no valor total de <strong>{{ moeda(resumoPedido.total) }}</strong> foi enviado para a cozinha!
      </p>
      <p>
        Tempo estimado ({{ resumoPedido.entrega ? 'Entrega em casa' : 'Retirada no balcão' }}):
        <strong>{{ resumoPedido.tempo }}</strong>.
      </p>

      <template #rodape>
        <button type="button" class="btn-novo-pedido" @click="novoPedido">
          Fazer novo pedido
        </button>
      </template>
    </JanelaModal>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
  background: #f1f5f9;
  color: #1e293b;
}
</style>

<style scoped>
.cabecalho {
  background: #c2410c;
  color: #ffffff;
  padding: 16px 24px;
}
.cabecalho h1 {
  margin: 0;
  max-width: 1120px;
  margin-inline: auto;
  font-size: 1.5rem;
}
.layout {
  max-width: 1120px;
  margin: 24px auto;
  padding: 0 16px;
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 24px;
}
.coluna-cardapio {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.btn-categoria {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #fdba74;
  background: #ffffff;
  color: #1e293b;
  font-weight: 500;
  cursor: pointer;
}
.btn-categoria.ativa {
  background: #c2410c;
  color: #ffffff;
  border-color: #c2410c;
}
.grade-produtos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.selo-destaque {
  background: #fef3c7;
  color: #92400e;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  display: inline-block;
}
.btn-novo-pedido {
  background: #16a34a;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 18px;
  font-weight: 600;
  cursor: pointer;
}
@media (max-width: 900px) {
  .layout {
    grid-template-columns: 1fr;
  }
  .grade-produtos {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
