<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <filtro-vendedor-relatorio v-model="vendedorId" />
      <filtro-cliente-select v-model="clienteId" />
      <q-toggle v-model="detalhar" label="Detalhar visitas" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar visitas planejadas e realizadas"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <agro-table-skeleton v-if="carregando && !dados" :colunas="7" />
    <empty-state
      v-else-if="!carregando && (!dados || dados.total.planejadas + dados.total.canceladas === 0)"
      titulo="Sem visitas no período"
      descricao="Nenhuma visita técnica encontrada para os filtros informados."
      icon="event_available"
    />
    <template v-else-if="dados">
      <visitas-rtv-resumo :dados="dados" />
      <visitas-rtv-detalhe v-if="detalhar" :visitas="dados.detalhes" />
    </template>
  </div>
</template>

<script setup lang="ts">
import FiltroClienteSelect from 'components/relatorios/FiltroClienteSelect.vue';
import FiltroVendedorRelatorio from 'components/relatorios/clientes/FiltroVendedorRelatorio.vue';
import VisitasRtvDetalhe from 'components/relatorios/clientes/VisitasRtvDetalhe.vue';
import VisitasRtvResumo from 'components/relatorios/clientes/VisitasRtvResumo.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioClientesVisitas } from 'composables/relatorios/useRelatorioClientesVisitas';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { onMounted, ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioClientesVisitas();

const periodo = ref<FiltroPeriodoRelatorio>({});
const vendedorId = ref<string | null>(null);
const clienteId = ref<string | null>(null);
const detalhar = ref(false);

function params() {
  return {
    ...filtroPeriodoParaParams(periodo.value),
    vendedorUsuarioId: vendedorId.value ?? undefined,
    clienteId: clienteId.value ?? undefined,
    detalhar: detalhar.value || undefined,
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
</style>
