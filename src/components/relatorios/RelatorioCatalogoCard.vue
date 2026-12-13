<template>
  <button type="button" class="relatorio-card" @click="emit('abrir', item.routeName)">
    <div class="relatorio-card__topo">
      <q-icon :name="item.icon" size="28px" class="relatorio-card__icon" />
      <q-badge v-if="item.exigeVerCustos" outline color="primary" label="Custos" />
    </div>
    <h3 class="relatorio-card__titulo">{{ item.titulo }}</h3>
    <p class="relatorio-card__descricao">{{ item.descricao }}</p>
    <span class="relatorio-card__acao">Abrir relatório</span>
  </button>
</template>

<script setup lang="ts">
import type { RelatorioCatalogoItem } from 'constants/relatorios-catalogo';

defineProps<{ item: RelatorioCatalogoItem }>();

const emit = defineEmits<{ abrir: [routeName: string] }>();
</script>

<style scoped lang="scss">
.relatorio-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-2);
  padding: var(--spacing-5);
  text-align: left;
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  background: var(--color-surface-default);
  cursor: pointer;
  transition:
    border-color var(--duration-fast) ease,
    box-shadow var(--duration-fast) ease;
}

.relatorio-card:hover {
  border-color: var(--color-primary-500);
  box-shadow: var(--shadow-card-hover);
}

.relatorio-card__topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-bottom: var(--spacing-1);
}

.relatorio-card__icon {
  color: var(--color-primary-500);
}

.relatorio-card__titulo {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--font-size-md);
  color: var(--color-text-primary);
}

.relatorio-card__descricao {
  margin: 0;
  flex: 1;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  line-height: 1.45;
}

.relatorio-card__acao {
  margin-top: var(--spacing-2);
  color: var(--color-primary-600, var(--color-primary-500));
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}
</style>
