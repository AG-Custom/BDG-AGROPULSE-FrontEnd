<template>
  <div class="row q-col-gutter-md q-mb-md">
    <div v-for="metrica in metricas" :key="metrica.label" class="col-12 col-sm-6 col-md-3">
      <metric-tile
        :label="metrica.label"
        :value="metrica.valor"
        :icon="metrica.icon"
        :accent="metrica.destaque"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import MetricTile from 'components/ui/MetricTile.vue';

export interface FiscalMetrica {
  label: string;
  valor: string;
  icon: string;
  destaque?: boolean;
}

defineProps<{ metricas: FiscalMetrica[] }>();
</script>
