<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <fiscal-filtro-competencia v-model="competencia" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar DIFAL e ICMS-ST"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <fiscal-nota-informativa>
      Valores de DIFAL e ICMS-ST transcritos dos itens escriturados; a apuração do ICMS próprio não os inclui no saldo.
      A UF é a do participante do documento (remetente nas entradas, destinatário nas saídas).
    </fiscal-nota-informativa>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="8" />
    <empty-state
      v-else-if="!carregando && !relatorio?.itens.length"
      titulo="Sem DIFAL ou ICMS-ST no período"
      descricao="Nenhum item escriturado informa DIFAL ou substituição tributária."
      icon="swap_horiz"
    />
    <template v-else-if="relatorio">
      <fiscal-metricas :metricas="metricas" />
      <q-table
        flat
        bordered
        row-key="chave"
        :rows="linhas"
        :columns="colunas"
        :loading="carregando"
        :rows-per-page-options="[10, 25, 50]"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import FiscalFiltroCompetencia from 'components/relatorios/fiscal/FiscalFiltroCompetencia.vue';
import FiscalMetricas from 'components/relatorios/fiscal/FiscalMetricas.vue';
import FiscalNotaInformativa from 'components/relatorios/fiscal/FiscalNotaInformativa.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioFiscalDifalSt } from 'composables/relatorios/useRelatorioFiscalDifalSt';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { DifalStItemDto } from 'types/dtos/relatorios/fiscal.dto';
import { formatarMoeda } from 'utils/formatters';
import {
  filtroCompetenciaPadrao,
  filtroCompetenciaParaParams,
  rotuloCompetencia,
} from 'utils/relatorios/fiscalCompetencia';
import { computed, onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioFiscalDifalSt();
const competencia = ref(filtroCompetenciaPadrao());

const moeda = (v: number) => formatarMoeda(v);
const linhas = computed(() =>
  (relatorio.value?.itens ?? []).map((i) => ({ ...i, chave: `${i.competencia}-${i.uf}` })),
);
const colunas: QTableColumn<DifalStItemDto>[] = [
  { name: 'competencia', label: 'Competência', field: 'competencia', align: 'left', format: rotuloCompetencia },
  { name: 'uf', label: 'UF', field: 'uf', align: 'left' },
  { name: 'difalEntradasValor', label: 'DIFAL entradas', field: 'difalEntradasValor', align: 'right', format: moeda },
  { name: 'difalSaidasValor', label: 'DIFAL saídas', field: 'difalSaidasValor', align: 'right', format: moeda },
  { name: 'stSaidasBase', label: 'Base ST saídas', field: 'stSaidasBase', align: 'right', format: moeda },
  { name: 'stSaidasValor', label: 'ST saídas', field: 'stSaidasValor', align: 'right', format: moeda },
  { name: 'stEntradasBase', label: 'Base ST entradas', field: 'stEntradasBase', align: 'right', format: moeda },
  { name: 'stEntradasValor', label: 'ST entradas', field: 'stEntradasValor', align: 'right', format: moeda },
  { name: 'quantidadeDocumentos', label: 'Documentos', field: 'quantidadeDocumentos', align: 'right' },
];

const metricas = computed(() => {
  const r = relatorio.value;
  return [
    { label: 'DIFAL entradas', valor: formatarMoeda(r?.difalEntradasValor ?? 0), icon: 'south_west' },
    { label: 'DIFAL saídas', valor: formatarMoeda(r?.difalSaidasValor ?? 0), icon: 'north_east' },
    { label: 'ICMS-ST nas saídas', valor: formatarMoeda(r?.stSaidasValor ?? 0), icon: 'gavel', destaque: true },
    { label: 'ICMS-ST nas entradas', valor: formatarMoeda(r?.stEntradasValor ?? 0), icon: 'inventory' },
  ];
});

function params() {
  return filtroCompetenciaParaParams(competencia.value);
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

async function exportarArquivo(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, params());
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
