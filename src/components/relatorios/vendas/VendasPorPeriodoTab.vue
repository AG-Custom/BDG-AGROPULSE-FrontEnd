<template>
  <div class="painel">
    <vendas-periodo-filtros
      v-model:periodo="periodo"
      v-model:agrupamento="agrupamento"
      v-model:cliente-id="clienteId"
      v-model:vendedor-usuario-id="vendedorUsuarioId"
      v-model:produto-id="produtoId"
      v-model:categoria-produto-id="categoriaProdutoId"
    />
    <div class="agro-filter-bar acoes">
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar vendas por período"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.linhas.length === 0)"
      titulo="Sem vendas no período"
      descricao="Nenhuma venda faturada ou concluída no PDV com os filtros informados."
      icon="point_of_sale"
    />
    <template v-else-if="relatorio">
      <vendas-totais-tiles :tiles="tiles" />
      <q-table
        flat
        bordered
        row-key="periodo"
        :rows="relatorio.linhas"
        :columns="colunas"
        :loading="carregando"
        :rows-per-page-options="[10, 25, 50, 0]"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import VendasPeriodoFiltros from 'components/relatorios/vendas/VendasPeriodoFiltros.vue';
import VendasTotaisTiles, { type VendasTile } from 'components/relatorios/vendas/VendasTotaisTiles.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioVendasPeriodo } from 'composables/relatorios/useRelatorioVendasPeriodo';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type {
  AgrupamentoVendasPeriodo,
  VendaPeriodoLinhaDto,
  VendasPorPeriodoParams,
} from 'types/dtos/relatorios/vendas.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { computed, onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioVendasPeriodo();

const periodo = ref<FiltroPeriodoRelatorio>({});
const agrupamento = ref<AgrupamentoVendasPeriodo>('Mes');
const clienteId = ref<string | null>(null);
const vendedorUsuarioId = ref<string | null>(null);
const produtoId = ref<string | null>(null);
const categoriaProdutoId = ref<string | null>(null);

const colunas: QTableColumn<VendaPeriodoLinhaDto>[] = [
  { name: 'periodo', label: 'Período', field: 'periodo', align: 'left' },
  { name: 'vendas', label: 'Vendas', field: 'quantidadeVendas', align: 'right' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right', format: (v: number) => formatarMoeda(v) },
  { name: 'ticket', label: 'Ticket médio', field: 'ticketMedio', align: 'right', format: (v: number) => formatarMoeda(v) },
  { name: 'itens', label: 'Itens', field: 'quantidadeItens', align: 'right' },
  { name: 'pedidos', label: 'Pedidos', field: 'quantidadePedidos', align: 'right' },
  { name: 'pdv', label: 'PDV', field: 'quantidadePdv', align: 'right' },
];

const tiles = computed<VendasTile[]>(() => {
  const totais = relatorio.value?.totais;
  return [
    { label: 'Vendas', value: formatarDecimal(totais?.quantidadeVendas ?? 0, 0), icon: 'receipt_long' },
    { label: 'Valor total', value: formatarMoeda(totais?.valor ?? 0), icon: 'payments' },
    { label: 'Ticket médio', value: formatarMoeda(totais?.ticketMedio ?? 0), icon: 'sell' },
    { label: 'Itens', value: formatarDecimal(totais?.quantidadeItens ?? 0, 0), icon: 'inventory_2' },
  ];
});

function params(): VendasPorPeriodoParams {
  return {
    ...filtroPeriodoParaParams(periodo.value),
    agrupamento: agrupamento.value,
    clienteId: clienteId.value ?? undefined,
    vendedorUsuarioId: vendedorUsuarioId.value ?? undefined,
    produtoId: produtoId.value ?? undefined,
    categoriaProdutoId: categoriaProdutoId.value ?? undefined,
  };
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

async function exportarArquivo(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, params());
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
}
.acoes {
  margin: var(--spacing-3) 0 var(--spacing-4);
}
</style>
