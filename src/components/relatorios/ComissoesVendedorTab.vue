<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-input v-model="filtroDe" outlined dense label="Faturado de" type="date" stack-label />
      <q-input v-model="filtroAte" outlined dense label="Até" type="date" stack-label />
      <agro-select-cadastro
        v-model="filtroVendedorId"
        entidade="usuario"
        label="Vendedor"
        clearable
        dense
        class="painel__filtro"
        :options="vendedorOpcoes"
        :loading="carregandoUsuarios"
        @atualizar="carregarUsuarios()"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar comissões por vendedor"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="onExportar" />
    </div>

    <div v-if="linhas.length > 0" class="painel__totais">
      <metric-tile label="Pedidos faturados" icon="receipt_long" :value="linhas.length" />
      <metric-tile label="Vendido" icon="trending_up" :value="formatarMoeda(totalVendido)" />
      <metric-tile v-if="verCustos" label="Comissão" icon="payments" accent :value="formatarMoeda(totalComissao)" />
    </div>

    <agro-table-skeleton v-if="carregando && linhas.length === 0" :colunas="6" />
    <empty-state
      v-else-if="!carregando && linhas.length === 0"
      titulo="Sem comissões"
      descricao="Nenhum pedido faturado no período e vendedor selecionados."
      icon="payments"
    />
    <q-table
      v-else
      flat
      bordered
      row-key="pedidoId"
      :rows="linhas"
      :columns="colunas"
      :loading="carregando"
      :rows-per-page-options="[10, 25, 50]"
    />
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useComissoesVendedor } from 'composables/useComissoesVendedor';
import { useUsuarios } from 'composables/useUsuarios';
import { useVerCustos } from 'composables/useVerCustos';
import { isPerfilCarteiraVendedor, type ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { ComissaoVendedorPedidoDto, ComissoesVendedorParams } from 'types/dtos/relatorio.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed, onMounted, ref } from 'vue';

const { linhas, carregando, exportando, totalVendido, totalComissao, carregar, exportar } =
  useComissoesVendedor();
const { usuarios, carregando: carregandoUsuarios, carregar: carregarUsuarios, nomeCompleto } =
  useUsuarios();
const { verCustos } = useVerCustos();

const hoje = new Date();
const filtroDe = ref(new Date(hoje.getFullYear(), hoje.getMonth(), 1).toISOString().slice(0, 10));
const filtroAte = ref(hoje.toISOString().slice(0, 10));
const filtroVendedorId = ref<string | null>(null);

const vendedorOpcoes = computed(() =>
  usuarios.value
    .filter((u) => isPerfilCarteiraVendedor(u.perfil))
    .map((u) => ({ label: nomeCompleto(u), value: u.id })),
);

const colunas = computed(() => {
  const base: QTableColumn<ComissaoVendedorPedidoDto>[] = [
    { name: 'numero', label: 'Pedido', field: 'numero', align: 'left', sortable: true },
    { name: 'faturadoEm', label: 'Faturado em', field: 'faturadoEm', align: 'left', sortable: true, format: (v: string) => formatarData(v) },
    { name: 'clienteNome', label: 'Cliente', field: (row) => row.clienteNome ?? '—', align: 'left' },
    { name: 'vendedorNome', label: 'Vendedor', field: (row) => row.vendedorNome ?? '—', align: 'left', sortable: true },
    { name: 'valorTotal', label: 'Total', field: 'valorTotal', align: 'right', sortable: true, format: (v: number) => formatarMoeda(v) },
    { name: 'valorComissao', label: 'Comissão', field: 'valorComissao', align: 'right', sortable: true, format: (v: number) => formatarMoeda(v) },
  ];
  return verCustos.value ? base : base.filter((c) => c.name !== 'valorComissao');
});

function filtros(): Omit<ComissoesVendedorParams, 'exportar'> {
  return {
    de: filtroDe.value || undefined,
    ate: filtroAte.value || undefined,
    vendedorUsuarioId: filtroVendedorId.value || undefined,
  };
}

async function atualizar(): Promise<void> {
  await carregar(filtros());
}

async function onExportar(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, filtros());
}

onMounted(() => {
  void carregarUsuarios();
  void atualizar();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
}

.painel__filtro {
  min-width: 220px;
}

.painel__totais {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-4);
}
</style>
