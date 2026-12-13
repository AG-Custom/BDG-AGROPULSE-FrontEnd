<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar acuracidade de inventário"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.inventarios.length === 0)"
      titulo="Sem inventários concluídos"
      descricao="Nenhum inventário foi concluído no período informado."
      icon="fact_check"
    />
    <template v-else-if="relatorio">
      <div class="metricas">
        <metric-tile
          label="Acuracidade geral"
          icon="verified"
          accent
          :value="percentual(relatorio.acuracidadePercentual)"
        />
        <metric-tile label="Itens contados" icon="checklist" :value="relatorio.itensContados" />
        <metric-tile label="Itens divergentes" icon="report_problem" :value="relatorio.itensDivergentes" />
        <metric-tile
          v-if="relatorio.verCustos"
          label="Divergência líquida"
          icon="balance"
          :value="moedaOuTraco(relatorio.valorDivergenciaLiquida)"
        />
      </div>
      <q-table
        flat
        bordered
        row-key="inventarioId"
        :rows="relatorio.inventarios"
        :columns="colunas"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body="props">
          <q-tr :props="props">
            <q-td v-for="col in props.cols" :key="col.name" :props="props" :class="col.classes">
              <agro-btn
                v-if="col.name === 'detalhe'"
                flat
                dense
                round
                :icon="props.expand ? 'expand_less' : 'expand_more'"
                descricao="Ver itens divergentes"
                @click="props.expand = !props.expand"
              />
              <agro-badge
                v-else-if="col.name === 'acuracidadePercentual'"
                :label="col.value"
                :variant="varianteAcuracidade(props.row.acuracidadePercentual)"
              />
              <template v-else>{{ col.value }}</template>
            </q-td>
          </q-tr>
          <q-tr v-show="props.expand" :props="props">
            <q-td colspan="100%">
              <acuracidade-inventario-detalhe
                :divergencias="props.row.divergencias"
                :ver-custos="relatorio.verCustos"
              />
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import AcuracidadeInventarioDetalhe from 'components/relatorios/estoque/AcuracidadeInventarioDetalhe.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioEstoqueAcuracidade } from 'composables/relatorios/useRelatorioEstoqueAcuracidade';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { AcuracidadeInventarioItemDto } from 'types/dtos/relatorios/estoque.dto';
import { formatarData, formatarDecimal } from 'utils/formatters';
import { moedaOuTraco, varianteAcuracidade } from 'utils/relatorios/estoque';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { computed, onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioEstoqueAcuracidade();

const periodo = ref<FiltroPeriodoRelatorio>({});

type Coluna = QTableColumn<AcuracidadeInventarioItemDto>;

const colunas = computed<Coluna[]>(() => {
  const base: Coluna[] = [
    { name: 'concluidoEm', label: 'Concluído em', field: 'concluidoEm', align: 'left', sortable: true, format: (v: string) => formatarData(v) },
    { name: 'categoriaNome', label: 'Categoria', field: 'categoriaNome', align: 'left', format: (v: string | null) => v ?? 'Todas' },
    { name: 'itensContados', label: 'Contados', field: 'itensContados', align: 'right' },
    { name: 'itensDivergentes', label: 'Divergentes', field: 'itensDivergentes', align: 'right' },
    { name: 'acuracidadePercentual', label: 'Acuracidade', field: 'acuracidadePercentual', align: 'left', format: (v: number | null) => percentual(v) },
  ];
  if (relatorio.value?.verCustos) {
    base.push(
      { name: 'valorDivergenciaPositiva', label: 'Sobras', field: 'valorDivergenciaPositiva', align: 'right', classes: 'text-metric', format: (v: number | null) => moedaOuTraco(v) },
      { name: 'valorDivergenciaNegativa', label: 'Faltas', field: 'valorDivergenciaNegativa', align: 'right', classes: 'text-metric', format: (v: number | null) => moedaOuTraco(v) },
      { name: 'valorDivergenciaLiquida', label: 'Líquida', field: 'valorDivergenciaLiquida', align: 'right', classes: 'text-metric', format: (v: number | null) => moedaOuTraco(v) },
    );
  }
  base.push({ name: 'detalhe', label: '', field: 'inventarioId', align: 'right' });
  return base;
});

function percentual(valor: number | null): string {
  return valor === null ? '—' : `${formatarDecimal(valor)}%`;
}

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
.metricas {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  margin-bottom: var(--spacing-5);
}
</style>
