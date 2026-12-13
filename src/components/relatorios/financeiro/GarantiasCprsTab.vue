<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <filtro-cliente-select v-model="clienteId" />
      <q-select
        v-model="tipo"
        outlined
        dense
        clearable
        emit-value
        map-options
        label="Tipo"
        class="filtro"
        :options="opcoesTipo"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar garantias e CPRs"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="(f) => exportar(f, params())" />
    </div>

    <agro-table-skeleton v-if="carregando && !dados" :colunas="8" />
    <empty-state
      v-else-if="!carregando && (!dados || dados.itens.length === 0)"
      titulo="Sem garantias ou CPRs"
      descricao="Nenhuma garantia ou CPR encontrada para os filtros informados."
      icon="verified_user"
    />
    <template v-else-if="dados">
      <div class="tiles">
        <metric-tile label="Valor total" icon="account_balance" accent :value="formatarMoeda(dados.totalValor)" />
        <metric-tile
          v-for="faixa in faixasComItens"
          :key="faixa.chave"
          :label="faixa.rotulo"
          icon="event"
          :value="`${faixa.quantidade} · ${formatarMoeda(faixa.valor)}`"
        />
      </div>
      <q-table
        flat
        bordered
        row-key="id"
        :rows="dados.itens"
        :columns="colunas"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell-origem="props">
          <q-td :props="props">
            <agro-badge :label="props.row.origem === 'Cpr' ? 'CPR' : 'Garantia'" variant="accent" />
          </q-td>
        </template>
        <template #body-cell-valor="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valor) }}</q-td>
        </template>
        <template #body-cell-saldo="props">
          <q-td :props="props" class="text-metric">
            {{ props.row.saldo === null ? '-' : formatarMoeda(props.row.saldo) }}
          </q-td>
        </template>
        <template #body-cell-vencimento="props">
          <q-td :props="props">{{ props.row.vencimento ? formatarData(props.row.vencimento) : '-' }}</q-td>
        </template>
        <template #body-cell-faixaRotulo="props">
          <q-td :props="props">
            <agro-badge :label="props.row.faixaRotulo" :variant="varianteFaixaVencimento(props.row.faixa)" />
          </q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import FiltroClienteSelect from 'components/relatorios/FiltroClienteSelect.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioFinanceiroGarantias } from 'composables/relatorios/useRelatorioFinanceiroGarantias';
import type { QTableColumn } from 'quasar';
import type { GarantiaCprItemDto } from 'types/dtos/relatorios/financeiro.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { varianteFaixaVencimento } from 'utils/relatorios/financeiroFormatos';
import { computed, onMounted, ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioFinanceiroGarantias();
const clienteId = ref<string | null>(null);
const tipo = ref<'garantia' | 'cpr' | null>(null);

const opcoesTipo = [
  { label: 'Garantias', value: 'garantia' },
  { label: 'CPRs', value: 'cpr' },
];

const colunas: QTableColumn<GarantiaCprItemDto>[] = [
  { name: 'origem', label: 'Origem', field: 'origem', align: 'left' },
  { name: 'tipo', label: 'Tipo', field: 'tipo', align: 'left' },
  { name: 'numero', label: 'Número', field: (r) => r.numero ?? '-', align: 'left' },
  { name: 'cliente', label: 'Cliente', field: 'cliente', align: 'left' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
  { name: 'saldo', label: 'Saldo', field: 'saldo', align: 'right' },
  { name: 'vencimento', label: 'Vencimento', field: 'vencimento', align: 'left' },
  { name: 'diasParaVencer', label: 'Dias', field: (r) => r.diasParaVencer ?? '-', align: 'right' },
  { name: 'faixaRotulo', label: 'Faixa', field: 'faixaRotulo', align: 'left' },
  { name: 'situacao', label: 'Situação', field: 'situacao', align: 'left' },
];

const faixasComItens = computed(() => (dados.value?.faixas ?? []).filter((f) => f.quantidade > 0));

function params() {
  return { clienteId: clienteId.value ?? undefined, tipo: tipo.value ?? undefined };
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
