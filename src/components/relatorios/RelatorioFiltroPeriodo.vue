<template>
  <div class="filtro-periodo">
    <q-select
      :model-value="modelValue.anoSafra ?? null"
      outlined
      dense
      clearable
      emit-value
      map-options
      label="Ano-safra"
      class="filtro-periodo__campo"
      :options="opcoes"
      :loading="carregando"
      @update:model-value="selecionarAnoSafra"
    />
    <q-input
      :model-value="modelValue.de ?? ''"
      outlined
      dense
      type="date"
      label="De"
      class="filtro-periodo__campo"
      :disable="anoSafraAtivo"
      @update:model-value="atualizar({ de: texto($event) })"
    />
    <q-input
      :model-value="modelValue.ate ?? ''"
      outlined
      dense
      type="date"
      label="Até"
      class="filtro-periodo__campo"
      :disable="anoSafraAtivo"
      @update:model-value="atualizar({ ate: texto($event) })"
    />
  </div>
</template>

<script setup lang="ts">
import { useAnosSafra } from 'composables/useAnosSafra';
import type { FiltroPeriodoRelatorio } from 'utils/relatorios';
import { computed, onMounted } from 'vue';

const props = defineProps<{ modelValue: FiltroPeriodoRelatorio }>();
const emit = defineEmits<{ 'update:modelValue': [valor: FiltroPeriodoRelatorio] }>();

const { opcoes, carregando, carregar, buscar } = useAnosSafra();

const anoSafraAtivo = computed(() => Boolean(props.modelValue.anoSafra));

function texto(valor: string | number | null): string | undefined {
  return valor ? String(valor) : undefined;
}

function atualizar(parcial: Partial<FiltroPeriodoRelatorio>): void {
  emit('update:modelValue', { ...props.modelValue, ...parcial });
}

function selecionarAnoSafra(rotulo: string | null): void {
  const ano = buscar(rotulo ?? undefined);

  if (!ano) {
    emit('update:modelValue', { de: undefined, ate: undefined, anoSafra: undefined });
    return;
  }

  emit('update:modelValue', { de: ano.inicio, ate: ano.fim, anoSafra: ano.rotulo });
}

onMounted(() => {
  void carregar();
});
</script>

<style scoped>
.filtro-periodo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
}

.filtro-periodo__campo {
  min-width: 160px;
}
</style>
