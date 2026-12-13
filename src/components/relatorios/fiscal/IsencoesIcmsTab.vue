<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <fiscal-filtro-competencia v-model="competencia" />
      <q-select
        v-model="dimensao"
        outlined
        dense
        emit-value
        map-options
        label="Agrupar por"
        class="filtro"
        :options="DIMENSOES"
      />
      <q-select
        v-model="direcao"
        outlined
        dense
        clearable
        emit-value
        map-options
        label="Direção"
        class="filtro"
        :options="DIRECOES"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar isenções e reduções de ICMS"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <fiscal-nota-informativa>
      Benefícios do Convênio ICMS 100/97 e demais isenções aparecem pelo CST/CSOSN transcrito do XML.
      Valores marcados como estimados usam a alíquota do item quando o XML não informa o ICMS desonerado.
    </fiscal-nota-informativa>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="7" />
    <empty-state
      v-else-if="!carregando && !relatorio?.itens.length"
      titulo="Sem isenções ou reduções no período"
      descricao="Nenhum item escriturado com CST de isenção, não incidência ou redução de base."
      icon="rule"
    />
    <template v-else-if="relatorio">
      <fiscal-metricas :metricas="metricas" />
      <q-table
        flat
        bordered
        row-key="chave"
        :rows="relatorio.itens"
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
import FiscalMetricas from 'components/relatorios/fiscal/FiscalMetricas.vue';
import FiscalNotaInformativa from 'components/relatorios/fiscal/FiscalNotaInformativa.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioFiscalIsencoesIcms } from 'composables/relatorios/useRelatorioFiscalIsencoesIcms';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type {
  DimensaoIsencaoIcms,
  DirecaoFiscal,
  IsencaoReducaoIcmsItemDto,
} from 'types/dtos/relatorios/fiscal.dto';
import { formatarMoeda } from 'utils/formatters';
import {
  filtroCompetenciaPadrao,
  filtroCompetenciaParaParams,
} from 'utils/relatorios/fiscalCompetencia';
import { computed, onMounted, ref } from 'vue';

const DIMENSOES = [
  { label: 'CST/CSOSN', value: 'Cst' },
  { label: 'CFOP', value: 'Cfop' },
  { label: 'NCM', value: 'Ncm' },
];
const DIRECOES = [
  { label: 'Entradas', value: 'Entrada' },
  { label: 'Saídas', value: 'Saida' },
];

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioFiscalIsencoesIcms();

const competencia = ref(filtroCompetenciaPadrao());
const dimensao = ref<DimensaoIsencaoIcms>('Cst');
const direcao = ref<DirecaoFiscal | null>(null);

const moeda = (v: number) => formatarMoeda(v);
const colunas = computed<QTableColumn<IsencaoReducaoIcmsItemDto>[]>(() => [
  { name: 'chave', label: dimensao.value === 'Cst' ? 'CST/CSOSN' : dimensao.value.toUpperCase(), field: 'chave', align: 'left' },
  { name: 'descricao', label: 'Descrição', field: 'descricao', align: 'left' },
  { name: 'quantidadeDocumentos', label: 'Documentos', field: 'quantidadeDocumentos', align: 'right' },
  { name: 'valorContabil', label: 'Valor contábil', field: 'valorContabil', align: 'right', format: moeda },
  { name: 'baseTributada', label: 'Base tributada', field: 'baseTributada', align: 'right', format: moeda },
  { name: 'baseIsentaOuReduzida', label: 'Base isenta/reduzida', field: 'baseIsentaOuReduzida', align: 'right', format: moeda },
  { name: 'baseCheiaEstimada', label: 'Base cheia (est.)', field: 'baseCheiaEstimada', align: 'right', format: moeda },
  { name: 'icmsDesoneradoTotal', label: 'ICMS desonerado', field: 'icmsDesoneradoTotal', align: 'right', format: moeda },
  { name: 'estimado', label: '', field: 'estimado', align: 'left' },
]);

const metricas = computed(() => {
  const r = relatorio.value;
  return [
    { label: 'Valor contábil', valor: formatarMoeda(r?.valorContabil ?? 0), icon: 'receipt_long', destaque: true },
    { label: 'Base isenta/reduzida', valor: formatarMoeda(r?.baseIsentaOuReduzida ?? 0), icon: 'rule' },
    { label: 'ICMS desonerado informado', valor: formatarMoeda(r?.icmsDesoneradoInformado ?? 0), icon: 'verified' },
    { label: 'ICMS desonerado estimado', valor: formatarMoeda(r?.icmsDesoneradoEstimado ?? 0), icon: 'calculate' },
  ];
});

function params() {
  return {
    ...filtroCompetenciaParaParams(competencia.value),
    dimensao: dimensao.value,
    direcao: direcao.value ?? undefined,
  };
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
.filtro {
  min-width: 160px;
}
</style>
