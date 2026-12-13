<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <compras-filtro-fornecedor v-model="fornecedorId" />
      <compras-filtro-produto v-model="produtoId" />
      <q-toggle v-model="detalhe" label="Detalhar pedidos" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar lead time de fornecedores"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && itens.length === 0" :colunas="7" />
    <empty-state
      v-else-if="!carregando && itens.length === 0"
      titulo="Sem recebimentos no período"
      descricao="Nenhum pedido de compra teve recebimento confirmado no intervalo informado."
      icon="local_shipping"
    />
    <q-table
      v-else
      flat
      bordered
      row-key="fornecedorId"
      :rows="itens"
      :columns="colunas"
      :loading="carregando"
      :rows-per-page-options="[10, 25, 50]"
    >
      <template #body="props">
        <q-tr :props="props" :class="{ 'cursor-pointer': props.row.pedidos }" @click="props.expand = !props.expand">
          <q-td v-for="col in props.cols" :key="col.name" :props="props" :class="col.classes">
            {{ col.value }}
          </q-td>
        </q-tr>
        <q-tr v-if="props.expand && props.row.pedidos" :props="props">
          <q-td colspan="100%">
            <lead-time-pedidos-tabela :pedidos="props.row.pedidos" />
          </q-td>
        </q-tr>
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import ComprasFiltroFornecedor from 'components/relatorios/compras/ComprasFiltroFornecedor.vue';
import ComprasFiltroProduto from 'components/relatorios/compras/ComprasFiltroProduto.vue';
import LeadTimePedidosTabela from 'components/relatorios/compras/LeadTimePedidosTabela.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioComprasLeadTime } from 'composables/relatorios/useRelatorioComprasLeadTime';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { LeadTimeFornecedorDto, LeadTimeParams } from 'types/dtos/relatorios/compras.dto';
import { formatarDias, formatarPercentual } from 'utils/relatorios/compras';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { onMounted, ref } from 'vue';

const { itens, carregando, exportando, carregar, exportar } = useRelatorioComprasLeadTime();

const periodo = ref<FiltroPeriodoRelatorio>({});
const fornecedorId = ref<string | null>(null);
const produtoId = ref<string | null>(null);
const detalhe = ref(false);

const colunas: QTableColumn<LeadTimeFornecedorDto>[] = [
  { name: 'fornecedorNome', label: 'Fornecedor', field: 'fornecedorNome', align: 'left' },
  { name: 'pedidosRecebidos', label: 'Pedidos', field: 'pedidosRecebidos', align: 'right' },
  { name: 'leadTimeMedioDias', label: 'Lead time médio', field: (l) => formatarDias(l.leadTimeMedioDias), align: 'right' },
  { name: 'leadTimeMinimoDias', label: 'Mínimo', field: (l) => formatarDias(l.leadTimeMinimoDias), align: 'right' },
  { name: 'leadTimeMaximoDias', label: 'Máximo', field: (l) => formatarDias(l.leadTimeMaximoDias), align: 'right' },
  { name: 'percentualNoPrazo', label: 'No prazo', field: (l) => formatarPercentual(l.percentualNoPrazo), align: 'right' },
  { name: 'atrasoMedioDias', label: 'Atraso médio', field: (l) => formatarDias(l.atrasoMedioDias), align: 'right' },
];

function params(): LeadTimeParams {
  return {
    ...filtroPeriodoParaParams(periodo.value),
    fornecedorId: fornecedorId.value ?? undefined,
    produtoId: produtoId.value ?? undefined,
    detalhe: detalhe.value || undefined,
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
}
</style>
