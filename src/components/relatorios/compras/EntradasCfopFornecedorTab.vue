<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <q-select
        v-model="dimensao"
        outlined
        dense
        emit-value
        map-options
        label="Agrupar por"
        class="filtro-dimensao"
        :options="opcoesDimensao"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar entradas por CFOP e fornecedor"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !dados" :colunas="5" />
    <empty-state
      v-else-if="!carregando && (!dados || dados.itens.length === 0)"
      titulo="Sem notas de entrada"
      descricao="Não há notas de entrada escrituradas no intervalo informado."
      icon="receipt_long"
    />
    <template v-else-if="dados">
      <div class="row q-col-gutter-md">
        <div class="col-6 col-md-3">
          <metric-tile label="Notas" icon="receipt_long" :value="dados.totalNotas" />
        </div>
        <div class="col-6 col-md-3">
          <metric-tile label="Valor total" icon="payments" :value="formatarMoeda(dados.totalValor)" />
        </div>
        <div class="col-6 col-md-3">
          <metric-tile label="ICMS" icon="percent" :value="formatarValorOpcional(dados.totalIcms, 2, 'R$ ')" />
        </div>
        <div class="col-6 col-md-3">
          <metric-tile label="IPI" icon="percent" :value="formatarValorOpcional(dados.totalIpi, 2, 'R$ ')" />
        </div>
      </div>
      <q-table
        flat
        bordered
        row-key="chave"
        :rows="linhas"
        :columns="colunas"
        :loading="carregando"
        :rows-per-page-options="[10, 25, 50]"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioComprasEntradas } from 'composables/relatorios/useRelatorioComprasEntradas';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import {
  DimensaoEntradaCompras,
  type DimensaoEntradaComprasValor,
  type EntradaAgrupadaDto,
  type EntradasParams,
} from 'types/dtos/relatorios/compras.dto';
import { formatarMoeda } from 'utils/formatters';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { formatarValorOpcional } from 'utils/relatorios/compras';
import { computed, onMounted, ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioComprasEntradas();

const periodo = ref<FiltroPeriodoRelatorio>({});
const dimensao = ref<DimensaoEntradaComprasValor>(DimensaoEntradaCompras.Cfop);

const opcoesDimensao = [
  { label: 'CFOP', value: DimensaoEntradaCompras.Cfop },
  { label: 'Fornecedor', value: DimensaoEntradaCompras.Fornecedor },
  { label: 'CFOP e fornecedor', value: DimensaoEntradaCompras.CfopFornecedor },
];

const linhas = computed(() =>
  (dados.value?.itens ?? []).map((i) => ({
    ...i,
    chave: `${i.cfop ?? ''}|${i.fornecedorDocumento ?? i.fornecedorNome ?? ''}`,
  })),
);

const colunas = computed<QTableColumn<EntradaAgrupadaDto>[]>(() => {
  const cols: QTableColumn<EntradaAgrupadaDto>[] = [];
  if (dados.value?.dimensao !== DimensaoEntradaCompras.Fornecedor) {
    cols.push({ name: 'cfop', label: 'CFOP', field: 'cfop', align: 'left' });
  }
  if (dados.value?.dimensao !== DimensaoEntradaCompras.Cfop) {
    cols.push({
      name: 'fornecedorNome',
      label: 'Fornecedor',
      field: (i) => i.fornecedorNome ?? '—',
      align: 'left',
    });
  }
  cols.push(
    { name: 'notas', label: 'Notas', field: 'notas', align: 'right' },
    { name: 'valorTotal', label: 'Valor total', field: (i) => formatarMoeda(i.valorTotal), align: 'right' },
    { name: 'valorIcms', label: 'ICMS', field: (i) => formatarValorOpcional(i.valorIcms), align: 'right' },
    { name: 'valorIpi', label: 'IPI', field: (i) => formatarValorOpcional(i.valorIpi), align: 'right' },
  );
  return cols;
});

function params(): EntradasParams {
  return { ...filtroPeriodoParaParams(periodo.value), dimensao: dimensao.value };
}

function atualizar(): Promise<void> {
  return carregar(params());
}

function exportarRelatorio(formato: ExportacaoFormatoValor): Promise<void> {
  return exportar(formato, params());
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
  display: grid;
  gap: var(--spacing-4);
}
.filtro-dimensao {
  min-width: 180px;
}
</style>
