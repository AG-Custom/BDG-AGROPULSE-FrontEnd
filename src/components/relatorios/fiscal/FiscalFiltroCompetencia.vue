<template>
  <div class="filtro-competencia">
    <q-input
      :model-value="modelValue.competenciaInicio"
      outlined
      dense
      mask="####-##"
      placeholder="AAAA-MM"
      label="Competência inicial"
      class="filtro-competencia__campo"
      @update:model-value="atualizar({ competenciaInicio: texto($event) })"
    />
    <q-input
      :model-value="modelValue.competenciaFim"
      outlined
      dense
      mask="####-##"
      placeholder="AAAA-MM"
      label="Competência final"
      class="filtro-competencia__campo"
      @update:model-value="atualizar({ competenciaFim: texto($event) })"
    />
  </div>
</template>

<script setup lang="ts">
import type { FiltroCompetenciaFiscal } from 'utils/relatorios/fiscalCompetencia';

const props = defineProps<{ modelValue: FiltroCompetenciaFiscal }>();
const emit = defineEmits<{ 'update:modelValue': [valor: FiltroCompetenciaFiscal] }>();

function texto(valor: string | number | null): string {
  return valor ? String(valor) : '';
}

function atualizar(parcial: Partial<FiltroCompetenciaFiscal>): void {
  emit('update:modelValue', { ...props.modelValue, ...parcial });
}
</script>

<style scoped>
.filtro-competencia {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
}

.filtro-competencia__campo {
  min-width: 170px;
}
</style>
