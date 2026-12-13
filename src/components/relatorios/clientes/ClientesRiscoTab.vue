<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-input v-model.number="diasSemCompra" outlined dense type="number" min="1" label="Dias sem compra" class="filtro" />
      <q-input v-model.number="quedaPercentual" outlined dense type="number" min="1" max="100" label="Queda (%)" class="filtro" />
      <q-input v-model.number="janelaDias" outlined dense type="number" min="1" max="730" label="Janela (dias)" class="filtro" />
      <q-input v-model.number="diasSemVisita" outlined dense type="number" min="1" label="Dias sem visita" class="filtro" />
      <filtro-vendedor-relatorio v-model="vendedorId" />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar clientes em risco"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <agro-table-skeleton v-if="carregando && itens.length === 0" :colunas="8" />
    <empty-state
      v-else-if="!carregando && itens.length === 0"
      titulo="Nenhum cliente em risco"
      descricao="Nenhum cliente com histórico de compra atende aos critérios de risco."
      icon="verified"
    />
    <clientes-risco-tabela v-else :itens="itens" :carregando="carregando" />
  </div>
</template>

<script setup lang="ts">
import ClientesRiscoTabela from 'components/relatorios/clientes/ClientesRiscoTabela.vue';
import FiltroVendedorRelatorio from 'components/relatorios/clientes/FiltroVendedorRelatorio.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioClientesRisco } from 'composables/relatorios/useRelatorioClientesRisco';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { onMounted, ref } from 'vue';

const { itens, carregando, exportando, carregar, exportar } = useRelatorioClientesRisco();

const diasSemCompra = ref(90);
const quedaPercentual = ref(30);
const janelaDias = ref(180);
const diasSemVisita = ref(60);
const vendedorId = ref<string | null>(null);

function params() {
  return {
    diasSemCompra: diasSemCompra.value,
    quedaPercentual: quedaPercentual.value,
    janelaDias: janelaDias.value,
    diasSemVisita: diasSemVisita.value,
    vendedorUsuarioId: vendedorId.value ?? undefined,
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
  min-width: 140px;
}
</style>
