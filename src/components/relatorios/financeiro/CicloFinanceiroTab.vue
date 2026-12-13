<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="filtro" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar ciclo financeiro"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="(f) => exportar(f, params())" />
    </div>

    <agro-table-skeleton v-if="carregando && !dados" :colunas="2" />
    <empty-state
      v-else-if="!carregando && !temDados"
      titulo="Sem títulos no período"
      descricao="Não há contas a receber ou a pagar emitidas no período informado."
      icon="sync_alt"
    />
    <template v-else-if="dados">
      <div class="tiles">
        <metric-tile label="PMR (recebimento)" icon="south_west" :value="formatarDias(dados.pmrPrevistoDias)" />
        <metric-tile label="PMP (pagamento)" icon="north_east" :value="formatarDias(dados.pmpPrevistoDias)" />
        <metric-tile label="PME (estoque)" icon="inventory_2" :value="formatarDias(dados.pmeDias)" />
        <metric-tile label="Ciclo financeiro" icon="autorenew" accent :value="formatarDias(dados.cicloFinanceiroDias)" />
      </div>
      <q-banner v-if="!dados.verCustos" rounded class="aviso">
        PME e ciclo dependem de custo e ficam ocultos sem a permissão de ver custos.
      </q-banner>
      <q-table
        flat
        bordered
        row-key="indicador"
        :rows="linhas"
        :columns="colunas"
        hide-pagination
        :rows-per-page-options="[0]"
      >
        <template #body-cell-valor="props">
          <q-td :props="props" class="text-metric">{{ props.row.valor }}</q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioFinanceiroCiclo } from 'composables/relatorios/useRelatorioFinanceiroCiclo';
import type { QTableColumn } from 'quasar';
import { formatarMoeda } from 'utils/formatters';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { formatarDias } from 'utils/relatorios/financeiroFormatos';
import { computed, onMounted, ref } from 'vue';

interface LinhaCiclo {
  indicador: string;
  valor: string;
}

const { dados, carregando, exportando, carregar, exportar } = useRelatorioFinanceiroCiclo();
const filtro = ref<FiltroPeriodoRelatorio>({});

const colunas: QTableColumn<LinhaCiclo>[] = [
  { name: 'indicador', label: 'Indicador', field: 'indicador', align: 'left' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
];

const temDados = computed(
  () => (dados.value?.quantidadeReceber ?? 0) + (dados.value?.quantidadePagar ?? 0) > 0,
);

const linhas = computed<LinhaCiclo[]>(() => {
  const d = dados.value;
  if (!d) {
    return [];
  }
  const moeda = (v: number | null) => (v === null ? '-' : formatarMoeda(v));
  return [
    { indicador: `PMR previsto (${d.quantidadeReceber} títulos a receber)`, valor: formatarDias(d.pmrPrevistoDias) },
    { indicador: 'PMR realizado (pagamento - emissão)', valor: formatarDias(d.pmrRealizadoDias) },
    { indicador: `PMP previsto (${d.quantidadePagar} títulos a pagar)`, valor: formatarDias(d.pmpPrevistoDias) },
    { indicador: 'PMP realizado (pagamento - emissão)', valor: formatarDias(d.pmpRealizadoDias) },
    { indicador: 'Estoque médio a custo médio', valor: moeda(d.estoqueMedioValor) },
    { indicador: 'CMV do período', valor: moeda(d.cmvPeriodo) },
    { indicador: 'Ciclo operacional (PME + PMR)', valor: formatarDias(d.cicloOperacionalDias) },
    { indicador: 'Descasamento (PMR - PMP)', valor: formatarDias(d.descasamentoDias) },
  ];
});

function params() {
  return filtroPeriodoParaParams(filtro.value);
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
.aviso {
  background: var(--color-warning-50);
  color: var(--color-warning-700);
}
</style>
