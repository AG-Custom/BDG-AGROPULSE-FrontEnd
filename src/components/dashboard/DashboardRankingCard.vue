<template>
  <agro-card>
    <div class="secao-header">
      <div class="text-subtitle1">Ranking de unidades</div>
      <relatorio-export-buttons :loading="exportando" @exportar="exportar" />
    </div>
    <empty-state
      v-if="ranking.length === 0"
      titulo="Sem ranking"
      descricao="Não há dados de unidades no período."
      icon="emoji_events"
    />
    <q-table
      v-else
      flat
      bordered
      dense
      row-key="unidadeId"
      :rows="rankingComPosicao"
      :columns="colunas"
      hide-pagination
      :rows-per-page-options="[0]"
    >
      <template #body-cell-posicao="props">
        <q-td :props="props" class="text-metric">{{ props.row.posicao }}</q-td>
      </template>
      <template #body-cell-faturamento="props">
        <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.faturamento) }}</q-td>
      </template>
      <template #body-cell-margemPercentual="props">
        <q-td :props="props" class="text-metric">
          {{ percentual(verCustos ? props.row.margemPercentual : null) }}
        </q-td>
      </template>
      <template #body-cell-metaAtingimentoPercentual="props">
        <q-td :props="props" class="text-metric">
          {{ percentual(props.row.metaAtingimentoPercentual) }}
        </q-td>
      </template>
      <template #body-cell-inadimplenciaValor="props">
        <q-td :props="props" class="text-metric">
          {{ formatarMoeda(props.row.inadimplenciaValor) }}
        </q-td>
      </template>
    </q-table>
  </agro-card>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorios } from 'composables/useRelatorios';
import { useVerCustos } from 'composables/useVerCustos';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { RankingUnidadeItemDto } from 'types/dtos/relatorio.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { computed } from 'vue';

const props = defineProps<{
  ranking: RankingUnidadeItemDto[];
  dias: number;
}>();

const { exportando, exportarRankingUnidades } = useRelatorios();
const { verCustos } = useVerCustos();

const rankingComPosicao = computed(() =>
  props.ranking.map((item, index) => ({ ...item, posicao: index + 1 })),
);

const colunas: QTableColumn[] = [
  { name: 'posicao', label: '#', field: 'posicao', align: 'left' },
  { name: 'unidadeNome', label: 'Unidade', field: 'unidadeNome', align: 'left' },
  { name: 'faturamento', label: 'Faturamento', field: 'faturamento', align: 'right' },
  { name: 'margemPercentual', label: 'Margem %', field: 'margemPercentual', align: 'right' },
  {
    name: 'metaAtingimentoPercentual',
    label: 'Meta %',
    field: 'metaAtingimentoPercentual',
    align: 'right',
  },
  {
    name: 'inadimplenciaValor',
    label: 'Inadimplência',
    field: 'inadimplenciaValor',
    align: 'right',
  },
];

function percentual(valor: number | null | undefined): string {
  return valor != null ? `${formatarDecimal(valor)}%` : '—';
}

async function exportar(formato: ExportacaoFormatoValor): Promise<void> {
  await exportarRankingUnidades(formato, { dias: props.dias || undefined });
}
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
