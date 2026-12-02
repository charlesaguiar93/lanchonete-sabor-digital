# 🍔 Lanchonete Sabor Digital — Vue.js 3 + Vite

Aplicação SPA de pedidos online com filtro por categoria, carrinho de compras reativo, cupons de desconto, cálculo de frete e janela modal reutilizável com slots.

## Como Executar o Projeto
```bash
npm install
npm run dev
```

## Capturas de Tela
### 1. Filtro por Categoria e Itens no Carrinho
![Filtro e carrinho](prints/print1-categoria-carrinho.png)

### 2. Carrinho com Cupom Válido Aplicado
![Cupom aplicado](prints/print2-cupom.png)

### 3. Modal de Pedido Confirmado
![Modal confirmado](prints/print3-modal.png)

## Perguntas de Reflexão
1. **O que é um slot e qual é a diferença entre o slot padrão e um slot nomeado?**
   Um *slot* é um espaço reservado dentro de um componente filho onde o componente pai pode injetar conteúdo HTML/template. O **slot padrão** (`<slot></slot>`) recebe todo o conteúdo enviado sem nome (usado no corpo da `JanelaModal.vue` para os parágrafos do resumo do pedido), enquanto o **slot nomeado** (`<slot name="selo">`, `<slot name="titulo">`, `<slot name="rodape">`) direciona o conteúdo para lugares específicos usando `<template #nome>` (usado para o selo `⭐ Mais pedido` no `CartaoProduto.vue` e para o título e botão *Fazer novo pedido* no `JanelaModal.vue`).

2. **Por que o subtotal e o total são `computed`, e não variáveis atualizadas dentro das funções `adicionar` e `diminuir`?**
   Porque como `computed`, eles são recalculados automaticamente sempre que `carrinho`, `entrega` ou `codigoCupom` mudam. Atualizar manualmente em cada função duplicaria lógica e correria o risco de deixar o total dessincronizado ao aplicar cupons ou alternar a entrega.

3. **Como funciona o `reduce` que calcula o subtotal?**
   O `reduce` percorre cada `item` do vetor `props.itens` iniciando com o acumulador `soma = 0`. A cada passo, ele multiplica `item.produto.preco * item.quantidade`, soma ao acumulador e repassa o valor acumulado para o próximo item, devolvendo o subtotal completo ao final.

4. **Diferença entre `v-show` (contador do botão) e `v-if` (modal), e por que cada um foi usado:**
   O `v-show` mantém o elemento no DOM e apenas alterna `display: none`, sendo ideal para o contador do botão que aparece e some com frequência a cada clique. Já o `v-if` cria e remove o elemento do DOM conforme a condição, sendo melhor para o `JanelaModal.vue` porque ele ocupa a tela inteira e só é exibido pontualmente ao finalizar o pedido.

5. **Maior dificuldade durante a atividade e como foi resolvida:**
   A maior atenção foi organizar a comunicação entre os componentes filhos (`CartaoProduto` e `CarrinhoPedido`) e o `App.vue` mantendo o estado do `carrinho` centralizado no pai, além de validar os cupons independentemente de estarem em maiúsculas ou minúsculas usando `.trim().toUpperCase()`.
