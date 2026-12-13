<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-input v-model="dataBase" outlined dense type="date" label="Data-base" class="filtro" />
      <agro-select-cadastro
        v-model="fornecedorId"
        entidade="fornecedor"
        label="Fornecedor"
        class="filtro filtro--largo"
        dense
        clearable
        :options="opcoesFornecedor"
        @atualizar="carregarFornecedores()"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar aging de contas a pagar"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="(f) => exportar(f, params())" />
    </div>

    <agro-table-skeleton v-if="carregando && !dados" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!dados || dados.totalQuantidade === 0)"
      titulo="Sem contas a pagar em aberto"
      descricao="Não há saldo a pagar para os filtros informados."
      icon="event_busy"
    />
    <template v-else-if="dados">
      <div class="tiles">
        <metric-tile label="Total em aberto" icon="payments" :value="formatarMoeda(dados.totalValor)" accent />
        <metric-tile label="A vencer" icon="schedule" :value="formatarMoeda(dados.totalAVencer)" />
        <metric-tile label="Vencido" icon="warning" :value="formatarMoeda(dados.totalVencido)" />
        <metric-tile label="Títulos" icon="receipt_long" :value="dados.totalQuantidade" />
      </div>

      <q-table
        flat
        bordered
        row-key="chave"
        :rows="dados.faixas"
        :columns="colunasFaixas"
        hide-pagination
        :rows-per-page-options="[0]"
      >
        <template #body-cell-rotulo="props">
          <q-td :props="props">
            <agro-badge :label="props.row.rotulo" :variant="props.row.vencida ? 'error' : 'info'" />
          </q-td>
        </template>
        <template #body-cell-valor="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valor) }}</q-td>
        </template>
        <template #body-cell-percentual="props">
          <q-td :props="props" class="text-metric">{{ formatarPercentual(props.row.percentual) }}</q-td>
        </template>
      </q-table>

      <q-table
        flat
        bordered
        row-key="fornecedor"
        :rows="dados.fornecedores"
        :columns="colunasFornecedores"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell="props">
          <q-td :props="props" :class="{ 'text-metric': props.col.name !== 'fornecedor' }">
            {{ props.col.name === 'fornecedor' ? props.value : formatarMoeda(props.value) }}
          </q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioFinanceiroAgingPagar } from 'composables/relatorios/useRelatorioFinanceiroAgingPagar';
import { useFornecedores } from 'composables/useFornecedores';
import type { QTableColumn } from 'quasar';
import type {
  AgingPagarFaixaDto,
  AgingPagarFornecedorDto,
} from 'types/dtos/relatorios/financeiro.dto';
import { formatarMoeda } from 'utils/formatters';
import { formatarPercentual } from 'utils/relatorios/financeiroFormatos';
import { computed, onMounted, ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioFinanceiroAgingPagar();
const { fornecedores, carregar: carregarFornecedores } = useFornecedores();

const dataBase = ref('');
const fornecedorId = ref<string | null>(null);

const opcoesFornecedor = computed(() =>
  fornecedores.value.map((f) => ({ label: f.nomeFantasia || f.razaoSocial, value: f.id })),
);

const colunasFaixas: QTableColumn<AgingPagarFaixaDto>[] = [
  { name: 'rotulo', label: 'Faixa', field: 'rotulo', align: 'left' },
  { name: 'quantidade', label: 'Títulos', field: 'quantidade', align: 'right' },
  { name: 'valor', label: 'Saldo', field: 'valor', align: 'right' },
  { name: 'percentual', label: '% do total', field: 'percentual', align: 'right' },
];

const colunasFornecedores = computed<QTableColumn<AgingPagarFornecedorDto>[]>(() => [
  { name: 'fornecedor', label: 'Fornecedor', field: 'fornecedor', align: 'left' },
  ...(dados.value?.faixas ?? []).map((faixa, indice) => ({
    name: `faixa${indice}`,
    label: faixa.rotulo,
    field: (row: AgingPagarFornecedorDto) => row.valoresPorFaixa[indice] ?? 0,
    align: 'right' as const,
  })),
  { name: 'total', label: 'Total', field: 'total', align: 'right' },
]);

function params() {
  return {
    dataBase: dataBase.value || undefined,
    fornecedorId: fornecedorId.value ?? undefined,
  };
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

onMounted(() => {
  void carregarFornecedores();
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
.filtro--largo {
  min-width: 260px;
}
.tiles {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
</style>
