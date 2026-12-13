<template>
  <div>
    <fiscal-metricas :metricas="metricas" />
    <div class="saldo-titulo">
      Saldo estimado por competência
      <agro-badge label="Estimativa gerencial" variant="warning" />
    </div>
    <q-table
      flat
      bordered
      row-key="chave"
      :rows="linhas"
      :columns="colunas"
      hide-pagination
      :rows-per-page-options="[0]"
      class="q-mb-md"
    />
  </div>
</template>

<script setup lang="ts">
import FiscalMetricas from 'components/relatorios/fiscal/FiscalMetricas.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import type { QTableColumn } from 'quasar';
import type { PisCofinsPeriodoDto, PisCofinsSaldoDto } from 'types/dtos/relatorios/fiscal.dto';
import { formatarMoeda } from 'utils/formatters';
import { rotuloCompetencia } from 'utils/relatorios/fiscalCompetencia';
import { computed } from 'vue';

const props = defineProps<{ relatorio: PisCofinsPeriodoDto }>();

const moeda = (v: number) => formatarMoeda(v);
const linhas = computed(() =>
  props.relatorio.saldos.map((s) => ({ ...s, chave: `${s.competencia}-${s.tributo}` })),
);
const colunas: QTableColumn<PisCofinsSaldoDto>[] = [
  { name: 'competencia', label: 'Competência', field: 'competencia', align: 'left', format: rotuloCompetencia },
  { name: 'tributo', label: 'Tributo', field: (s) => s.tributo.toUpperCase(), align: 'left' },
  { name: 'debitos', label: 'Débitos', field: 'debitos', align: 'right', format: moeda },
  { name: 'creditos', label: 'Créditos', field: 'creditos', align: 'right', format: moeda },
  { name: 'saldoARecolher', label: 'A recolher (est.)', field: 'saldoARecolher', align: 'right', format: moeda },
  { name: 'saldoCredor', label: 'Saldo credor (est.)', field: 'saldoCredor', align: 'right', format: moeda },
];

function total(tributo: 'Pis' | 'Cofins', campo: 'saldoARecolher' | 'saldoCredor'): number {
  return props.relatorio.saldos.filter((s) => s.tributo === tributo).reduce((t, s) => t + s[campo], 0);
}

const metricas = computed(() => [
  { label: 'PIS a recolher (est.)', valor: formatarMoeda(total('Pis', 'saldoARecolher')), icon: 'payments', destaque: true },
  { label: 'COFINS a recolher (est.)', valor: formatarMoeda(total('Cofins', 'saldoARecolher')), icon: 'payments', destaque: true },
  { label: 'PIS saldo credor (est.)', valor: formatarMoeda(total('Pis', 'saldoCredor')), icon: 'savings' },
  { label: 'COFINS saldo credor (est.)', valor: formatarMoeda(total('Cofins', 'saldoCredor')), icon: 'savings' },
]);
</script>

<style scoped>
.saldo-titulo {
  align-items: center;
  color: var(--color-text-primary);
  display: flex;
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-3);
}
</style>
