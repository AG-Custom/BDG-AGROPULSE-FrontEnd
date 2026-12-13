<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar cobertura de estoque"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="7" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.itens.length === 0)"
      titulo="Sem dados de cobertura"
      descricao="Não há saldo nem saídas de estoque no período informado."
      icon="timelapse"
    />
    <template v-else-if="relatorio">
      <div class="metricas">
        <metric-tile
          v-for="resumo in resumos"
          :key="resumo.situacao"
          :label="rotuloSituacaoCobertura(resumo.situacao)"
          :value="resumo.quantidade"
          :icon="resumo.icon"
        />
      </div>
      <q-table
        flat
        bordered
        row-key="produtoId"
        :rows="relatorio.itens"
        :columns="colunas"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell-saidasPeriodo="props">
          <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.saidasPeriodo, 4) }}</q-td>
        </template>
        <template #body-cell-consumoMedioDiario="props">
          <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.consumoMedioDiario, 4) }}</q-td>
        </template>
        <template #body-cell-saldo="props">
          <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.saldo, 4) }}</q-td>
        </template>
        <template #body-cell-coberturaDias="props">
          <q-td :props="props" class="text-metric">
            {{ props.row.coberturaDias === null ? 'Sem giro' : formatarDecimal(props.row.coberturaDias, 1) }}
          </q-td>
        </template>
        <template #body-cell-giro="props">
          <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.giro) }}</q-td>
        </template>
        <template #body-cell-situacao="props">
          <q-td :props="props">
            <agro-badge
              :label="rotuloSituacaoCobertura(props.row.situacao)"
              :variant="varianteSituacaoCobertura(props.row.situacao)"
            />
          </q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioEstoqueCobertura } from 'composables/relatorios/useRelatorioEstoqueCobertura';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type {
  CoberturaEstoqueItemDto,
  SituacaoCoberturaEstoque,
} from 'types/dtos/relatorios/estoque.dto';
import { formatarDecimal } from 'utils/formatters';
import { rotuloSituacaoCobertura, varianteSituacaoCobertura } from 'utils/relatorios/estoque';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { computed, onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioEstoqueCobertura();

const periodo = ref<FiltroPeriodoRelatorio>({});

const colunas: QTableColumn<CoberturaEstoqueItemDto>[] = [
  { name: 'produtoCodigo', label: 'Código', field: 'produtoCodigo', align: 'left' },
  { name: 'produtoDescricao', label: 'Produto', field: 'produtoDescricao', align: 'left', sortable: true },
  { name: 'saidasPeriodo', label: 'Saídas no período', field: 'saidasPeriodo', align: 'right', sortable: true },
  { name: 'consumoMedioDiario', label: 'Consumo diário', field: 'consumoMedioDiario', align: 'right' },
  { name: 'saldo', label: 'Saldo atual', field: 'saldo', align: 'right', sortable: true },
  { name: 'coberturaDias', label: 'Cobertura (dias)', field: 'coberturaDias', align: 'right', sortable: true },
  { name: 'giro', label: 'Giro', field: 'giro', align: 'right', sortable: true },
  { name: 'situacao', label: 'Situação', field: 'situacao', align: 'left' },
];

const situacoes: { situacao: SituacaoCoberturaEstoque; icon: string }[] = [
  { situacao: 'Ruptura', icon: 'error_outline' },
  { situacao: 'Critica', icon: 'warning_amber' },
  { situacao: 'Adequada', icon: 'check_circle_outline' },
  { situacao: 'Excesso', icon: 'inventory' },
];

const resumos = computed(() =>
  situacoes.map((s) => ({
    ...s,
    quantidade: relatorio.value?.itens.filter((i) => i.situacao === s.situacao).length ?? 0,
  })),
);

async function atualizar(): Promise<void> {
  await carregar(filtroPeriodoParaParams(periodo.value));
}

async function exportarRelatorio(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, filtroPeriodoParaParams(periodo.value));
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
}
.metricas {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  margin-bottom: var(--spacing-5);
}
</style>
