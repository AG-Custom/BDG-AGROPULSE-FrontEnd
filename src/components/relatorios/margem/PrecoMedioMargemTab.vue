<template>
  <div class="painel">
    <div class="agro-filter-bar margem-barra">
      <margem-filtros v-model="filtros" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar preço médio"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.itens.length === 0)"
      titulo="Sem vendas no período"
      descricao="Não há vendas faturadas para os filtros selecionados."
      icon="sell"
    />
    <preco-medio-margem-tabela v-else-if="relatorio" :relatorio="relatorio" />
  </div>
</template>

<script setup lang="ts">
import MargemFiltros from 'components/relatorios/margem/MargemFiltros.vue';
import PrecoMedioMargemTabela from 'components/relatorios/margem/PrecoMedioMargemTabela.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioMargemPrecoMedio } from 'composables/relatorios/useRelatorioMargemPrecoMedio';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { filtrosMargemParaParams, type FiltrosMargem } from 'utils/relatorios/margemParams';
import { onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioMargemPrecoMedio();

const filtros = ref<FiltrosMargem>({
  periodo: {},
  vendedorUsuarioId: null,
  clienteId: null,
  produtoId: null,
});

async function atualizar(): Promise<void> {
  await carregar(filtrosMargemParaParams(filtros.value));
}

async function exportarRelatorio(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, filtrosMargemParaParams(filtros.value));
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
}
.margem-barra {
  align-items: flex-start;
}
</style>
