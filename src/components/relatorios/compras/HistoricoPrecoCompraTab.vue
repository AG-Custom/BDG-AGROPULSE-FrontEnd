<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <compras-filtro-produto v-model="produtoId" />
      <compras-filtro-fornecedor v-model="fornecedorId" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar histórico de preço de compra"
        :loading="carregando"
        :disable="!produtoId"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <empty-state
      v-if="!produtoId"
      titulo="Selecione um produto"
      descricao="Escolha o produto para ver o histórico de preço de compra em reais e dólar."
      icon="price_change"
    />
    <agro-table-skeleton v-else-if="carregando && !dados" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!dados || dados.itens.length === 0)"
      titulo="Sem compras no período"
      descricao="Não há recebimentos confirmados deste produto no intervalo informado."
      icon="price_change"
    />
    <template v-else-if="dados">
      <historico-preco-resumo :resumo="dados.resumo" :ver-custos="dados.verCustos" />
      <q-table
        flat
        bordered
        row-key="recebimentoId"
        :rows="dados.itens"
        :columns="colunas"
        :loading="carregando"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell-precoUnitarioUsd="props">
          <q-td :props="props" class="text-metric">
            <agro-badge v-if="props.row.semPtax" label="Sem PTAX" variant="warning" />
            <span v-else>{{ formatarValorOpcional(props.row.precoUnitarioUsd, 4, 'US$ ') }}</span>
          </q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import ComprasFiltroFornecedor from 'components/relatorios/compras/ComprasFiltroFornecedor.vue';
import ComprasFiltroProduto from 'components/relatorios/compras/ComprasFiltroProduto.vue';
import HistoricoPrecoResumo from 'components/relatorios/compras/HistoricoPrecoResumo.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioComprasHistoricoPreco } from 'composables/relatorios/useRelatorioComprasHistoricoPreco';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { CompraPrecoDto, HistoricoPrecoParams } from 'types/dtos/relatorios/compras.dto';
import { formatarData, formatarDecimal } from 'utils/formatters';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { formatarValorOpcional } from 'utils/relatorios/compras';
import { ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioComprasHistoricoPreco();

const periodo = ref<FiltroPeriodoRelatorio>({});
const produtoId = ref<string | null>(null);
const fornecedorId = ref<string | null>(null);

const colunas: QTableColumn<CompraPrecoDto>[] = [
  { name: 'data', label: 'Data', field: (c) => formatarData(c.data), align: 'left' },
  { name: 'fornecedorNome', label: 'Fornecedor', field: 'fornecedorNome', align: 'left' },
  { name: 'quantidade', label: 'Quantidade', field: (c) => formatarDecimal(c.quantidade, 4), align: 'right' },
  { name: 'precoUnitarioBrl', label: 'Preço (R$)', field: (c) => formatarValorOpcional(c.precoUnitarioBrl, 4, 'R$ '), align: 'right' },
  { name: 'ptax', label: 'PTAX', field: (c) => formatarValorOpcional(c.ptax, 4), align: 'right' },
  { name: 'precoUnitarioUsd', label: 'Preço (US$)', field: 'precoUnitarioUsd', align: 'right' },
];

function params(): HistoricoPrecoParams {
  return {
    ...filtroPeriodoParaParams(periodo.value),
    produtoId: produtoId.value ?? undefined,
    fornecedorId: fornecedorId.value ?? undefined,
  };
}

function atualizar(): Promise<void> {
  return carregar(params());
}

function exportarRelatorio(formato: ExportacaoFormatoValor): Promise<void> {
  return exportar(formato, params());
}
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
  display: grid;
  gap: var(--spacing-4);
}
</style>
