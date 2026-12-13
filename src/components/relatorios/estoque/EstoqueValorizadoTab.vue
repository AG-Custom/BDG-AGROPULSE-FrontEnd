<template>
  <div class="painel">
    <estoque-valorizado-filtros v-model="filtro" />
    <div class="agro-filter-bar">
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar estoque valorizado"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="8" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.itens.length === 0)"
      titulo="Sem estoque valorizado"
      descricao="Nenhum produto com saldo para os filtros informados."
      icon="inventory_2"
    />
    <template v-else-if="relatorio">
      <div class="metricas">
        <metric-tile
          v-if="relatorio.verCustos"
          label="Valor a CMP"
          icon="payments"
          :value="moedaOuTraco(relatorio.totalValorCmp)"
        />
        <metric-tile
          v-if="relatorio.verCustos"
          label="Valor a reposição"
          icon="autorenew"
          :value="moedaOuTraco(relatorio.totalValorReposicao)"
        />
        <metric-tile
          label="Valor a preço de venda"
          icon="sell"
          accent
          :value="formatarMoeda(relatorio.totalValorPrecoVenda)"
        />
      </div>
      <estoque-valorizado-tabela :relatorio="relatorio" />
    </template>
  </div>
</template>

<script setup lang="ts">
import EstoqueValorizadoFiltros from 'components/relatorios/estoque/EstoqueValorizadoFiltros.vue';
import EstoqueValorizadoTabela from 'components/relatorios/estoque/EstoqueValorizadoTabela.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioEstoqueValorizado } from 'composables/relatorios/useRelatorioEstoqueValorizado';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { EstoqueValorizadoParams } from 'types/dtos/relatorios/estoque.dto';
import { formatarMoeda } from 'utils/formatters';
import { moedaOuTraco } from 'utils/relatorios/estoque';
import { onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioEstoqueValorizado();

const filtro = ref<EstoqueValorizadoParams>({ porLote: false });

function params(): EstoqueValorizadoParams {
  return { ...filtro.value, porLote: filtro.value.porLote ?? false };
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
.metricas {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  margin-bottom: var(--spacing-5);
}
</style>
