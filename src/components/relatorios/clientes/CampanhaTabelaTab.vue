<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-select
        v-model="tabelaId"
        outlined
        dense
        emit-value
        map-options
        label="Tabela de preço"
        class="filtro-tabela"
        :options="opcoesTabela"
        :loading="carregandoTabelas"
        @update:model-value="atualizar"
      />
      <relatorio-filtro-periodo v-model="periodo" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar resultado da campanha"
        :disable="!tabelaId"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <empty-state
      v-if="!tabelaId"
      titulo="Escolha uma tabela de preço"
      descricao="Sem período informado, o relatório usa a vigência da tabela."
      icon="sell"
    />
    <agro-table-skeleton v-else-if="carregando && !dados" :colunas="5" />
    <campanha-tabela-resultado v-else-if="dados" :dados="dados" />
  </div>
</template>

<script setup lang="ts">
import CampanhaTabelaResultado from 'components/relatorios/clientes/CampanhaTabelaResultado.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioClientesCampanha } from 'composables/relatorios/useRelatorioClientesCampanha';
import { useTabelasPreco } from 'composables/useTabelasPreco';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { computed, onMounted, ref } from 'vue';

const { dados, carregando, exportando, carregar, exportar } = useRelatorioClientesCampanha();
const { tabelas, carregando: carregandoTabelas, carregar: carregarTabelas } = useTabelasPreco();

const tabelaId = ref<string | null>(null);
const periodo = ref<FiltroPeriodoRelatorio>({});

const opcoesTabela = computed(() =>
  tabelas.value.map((t) => ({ label: t.nome, value: t.id })),
);

function params() {
  return { tabelaPrecoId: tabelaId.value ?? '', ...filtroPeriodoParaParams(periodo.value) };
}

async function atualizar(): Promise<void> {
  if (!tabelaId.value) return;
  await carregar(params());
}

async function exportarArquivo(formato: ExportacaoFormatoValor): Promise<void> {
  if (!tabelaId.value) return;
  await exportar(formato, params());
}

onMounted(() => {
  void carregarTabelas();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
}
.filtro-tabela {
  min-width: 240px;
}
</style>
