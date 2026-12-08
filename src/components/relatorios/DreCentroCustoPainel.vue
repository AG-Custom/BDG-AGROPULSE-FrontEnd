<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-input v-model.number="mes" outlined dense label="Mês" type="number" min="1" max="12" class="filtro" />
      <q-input v-model.number="ano" outlined dense label="Ano" type="number" class="filtro" />
      <q-select
        v-model="visao"
        outlined
        dense
        label="Visão"
        emit-value
        map-options
        :options="DreVisaoOpcoes"
        class="filtro-largo"
      />
      <q-select
        v-model="centroCustoId"
        outlined
        dense
        clearable
        emit-value
        map-options
        label="Centro de custo"
        :options="centroOpcoes"
        class="filtro-largo"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar DRE por centro de custo"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="(f) => exportar(f, params())" />
    </div>

    <agro-table-skeleton v-if="carregando && !dre" :colunas="4" />
    <empty-state
      v-else-if="!dre || dre.linhas.length === 0"
      titulo="Sem movimento no período"
      descricao="Não há baixas de contas a receber ou a pagar no mês selecionado."
      icon="account_tree"
    />
    <template v-else>
      <div class="row q-col-gutter-md q-mb-md">
        <div class="col-12 col-md-4">
          <metric-tile label="Receitas" :value="formatarMoeda(dre.totalReceitas)" icon="trending_up" />
        </div>
        <div class="col-12 col-md-4">
          <metric-tile label="Despesas" :value="formatarMoeda(dre.totalDespesas)" icon="trending_down" />
        </div>
        <div class="col-12 col-md-4">
          <metric-tile label="Resultado" :value="formatarMoeda(dre.resultado)" icon="balance" />
        </div>
      </div>
      <q-table
        flat
        bordered
        :row-key="(r: DreCentroCustoLinhaDto) => r.centroCustoId ?? 'sem-centro'"
        :rows="dre.linhas"
        :columns="colunas"
        hide-pagination
        :rows-per-page-options="[0]"
      >
        <template #body-cell-receitas="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.receitas) }}</q-td>
        </template>
        <template #body-cell-despesas="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.despesas) }}</q-td>
        </template>
        <template #body-cell-resultado="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.resultado) }}</q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useCentrosCusto } from 'composables/useCentrosCusto';
import { useDreCentroCusto } from 'composables/useDreCentroCusto';
import { DreVisao, DreVisaoOpcoes, type DreVisaoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { DreCentroCustoLinhaDto, DreCentroCustoParams } from 'types/dtos/relatorio.dto';
import { formatarMoeda } from 'utils/formatters';
import { onMounted, ref } from 'vue';

const { dre, carregando, exportando, carregar, exportar } = useDreCentroCusto();
const { centroOpcoes, carregar: carregarCentros } = useCentrosCusto();

const agora = new Date();
const mes = ref(agora.getMonth() + 1);
const ano = ref(agora.getFullYear());
const visao = ref<DreVisaoValor>(DreVisao.Unidade);
const centroCustoId = ref<string | null>(null);

const colunas: QTableColumn<DreCentroCustoLinhaDto>[] = [
  {
    name: 'nome',
    label: 'Centro de custo',
    field: (r) => (r.codigo ? `${r.codigo} — ${r.nome}` : r.nome),
    align: 'left',
  },
  { name: 'receitas', label: 'Receitas', field: 'receitas', align: 'right' },
  { name: 'despesas', label: 'Despesas', field: 'despesas', align: 'right' },
  { name: 'resultado', label: 'Resultado', field: 'resultado', align: 'right' },
];

function params(): DreCentroCustoParams {
  return {
    mes: mes.value,
    ano: ano.value,
    visao: visao.value,
    centroCustoId: centroCustoId.value ?? undefined,
  };
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

onMounted(() => {
  void carregarCentros();
  void atualizar();
});
</script>

<style scoped>
.painel {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}
.filtro {
  width: 110px;
}
.filtro-largo {
  min-width: 200px;
}
</style>
