<script setup>
const emit = defineEmits(['fechar'])
</script>

<template>
  <div class="fundo-modal" @click.self="emit('fechar')">
    <div class="janela">
      <h2>
        <slot name="titulo">Aviso</slot>
      </h2>

      <div class="conteudo">
        <slot></slot>
      </div>

      <div class="rodape">
        <slot name="rodape">
          <button type="button" class="btn-padrao" @click="emit('fechar')">
            Fechar
          </button>
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fundo-modal {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 50;
}
.janela {
  background: #ffffff;
  border-radius: 14px;
  padding: 24px;
  max-width: 420px;
  width: 100%;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
h2 {
  margin: 0;
  font-size: 1.25rem;
  color: #1e293b;
}
.conteudo {
  color: #334155;
  font-size: 0.96rem;
  line-height: 1.5;
}
.rodape {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.btn-padrao {
  background: #334155;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 9px 16px;
  font-weight: 600;
  cursor: pointer;
}
</style>
