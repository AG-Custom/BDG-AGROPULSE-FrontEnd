<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <fiscal-filtro-competencia v-model="competencia" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar PIS e COFINS"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <fiscal-nota-informativa icon="warning">
      <div v-for="aviso in relatorio?.avisos ?? []" :key="aviso">{{ aviso }}</div>
      <div v-if="!relatorio?.avisos.length">
        Saldo estimado para análise gerencial; não substitui a EFD-Contribuições.
      </div>
    </fiscal-nota-informativa>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="7" />
    <empty-state
      v-else-if="!carregando && !relatorio?.itens.length"
      titulo="Sem PIS/COFINS no período"
      descricao="Nenhum item escriturado com CST de PIS/COFINS nas competências informadas."
      icon="payments"
    />
    <template v-else-if="relatorio">
      <pis-cofins-saldos :relatorio="relatorio" />
      <q-table
        flat
        bordered
        row-key="chave"
        :rows="linhas"
        :columns="colunas"
        :loading="carregando"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell-estimado="props">
          <q-td :props="props">
            <agro-badge v-if="props.row.estimado" label="Estimado" variant="warning" />
          </q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import FiscalFiltroCompetencia from 'components/relatorios/fiscal/FiscalFiltroCompetencia.vue';
import FiscalNotaInformativa from 'components/relatorios/fiscal/FiscalNotaInformativa.vue';
import PisCofinsSaldos from 'components/relatorios/fiscal/PisCofinsSaldos.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioFiscalPisCofins } from 'composables/relatorios/useRelatorioFiscalPisCofins';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { PisCofinsItemDto } from 'types/dtos/relatorios/fiscal.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import {
  filtroCompetenciaPadrao,
  filtroCompetenciaParaParams,
  rotuloCompetencia,
} from 'utils/relatorios/fiscalCompetencia';
import { computed, onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioFiscalPisCofins();
const competencia = ref(filtroCompetenciaPadrao());

const moeda = (v: number) => formatarMoeda(v);
const linhas = computed(() =>
  (relatorio.value?.itens ?? []).map((i) => ({
    ...i,
    chave: `${i.competencia}-${i.tributo}-${i.tipo}-${i.cst}`,
  })),
);
const colunas: QTableColumn<PisCofinsItemDto>[] = [
  { name: 'competencia', label: 'Competência', field: 'competencia', align: 'left', format: rotuloCompetencia },
  { name: 'tributo', label: 'Tributo', field: (l) => l.tributo.toUpperCase(), align: 'left' },
  { name: 'tipo', label: 'Tipo', field: (l) => (l.tipo === 'Debito' ? 'Débito (saídas)' : 'Crédito (entradas)'), align: 'left' },
  { name: 'cst', label: 'CST', field: 'cst', align: 'left' },
  { name: 'base', label: 'Base', field: 'base', align: 'right', format: moeda },
  { name: 'aliquota', label: 'Alíquota %', field: 'aliquota', align: 'right', format: (v: number) => formatarDecimal(v, 4) },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right', format: moeda },
  { name: 'quantidadeDocumentos', label: 'Documentos', field: 'quantidadeDocumentos', align: 'right' },
  { name: 'estimado', label: '', field: 'estimado', align: 'left' },
];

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
