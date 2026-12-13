<template>
  <div class="pareamento">
    <div class="pareamento__qr">
      <img v-if="qr" :src="qr" alt="QR para conectar o WhatsApp da empresa" class="pareamento__imagem" />
      <q-skeleton v-else type="rect" class="pareamento__imagem" />
    </div>
    <ol class="pareamento__passos text-body-md">
      <li>Abra o WhatsApp no celular da empresa.</li>
      <li>Toque em <strong>Mais opções</strong> (Android) ou <strong>Configurações</strong> (iPhone).</li>
      <li>Toque em <strong>Aparelhos conectados</strong> e depois em <strong>Conectar um aparelho</strong>.</li>
      <li>Aponte a câmera para este QR. Ele muda sozinho a cada poucos segundos.</li>
    </ol>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  qr: string | null;
}>();
</script>

<style scoped>
.pareamento {
  align-items: center;
  display: grid;
  gap: var(--spacing-6);
  grid-template-columns: auto 1fr;
}

.pareamento__imagem {
  border-radius: var(--radius-md);
  display: block;
  height: 240px;
  width: 240px;
}

.pareamento__passos {
  display: grid;
  gap: var(--spacing-2);
  margin: 0;
  padding-left: var(--spacing-5);
}

@media (max-width: 767px) {
  .pareamento {
    grid-template-columns: 1fr;
    justify-items: center;
  }
}
</style>
