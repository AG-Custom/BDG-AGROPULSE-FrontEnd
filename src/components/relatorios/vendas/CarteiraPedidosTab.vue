<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <relatorio-filtro-periodo v-model="periodo" />
      <q-btn-toggle
        v-model="visao"
        unelevated
        no-caps
        toggle-color="primary"
        :options="visaoOpcoes"
        @update:model-value="atualizar"
      />
      <filtro-cliente-select v-model="clienteId" />
      <agro-select-cadastro
        v-model="vendedorUsuarioId"
        entidade="usuario"
        label="Vendedor"
        class="filtro"
        dense
        clearable
        :options="vendedorOpcoes"
        :loading="carregandoVendedores"
        @atualizar="carregarVendedores()"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar carteira de pedidos"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarArquivo" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="6" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.quantidadePedidos === 0)"
      titulo="Carteira vazia"
      descricao="Nenhum pedido aprovado ou faturado aguardando entrega."
      icon="local_shipping"
    />
    <template v-else-if="relatorio">
      <vendas-totais-tiles :tiles="tiles" />
      <div class="faixas">
        <span v-for="faixa in relatorio.faixas" :key="faixa.faixa" class="faixa">
          <strong>{{ faixa.faixa }}</strong>
          {{ faixa.quantidadePedidos }} pedido(s) · {{ formatarMoeda(faixa.valor) }}
        </span>
      </div>
      <carteira-pedidos-tabelas :relatorio="relatorio" />
    </template>
  </div>
</template>

<script setup lang="ts">
import FiltroClienteSelect from 'components/relatorios/FiltroClienteSelect.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import RelatorioFiltroPeriodo from 'components/relatorios/RelatorioFiltroPeriodo.vue';
import CarteiraPedidosTabelas from 'components/relatorios/vendas/CarteiraPedidosTabelas.vue';
import VendasTotaisTiles, { type VendasTile } from 'components/relatorios/vendas/VendasTotaisTiles.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useRelatorioVendasCarteira } from 'composables/relatorios/useRelatorioVendasCarteira';
import { useVendedoresVisita } from 'composables/useVendedoresVisita';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { CarteiraPedidosParams, VisaoCarteiraPedidos } from 'types/dtos/relatorios/vendas.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { filtroPeriodoParaParams, type FiltroPeriodoRelatorio } from 'utils/relatorios';
import { computed, onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioVendasCarteira();
const { vendedorOpcoes, carregandoVendedores, carregarVendedores } = useVendedoresVisita();

const periodo = ref<FiltroPeriodoRelatorio>({});
const visao = ref<VisaoCarteiraPedidos>('Pedido');
const clienteId = ref<string | null>(null);
const vendedorUsuarioId = ref<string | null>(null);

const visaoOpcoes = [
  { label: 'Por pedido', value: 'Pedido' },
  { label: 'Por cliente', value: 'Cliente' },
  { label: 'Por produto', value: 'Produto' },
];

const tiles = computed<VendasTile[]>(() => [
  { label: 'Pedidos em carteira', value: formatarDecimal(relatorio.value?.quantidadePedidos ?? 0, 0), icon: 'pending_actions' },
  { label: 'Valor a entregar', value: formatarMoeda(relatorio.value?.valorTotal ?? 0), icon: 'payments' },
  { label: 'Idade média (dias)', value: formatarDecimal(relatorio.value?.idadeMediaDias ?? 0, 1), icon: 'schedule' },
]);

function params(): CarteiraPedidosParams {
  return {
    ...filtroPeriodoParaParams(periodo.value),
    visao: visao.value,
    clienteId: clienteId.value ?? undefined,
    vendedorUsuarioId: vendedorUsuarioId.value ?? undefined,
  };
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

async function exportarArquivo(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, params());
}

onMounted(() => {
  void carregarVendedores();
  void atualizar();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
}
.filtro {
  min-width: 180px;
}
.faixas {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-4);
  color: var(--color-text-secondary);
}
.faixa strong {
  margin-right: var(--spacing-1);
  color: var(--color-text-primary);
}
</style>
