<template>
  <div class="vendas-tiles">
    <metric-tile
      v-for="tile in tiles"
      :key="tile.label"
      :label="tile.label"
      :value="tile.value"
      :icon="tile.icon"
    />
  </div>
</template>

<script setup lang="ts">
import MetricTile from 'components/ui/MetricTile.vue';

export interface VendasTile {
  label: string;
  value: string;
  icon: string;
}

defineProps<{ tiles: VendasTile[] }>();
</script>

<style scoped>
.vendas-tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-4);
}
</style>
