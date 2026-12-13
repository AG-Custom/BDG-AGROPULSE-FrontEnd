<template>
  <q-banner dense rounded class="fiscal-nota q-mb-md">
    <template #avatar>
      <q-icon :name="icon" color="info" />
    </template>
    <slot />
  </q-banner>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ icon?: string }>(), { icon: 'info' });
</script>

<style scoped>
.fiscal-nota {
  background: var(--color-surface-muted);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}
</style>
