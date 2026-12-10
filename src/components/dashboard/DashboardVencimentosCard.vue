<template>
  <agro-card class="vencimentos-card" :class="{ 'vencimentos-card--alerta': possuiVencidos }">
    <div class="secao-header">
      <div class="vencimentos-card__titulo">
        <q-icon
          :name="possuiVencidos ? 'warning' : 'event_available'"
          size="22px"
          class="vencimentos-card__icone"
          aria-hidden="true"
        />
        <div class="text-subtitle1">Contas a pagar e receber</div>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <div v-for="bloco in blocos" :key="bloco.titulo" class="col-12 col-md-6">
        <div class="vencimentos-bloco">
          <div class="vencimentos-bloco__topo">
            <span class="text-weight-medium">{{ bloco.titulo }}</span>
            <agro-btn
              flat
              dense
              color="primary"
              label="Ver contas"
              :descricao="`Ir para ${bloco.titulo.toLowerCase()}`"
              :to="{ name: bloco.routeName }"
            />
          </div>
          <div class="vencimentos-linha" :class="{ 'vencimentos-linha--vencido': bloco.resumo.vencidosQuantidade > 0 }">
            <span>Vencidas</span>
            <span class="text-metric">
              {{ rotuloQuantidade(bloco.resumo.vencidosQuantidade) }} ·
              {{ formatarMoeda(bloco.resumo.vencidosValor) }}
            </span>
          </div>
          <div class="vencimentos-linha" :class="{ 'vencimentos-linha--a-vencer': bloco.resumo.aVencerQuantidade > 0 }">
            <span>Vencem em até {{ bloco.resumo.aVencerDias }} dias</span>
            <span class="text-metric">
              {{ rotuloQuantidade(bloco.resumo.aVencerQuantidade) }} ·
              {{ formatarMoeda(bloco.resumo.aVencerValor) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </agro-card>
</template>

<script setup lang="ts">
import AgroCard from 'components/ui/AgroCard.vue';
import type { ResumoVencimentosDto } from 'types/dtos/relatorio.dto';
import { formatarMoeda } from 'utils/formatters';
import { computed } from 'vue';

const props = defineProps<{
  receber: ResumoVencimentosDto;
  pagar: ResumoVencimentosDto;
}>();

const blocos = computed(() => [
  { titulo: 'Contas a receber', routeName: 'contas-receber', resumo: props.receber },
  { titulo: 'Contas a pagar', routeName: 'contas-pagar', resumo: props.pagar },
]);

const possuiVencidos = computed(
  () => props.receber.vencidosQuantidade > 0 || props.pagar.vencidosQuantidade > 0,
);

function rotuloQuantidade(quantidade: number): string {
  return quantidade === 1 ? '1 título' : `${quantidade} títulos`;
}
</script>

<style scoped>
.vencimentos-card--alerta {
  border-left: var(--border-width-accent) solid var(--color-warning-500);
}

.secao-header {
  align-items: center;
  display: flex;
  gap: var(--spacing-2);
  justify-content: space-between;
  margin-bottom: var(--spacing-3);
}

.vencimentos-card__titulo {
  align-items: center;
  display: flex;
  gap: var(--spacing-2);
}

.vencimentos-card__icone {
  color: var(--color-primary-600);
}

.vencimentos-card--alerta .vencimentos-card__icone {
  color: var(--color-warning-700);
}

.vencimentos-bloco {
  display: grid;
  gap: var(--spacing-2);
}

.vencimentos-bloco__topo {
  align-items: center;
  display: flex;
  justify-content: space-between;
}

.vencimentos-linha {
  align-items: center;
  border-radius: var(--radius-md);
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  justify-content: space-between;
  padding: var(--spacing-2) var(--spacing-3);
  background: var(--color-surface-sunken);
}

.vencimentos-linha--vencido {
  background: var(--color-error-50);
  color: var(--color-error-700);
}

.vencimentos-linha--a-vencer {
  background: var(--color-warning-50);
  color: var(--color-warning-700);
}
</style>
