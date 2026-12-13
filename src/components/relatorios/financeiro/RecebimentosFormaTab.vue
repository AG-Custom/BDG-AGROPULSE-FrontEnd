<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="filtro" />
      <q-checkbox v-model="agruparPorMes" label="Quebra mensal" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar recebimentos por forma"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="(f) => exportar(f, params())" />
    </div>

    <agro-table-skeleton v-if="carregando && !dados" :colunas="7" />
    <empty-state
      v-else-if="!carregando && (!dados || dados.formas.length === 0)"
      titulo="Sem recebimentos no período"
      descricao="Não há baixas de contas a receber no intervalo informado."
      icon="account_balance_wallet"
    />
    <template v-else-if="dados">
      <div class="tiles">
        <metric-tile label="Total recebido" icon="payments" accent :value="formatarMoeda(dados.totalValor)" />
        <metric-tile label="Juros e multa" icon="trending_up" :value="formatarMoeda(dados.totalJuros + dados.totalMulta)" />
        <metric-tile label="Descontos" icon="sell" :value="formatarMoeda(dados.totalDesconto)" />
        <metric-tile label="Baixas" icon="receipt_long" :value="dados.totalQuantidade" />
      </div>
      <recebimentos-forma-tabela :linhas="dados.formas" />
      <div v-for="mes in dados.meses" :key="mes.mes" class="mes">
        <div class="text-subtitle2">{{ formatarMesCompetencia(mes.mes) }} · {{ formatarMoeda(mes.total) }}</div>
        <recebimentos-forma-tabela :linhas="mes.formas" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import RecebimentosFormaTabela from 'components/relatorios/financeiro/RecebimentosFormaTabela.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioFinanceiroRecebimentos } from 'composables/relatorios/useRelatorioFinanceiroRecebimentos';
import { formatarMoeda } from 'utils/formatters';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { formatarMesCompetencia } from 'utils/relatorios/financeiroFormatos';
import { onMounted, ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioFinanceiroRecebimentos();
const filtro = ref<FiltroPeriodoRelatorio>({});
const agruparPorMes = ref(false);

function params() {
  return { ...filtroPeriodoParaParams(filtro.value), agruparPorMes: agruparPorMes.value };
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.painel {
  display: grid;
  gap: var(--spacing-4);
  padding-top: var(--spacing-4);
}
.tiles {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
.mes {
  display: grid;
  gap: var(--spacing-2);
}
</style>
