<template>
  <div class="painel">
    <div class="agro-filter-bar margem-barra">
      <q-select
        v-model="dimensao"
        outlined
        dense
        emit-value
        map-options
        label="Dimensão"
        class="filtro"
        :options="MargemDimensaoOpcoes"
      />
      <q-select
        v-model="visao"
        outlined
        dense
        emit-value
        map-options
        label="Unidades"
        class="filtro"
        :options="MargemVisaoOpcoes"
      />
      <margem-filtros v-model="filtros" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar rentabilidade"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.itens.length === 0)"
      titulo="Sem rentabilidade"
      descricao="Não há vendas faturadas para os filtros selecionados."
      icon="insights"
    />
    <template v-else-if="relatorio">
      <div class="metricas">
        <metric-tile label="Receita" :value="formatarMoeda(relatorio.receitaTotal)" icon="payments" />
        <template v-if="relatorio.verCustos">
          <metric-tile label="CMV" :value="moeda(relatorio.custoTotal)" icon="inventory_2" />
          <metric-tile label="Lucro bruto" :value="moeda(relatorio.lucroTotal)" icon="trending_up" accent />
          <metric-tile label="Margem" :value="textoMargem(relatorio.margemPercentual)" icon="percent" />
        </template>
      </div>
      <rentabilidade-margem-tabela :relatorio="relatorio" />
    </template>
  </div>
</template>

<script setup lang="ts">
import MargemFiltros from 'components/relatorios/margem/MargemFiltros.vue';
import RentabilidadeMargemTabela from 'components/relatorios/margem/RentabilidadeMargemTabela.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioMargemRentabilidade } from 'composables/relatorios/useRelatorioMargemRentabilidade';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type {
  MargemDimensaoValor,
  MargemVisaoValor,
  RentabilidadeMargemParams,
} from 'types/dtos/relatorios/margem.dto';
import { formatarMoeda } from 'utils/formatters';
import { MargemDimensaoOpcoes, MargemVisaoOpcoes } from 'utils/relatorios/margemOpcoes';
import { filtrosMargemParaParams, textoMargem, type FiltrosMargem } from 'utils/relatorios/margemParams';
import { onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioMargemRentabilidade();

const dimensao = ref<MargemDimensaoValor>('Produto');
const visao = ref<MargemVisaoValor>('Unidade');
const filtros = ref<FiltrosMargem>({
  periodo: {},
  vendedorUsuarioId: null,
  clienteId: null,
  produtoId: null,
});

function moeda(valor: number | null): string {
  return valor == null ? '—' : formatarMoeda(valor);
}

function params(): RentabilidadeMargemParams {
  return { ...filtrosMargemParaParams(filtros.value), dimensao: dimensao.value, visao: visao.value };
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
.margem-barra {
  align-items: flex-start;
}
.filtro {
  min-width: 170px;
}
.metricas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-4);
}
</style>
