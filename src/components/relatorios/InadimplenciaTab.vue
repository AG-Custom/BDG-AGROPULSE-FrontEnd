<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-input v-model="de" outlined dense label="Vencimento de" type="date" class="filtro-data" />
      <q-input v-model="ate" outlined dense label="Vencimento até" type="date" class="filtro-data" />
      <filtro-cliente-select v-model="clienteId" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar inadimplência"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportar" />
    </div>

    <agro-form-skeleton v-if="carregando && !inadimplencia" :campos="3" />
    <empty-state
      v-else-if="!carregando && !inadimplencia"
      titulo="Sem inadimplência"
      descricao="Não foi possível carregar o relatório de inadimplência."
      icon="money_off"
    />
    <template v-else-if="inadimplencia">
      <div class="row q-col-gutter-md q-mb-md">
        <div class="col-6 col-md-6">
          <metric-tile
            label="Total inadimplente"
            :value="formatarMoeda(inadimplencia.totalInadimplente)"
            icon="warning"
            accent
          />
        </div>
        <div class="col-6 col-md-6">
          <metric-tile
            label="Inadimplência"
            :value="`${formatarDecimal(inadimplencia.percentualInadimplencia)}%`"
            icon="percent"
          />
        </div>
      </div>

      <h3 class="secao-titulo">Aging</h3>
      <q-table
        flat
        bordered
        row-key="faixa"
        class="q-mb-md"
        :rows="aging"
        :columns="colunasAging"
        :loading="carregando"
        hide-pagination
        :rows-per-page-options="[0]"
      >
        <template #body-cell-total="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.total) }}</q-td>
        </template>
        <template #body-cell-quantidade="props">
          <q-td :props="props" class="text-metric">{{ props.row.quantidade }}</q-td>
        </template>
      </q-table>

      <h3 class="secao-titulo">Por cliente (risco de crédito)</h3>
      <agro-table-skeleton v-if="carregando && porCliente.length === 0" :colunas="6" />
      <empty-state
        v-else-if="porCliente.length === 0"
        titulo="Sem clientes inadimplentes"
        descricao="Não há clientes com atraso no período."
        icon="person_off"
      />
      <q-table
        v-else
        flat
        bordered
        row-key="clienteId"
        class="q-mb-md"
        :rows="porCliente"
        :columns="colunasCliente"
        :loading="carregando"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell-saldoInadimplente="props">
          <q-td :props="props" class="text-metric">
            {{ formatarMoeda(props.row.saldoInadimplente) }}
          </q-td>
        </template>
        <template #body-cell-limiteCredito="props">
          <q-td :props="props" class="text-metric">
            {{ formatarMoeda(props.row.limiteCredito) }}
          </q-td>
        </template>
        <template #body-cell-utilizado="props">
          <q-td :props="props" class="text-metric">
            {{ formatarMoeda(props.row.utilizado) }}
          </q-td>
        </template>
        <template #body-cell-disponivel="props">
          <q-td :props="props" class="text-metric">
            {{ formatarMoeda(props.row.disponivel) }}
          </q-td>
        </template>
        <template #body-cell-comprometimentoPct="props">
          <q-td :props="props" class="text-metric">
            {{ formatarDecimal(props.row.comprometimentoPct) }}%
          </q-td>
        </template>
      </q-table>

      <h3 class="secao-titulo">Por vendedor</h3>
      <agro-table-skeleton v-if="carregando && porVendedor.length === 0" :colunas="3" />
      <empty-state
        v-else-if="porVendedor.length === 0"
        titulo="Sem vendedores"
        descricao="Não há inadimplência agrupada por vendedor."
        icon="people"
      />
      <q-table
        v-else
        flat
        bordered
        row-key="vendedorUsuarioId"
        :rows="porVendedor"
        :columns="colunasVendedor"
        :loading="carregando"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell-total="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.total) }}</q-td>
        </template>
        <template #body-cell-quantidade="props">
          <q-td :props="props" class="text-metric">{{ props.row.quantidade }}</q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import FiltroClienteSelect from 'components/relatorios/FiltroClienteSelect.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorios } from 'composables/useRelatorios';
import type { QTableColumn } from 'quasar';
import type {
  InadimplenciaClienteRiscoDto,
  InadimplenciaPorVendedorDto,
} from 'types/dtos/relatorio.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { computed, onMounted, ref } from 'vue';

const { inadimplencia, carregando, exportando, carregarInadimplencia, exportarInadimplencia } = useRelatorios();

const de = ref('');
const ate = ref('');
const clienteId = ref<string | null>(null);

function filtros(): { de?: string; ate?: string; clienteId?: string } {
  return {
    de: de.value || undefined,
    ate: ate.value || undefined,
    clienteId: clienteId.value || undefined,
  };
}

const aging = computed(() => {
  const d = inadimplencia.value;
  if (!d) return [];
  return [
    { faixa: '1 a 15 dias', quantidade: d.de1a15.quantidade, total: d.de1a15.total },
    { faixa: '16 a 30 dias', quantidade: d.de16a30.quantidade, total: d.de16a30.total },
    { faixa: '31 a 60 dias', quantidade: d.de31a60.quantidade, total: d.de31a60.total },
    { faixa: '61 a 90 dias', quantidade: d.de61a90.quantidade, total: d.de61a90.total },
    { faixa: 'Acima de 90 dias', quantidade: d.acima90.quantidade, total: d.acima90.total },
  ];
});

const porVendedor = computed(() => inadimplencia.value?.porVendedor ?? []);
const porCliente = computed(() => inadimplencia.value?.porCliente ?? []);

const colunasAging: QTableColumn[] = [
  { name: 'faixa', label: 'Faixa', field: 'faixa', align: 'left' },
  { name: 'quantidade', label: 'Qtd.', field: 'quantidade', align: 'right' },
  { name: 'total', label: 'Valor', field: 'total', align: 'right' },
];

const colunasVendedor: QTableColumn<InadimplenciaPorVendedorDto>[] = [
  { name: 'vendedorUsuarioId', label: 'Vendedor', field: (row) => row.vendedorNome ?? '—', align: 'left' },
  { name: 'quantidade', label: 'Qtd.', field: 'quantidade', align: 'right' },
  { name: 'total', label: 'Total', field: 'total', align: 'right' },
];

const colunasCliente: QTableColumn<InadimplenciaClienteRiscoDto>[] = [
  { name: 'clienteNome', label: 'Cliente', field: 'clienteNome', align: 'left' },
  { name: 'maiorAtrasoDias', label: 'Maior atraso', field: 'maiorAtrasoDias', align: 'right' },
  { name: 'saldoInadimplente', label: 'Saldo atrasado', field: 'saldoInadimplente', align: 'right' },
  { name: 'limiteCredito', label: 'Limite', field: 'limiteCredito', align: 'right' },
  { name: 'utilizado', label: 'Utilizado', field: 'utilizado', align: 'right' },
  { name: 'disponivel', label: 'Disponível', field: 'disponivel', align: 'right' },
  {
    name: 'comprometimentoPct',
    label: 'Comprometido %',
    field: 'comprometimentoPct',
    align: 'right',
  },
];

async function atualizar(): Promise<void> {
  await carregarInadimplencia(filtros());
}

async function exportar(formato: ExportacaoFormatoValor): Promise<void> {
  await exportarInadimplencia(formato, filtros());
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.filtro-data {
  min-width: 160px;
}
.painel {
  padding-top: var(--spacing-4);
}
.secao-titulo {
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  margin: var(--spacing-4) 0 var(--spacing-3);
  color: var(--color-text-primary);
}
</style>
