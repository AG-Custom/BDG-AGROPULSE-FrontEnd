<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <compras-filtro-fornecedor v-model="fornecedorId" />
      <q-input v-model="tipo" outlined dense clearable label="Tipo" class="filtro-tipo" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar divergências de recebimento"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !dados" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!dados || dados.totalOcorrencias === 0)"
      titulo="Sem divergências no período"
      descricao="Nenhuma divergência foi registrada nos recebimentos do intervalo informado."
      icon="rule"
    />
    <template v-else-if="dados">
      <div class="row q-col-gutter-md">
        <div class="col-6 col-md-3">
          <metric-tile label="Ocorrências" icon="rule" :value="dados.totalOcorrencias" />
        </div>
        <div v-if="dados.verCustos" class="col-6 col-md-3">
          <metric-tile
            label="Valor envolvido"
            icon="payments"
            :value="formatarValorOpcional(dados.totalValorEnvolvido, 2, 'R$ ')"
          />
        </div>
      </div>
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-6">
          <divergencias-agrupada-tabela
            titulo="Por fornecedor"
            rotulo-primeira-coluna="Fornecedor"
            :itens="dados.porFornecedor"
            :ver-custos="dados.verCustos"
          />
        </div>
        <div class="col-12 col-md-6">
          <divergencias-agrupada-tabela
            titulo="Por tipo"
            rotulo-primeira-coluna="Tipo"
            :itens="dados.porTipo"
            :ver-custos="dados.verCustos"
          />
        </div>
      </div>
      <divergencias-detalhe-tabela :itens="dados.detalhe" :ver-custos="dados.verCustos" />
    </template>
  </div>
</template>

<script setup lang="ts">
import ComprasFiltroFornecedor from 'components/relatorios/compras/ComprasFiltroFornecedor.vue';
import DivergenciasAgrupadaTabela from 'components/relatorios/compras/DivergenciasAgrupadaTabela.vue';
import DivergenciasDetalheTabela from 'components/relatorios/compras/DivergenciasDetalheTabela.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioComprasDivergencias } from 'composables/relatorios/useRelatorioComprasDivergencias';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { DivergenciasParams } from 'types/dtos/relatorios/compras.dto';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { formatarValorOpcional } from 'utils/relatorios/compras';
import { onMounted, ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioComprasDivergencias();

const periodo = ref<FiltroPeriodoRelatorio>({});
const fornecedorId = ref<string | null>(null);
const tipo = ref<string | null>(null);

function params(): DivergenciasParams {
  return {
    ...filtroPeriodoParaParams(periodo.value),
    fornecedorId: fornecedorId.value ?? undefined,
    tipo: tipo.value?.trim() || undefined,
  };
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
.filtro-tipo {
  min-width: 160px;
}
</style>
