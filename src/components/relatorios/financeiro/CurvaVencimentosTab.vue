<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-select
        v-model="meses"
        outlined
        dense
        emit-value
        map-options
        label="Horizonte"
        class="filtro"
        :options="opcoesMeses"
      />
      <q-checkbox v-model="incluirPagar" label="Incluir contas a pagar" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar curva de vencimentos"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="(f) => exportar(f, params())" />
    </div>

    <agro-table-skeleton v-if="carregando && !dados" :colunas="5" />
    <empty-state
      v-else-if="!carregando && (!dados || dados.totalQuantidadeReceber === 0)"
      titulo="Sem contas a receber em aberto"
      descricao="Não há títulos a receber dentro do horizonte informado."
      icon="stacked_line_chart"
    />
    <template v-else-if="dados">
      <div class="tiles">
        <metric-tile label="A receber" icon="south_west" accent :value="formatarMoeda(dados.totalReceber)" />
        <metric-tile v-if="dados.incluiPagar" label="A pagar" icon="north_east" :value="formatarMoeda(dados.totalPagar)" />
        <metric-tile label="Títulos a receber" icon="receipt_long" :value="dados.totalQuantidadeReceber" />
        <metric-tile label="Além do horizonte" icon="update" :value="formatarMoeda(dados.aposHorizonteValor)" />
      </div>
      <q-table
        flat
        bordered
        row-key="mes"
        :rows="dados.itens"
        :columns="colunas"
        hide-pagination
        :rows-per-page-options="[0]"
      >
        <template #body-cell-mes="props">
          <q-td :props="props">
            {{ props.row.vencidos ? 'Vencidos' : formatarMesCompetencia(props.row.mes) }}
            <agro-badge v-if="props.row.pico" label="Pico" variant="warning" />
            <agro-badge v-if="props.row.vencidos" label="Em atraso" variant="error" />
          </q-td>
        </template>
        <template v-for="campo in camposMoeda" :key="campo" #[`body-cell-${campo}`]="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row[campo]) }}</q-td>
        </template>
        <template v-for="campo in camposPercentual" :key="campo" #[`body-cell-${campo}`]="props">
          <q-td :props="props" class="text-metric">{{ formatarPercentual(props.row[campo]) }}</q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioFinanceiroCurva } from 'composables/relatorios/useRelatorioFinanceiroCurva';
import type { QTableColumn } from 'quasar';
import type { CurvaVencimentoMesDto } from 'types/dtos/relatorios/financeiro.dto';
import { formatarMoeda } from 'utils/formatters';
import { formatarMesCompetencia, formatarPercentual } from 'utils/relatorios/financeiroFormatos';
import { computed, onMounted, ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioFinanceiroCurva();
const meses = ref(12);
const incluirPagar = ref(false);

const opcoesMeses = [6, 12, 18, 24, 36].map((valor) => ({ label: `${valor} meses`, value: valor }));
const camposMoeda = ['valorReceber', 'valorPagar', 'descasamento'] as const;
const camposPercentual = ['percentual', 'acumulado'] as const;

const colunas = computed<QTableColumn<CurvaVencimentoMesDto>[]>(() => {
  const base: QTableColumn<CurvaVencimentoMesDto>[] = [
    { name: 'mes', label: 'Vencimento', field: 'mes', align: 'left' },
    { name: 'quantidadeReceber', label: 'Títulos', field: 'quantidadeReceber', align: 'right' },
    { name: 'valorReceber', label: 'A receber', field: 'valorReceber', align: 'right' },
    { name: 'percentual', label: '% do total', field: 'percentual', align: 'right' },
    { name: 'acumulado', label: 'Acumulado', field: 'acumulado', align: 'right' },
  ];
  if (!dados.value?.incluiPagar) {
    return base;
  }
  return [
    ...base,
    { name: 'valorPagar', label: 'A pagar', field: 'valorPagar', align: 'right' },
    { name: 'descasamento', label: 'Descasamento', field: 'descasamento', align: 'right' },
  ];
});

function params() {
  return { meses: meses.value, incluirPagar: incluirPagar.value };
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
.filtro {
  min-width: 160px;
}
.tiles {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
</style>
