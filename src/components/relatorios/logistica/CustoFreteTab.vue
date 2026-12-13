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
        class="filtro"
        :options="DIMENSOES_FRETE"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar custo de frete"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="8" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.itens.length === 0)"
      titulo="Sem custos de frete"
      descricao="Nenhuma carga com saída no período informado."
      icon="local_shipping"
    />
    <template v-else-if="relatorio">
      <div class="metricas">
        <metric-tile label="Frete total" icon="payments" accent :value="moedaOuTraco(relatorio.valorFreteTotal)" />
        <metric-tile label="Entregas" icon="local_shipping" :value="relatorio.entregas" />
        <metric-tile label="Frete médio por entrega" icon="calculate" :value="moedaOuTraco(relatorio.freteMedioPorEntrega)" />
        <metric-tile label="% sobre o vendido" icon="percent" :value="percentualOuTraco(relatorio.percentualSobreVendido)" />
      </div>
      <p v-if="relatorio.custoNaoAlocado > 0" class="text-caption text-secondary">
        {{ moedaOuTraco(relatorio.custoNaoAlocado) }} de cargas sem entregas não entram na visão por cliente.
      </p>
      <custo-frete-tabela :relatorio="relatorio" />
    </template>
  </div>
</template>

<script setup lang="ts">
import CustoFreteTabela from 'components/relatorios/logistica/CustoFreteTabela.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioLogisticaCustoFrete } from 'composables/relatorios/useRelatorioLogisticaCustoFrete';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { DimensaoFreteLogistica } from 'types/dtos/relatorios/logistica.dto';
import { DIMENSOES_FRETE, moedaOuTraco, percentualOuTraco } from 'utils/relatorios/logistica';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioLogisticaCustoFrete();

const periodo = ref<FiltroPeriodoRelatorio>({});
const dimensao = ref<DimensaoFreteLogistica>('Rota');

function params() {
  return { ...filtroPeriodoParaParams(periodo.value), dimensao: dimensao.value };
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

async function exportarRelatorio(formato: ExportacaoFormatoValor): Promise<void> {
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
.filtro {
  min-width: 180px;
}
.metricas {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  margin-bottom: var(--spacing-5);
}
</style>
