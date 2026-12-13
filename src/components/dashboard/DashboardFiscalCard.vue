<template>
  <agro-card>
    <div class="text-subtitle1 q-mb-sm">Fiscal</div>
    <div class="atalhos">
      <agro-btn
        v-for="atalho in atalhos"
        :key="atalho.rota"
        outline
        color="primary"
        :icon="atalho.icon"
        :label="atalho.label"
        :descricao="`Ir para ${atalho.label.toLowerCase()}`"
        :to="{ name: atalho.rota }"
      />
    </div>
  </agro-card>
</template>

<script setup lang="ts">
import AgroBtn from 'components/ui/AgroBtn.vue';
import AgroCard from 'components/ui/AgroCard.vue';

const atalhos = [
  { label: 'Notas fiscais', rota: 'fiscal-notas-fiscais', icon: 'receipt_long' },
  { label: 'NF-e recebidas', rota: 'fiscal-nfes-recebidas', icon: 'move_to_inbox' },
  { label: 'Livro fiscal', rota: 'fiscal-livro-fiscal', icon: 'menu_book' },
  { label: 'Apuração ICMS', rota: 'fiscal-apuracao-icms', icon: 'calculate' },
  { label: 'Obrigações', rota: 'fiscal-obrigacoes', icon: 'event_note' },
  { label: 'Contingência', rota: 'fiscal-contingencia', icon: 'cloud_off' },
] as const;
</script>

<style scoped>
.atalhos {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}
</style>
