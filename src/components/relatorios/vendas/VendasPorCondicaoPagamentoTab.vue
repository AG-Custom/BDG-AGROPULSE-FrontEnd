<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar vendas por condição de pagamento"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.linhas.length === 0)"
      titulo="Sem vendas no período"
      descricao="Nenhuma venda faturada ou concluída no PDV no intervalo informado."
      icon="credit_card"
    />
    <template v-else-if="relatorio">
      <vendas-totais-tiles :tiles="tiles" />
      <q-table
        flat
        bordered
        row-key="chave"
        :rows="linhas"
        :columns="colunas"
        :loading="carregando"
        :rows-per-page-options="[10, 25, 50, 0]"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import VendasTotaisTiles, { type VendasTile } from 'components/relatorios/vendas/VendasTotaisTiles.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioVendasCondicaoPagamento } from 'composables/relatorios/useRelatorioVendasCondicaoPagamento';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { VendaCondicaoPagamentoLinhaDto } from 'types/dtos/relatorios/vendas.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { computed, onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioVendasCondicaoPagamento();

const periodo = ref<FiltroPeriodoRelatorio>({});

const colunas: QTableColumn<VendaCondicaoPagamentoLinhaDto>[] = [
  { name: 'condicao', label: 'Condição', field: 'condicao', align: 'left' },
  { name: 'forma', label: 'Forma', field: 'formaPagamento', align: 'left' },
  { name: 'quantidade', label: 'Vendas', field: 'quantidade', align: 'right' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right', format: (v: number) => formatarMoeda(v) },
  { name: 'percentual', label: '% do total', field: 'percentualTotal', align: 'right', format: (v: number) => `${formatarDecimal(v)}%` },
  { name: 'prazo', label: 'Prazo médio (dias)', field: 'prazoMedioDias', align: 'right', format: (v: number | null) => (v === null ? '—' : formatarDecimal(v, 1)) },
];

const linhas = computed(() =>
  (relatorio.value?.linhas ?? []).map((l) => ({ ...l, chave: `${l.condicao}|${l.formaPagamento}` })),
);

const tiles = computed<VendasTile[]>(() => [
  { label: 'Vendas', value: formatarDecimal(relatorio.value?.quantidadeTotal ?? 0, 0), icon: 'receipt_long' },
  { label: 'Valor total', value: formatarMoeda(relatorio.value?.valorTotal ?? 0), icon: 'payments' },
  {
    label: 'Prazo médio (dias)',
    value: relatorio.value?.prazoMedioDias == null ? '—' : formatarDecimal(relatorio.value.prazoMedioDias, 1),
    icon: 'event',
  },
]);

async function atualizar(): Promise<void> {
  await carregar(filtroPeriodoParaParams(periodo.value));
}

async function exportarArquivo(formato: ExportacaoFormatoValor): Promise<void> {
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
</style>
