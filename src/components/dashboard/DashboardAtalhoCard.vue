<template>
  <agro-card>
    <div class="secao-header">
      <div class="text-subtitle1">{{ titulo }}</div>
      <agro-btn flat dense color="primary" :label="rotuloLink" :descricao="descricaoLink" :to="destino" />
    </div>
    <metric-tile :label="rotulo" :value="String(quantidade)" :icon="icon" :accent="quantidade > 0" />
  </agro-card>
</template>

<script setup lang="ts">
import AgroBtn from 'components/ui/AgroBtn.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import type { RouteLocationRaw } from 'vue-router';

defineProps<{
  titulo: string;
  rotulo: string;
  quantidade: number;
  icon: string;
  rotuloLink: string;
  descricaoLink: string;
  destino: RouteLocationRaw;
}>();
</script>

<style scoped>
.secao-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-3);
}
</style>
