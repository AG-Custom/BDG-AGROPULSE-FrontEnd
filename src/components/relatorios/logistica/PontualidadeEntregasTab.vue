<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar pontualidade de entregas"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="7" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.itens.length === 0)"
      titulo="Sem entregas previstas"
      descricao="Nenhum romaneio com data prevista no período informado."
      icon="local_shipping"
    />
    <template v-else-if="relatorio">
      <pontualidade-entregas-metricas :relatorio="relatorio" />
      <q-table
        flat
        bordered
        row-key="romaneioId"
        :rows="relatorio.itens"
        :columns="colunas"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell-dataPrevista="props">
          <q-td :props="props">{{ formatarData(props.row.dataPrevista) }}</q-td>
        </template>
        <template #body-cell-dataEntrega="props">
          <q-td :props="props">{{ formatarData(props.row.dataEntrega) }}</q-td>
        </template>
        <template #body-cell-diasAtraso="props">
          <q-td :props="props" class="text-metric">{{ props.row.diasAtraso }}</q-td>
        </template>
        <template #body-cell-situacao="props">
          <q-td :props="props">
            <agro-badge
              :label="rotuloSituacaoEntrega(props.row.situacao)"
              :variant="varianteSituacaoEntrega(props.row.situacao)"
            />
          </q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import PontualidadeEntregasMetricas from 'components/relatorios/logistica/PontualidadeEntregasMetricas.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioLogisticaPontualidade } from 'composables/relatorios/useRelatorioLogisticaPontualidade';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { PontualidadeEntregaItemDto } from 'types/dtos/relatorios/logistica.dto';
import { formatarData } from 'utils/formatters';
import { rotuloSituacaoEntrega, varianteSituacaoEntrega } from 'utils/relatorios/logistica';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioLogisticaPontualidade();

const periodo = ref<FiltroPeriodoRelatorio>({});

const colunas: QTableColumn<PontualidadeEntregaItemDto>[] = [
  { name: 'numero', label: 'Romaneio', field: 'numero', align: 'left', sortable: true },
  { name: 'cargaNumero', label: 'Carga', field: 'cargaNumero', align: 'left' },
  { name: 'clienteNome', label: 'Cliente', field: 'clienteNome', align: 'left', sortable: true },
  { name: 'cidade', label: 'Cidade/UF', field: (r) => `${r.cidade}/${r.uf}`, align: 'left' },
  { name: 'dataPrevista', label: 'Previsto', field: 'dataPrevista', align: 'left', sortable: true },
  { name: 'dataEntrega', label: 'Entregue', field: 'dataEntrega', align: 'left' },
  { name: 'diasAtraso', label: 'Dias de atraso', field: 'diasAtraso', align: 'right', sortable: true },
  { name: 'situacao', label: 'Situação', field: 'situacao', align: 'left' },
];

async function atualizar(): Promise<void> {
  await carregar(filtroPeriodoParaParams(periodo.value));
}

async function exportarRelatorio(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, filtroPeriodoParaParams(periodo.value));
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
