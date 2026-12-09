<template>
  <q-page class="agro-page">
    <app-page-header titulo="Pedidos de compra" subtitulo="Acompanhe envio e recebimento.">
      <agro-btn
        flat
        icon="table_view"
        label="Excel"
        descricao="Exportar a listagem filtrada para Excel"
        :loading="salvando"
        @click="exportarPedidos(ExportacaoFormato.Excel, paramsFiltro())"
      />
      <agro-btn
        flat
        icon="picture_as_pdf"
        label="PDF"
        descricao="Exportar a listagem filtrada para PDF"
        :loading="salvando"
        @click="exportarPedidos(ExportacaoFormato.Pdf, paramsFiltro())"
      />
      <agro-btn
        color="primary"
        unelevated
        icon="add"
        label="Novo pedido"
        descricao="Criar pedido de compra"
        :to="{ name: 'pedido-compra-novo' }"
      />
    </app-page-header>

    <section class="agro-section">
      <agro-card>
        <div class="agro-filter-bar q-mb-md row q-col-gutter-md">
          <div class="col-12 col-md-4">
            <q-select
              v-model="filtroFornecedorId"
              outlined
              dense
              clearable
              emit-value
              map-options
              use-input
              input-debounce="0"
              label="Fornecedor"
              :options="fornecedorOpcoesFiltradas"
              @filter="filtrarFornecedores"
              @update:model-value="aplicarFiltro"
            />
          </div>
          <div class="col-6 col-md-2">
            <q-input v-model="filtroDe" outlined dense type="date" label="Criado de" @update:model-value="aplicarFiltro" />
          </div>
          <div class="col-6 col-md-2">
            <q-input v-model="filtroAte" outlined dense type="date" label="Até" @update:model-value="aplicarFiltro" />
          </div>
          <div class="col-12 col-md-4">
            <q-select
              v-model="filtroStatus"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Status"
              :options="PedidoCompraStatusOpcoes"
              @update:model-value="aplicarFiltro"
            />
          </div>
        </div>

        <agro-table-skeleton v-if="carregando && pedidos.length === 0" :colunas="6" />
        <empty-state
          v-else-if="!carregando && pedidos.length === 0"
          titulo="Nenhum pedido"
          descricao="Nenhum pedido de compra para os filtros escolhidos."
          icon="local_mall"
        />
        <q-table
          v-else
          flat
          bordered
          row-key="id"
          :rows="pedidos"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
        >
          <template #body-cell-createdAt="props">
            <q-td :props="props">{{ formatarDataHora(props.row.createdAt) }}</q-td>
          </template>
          <template #body-cell-previsaoEntrega="props">
            <q-td :props="props">{{ props.row.previsaoEntrega ? formatarData(props.row.previsaoEntrega) : '—' }}</q-td>
          </template>
          <template #body-cell-valorTotal="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valorTotal) }}</q-td>
          </template>
          <template #body-cell-status="props">
            <q-td :props="props"><agro-badge :label="rotuloPedidoCompraStatus(props.row.status)" :variant="varianteStatus(props.row.status)" /></q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props">
              <agro-acoes-menu
                :mostrar-editar="false"
                :mostrar-status="false"
                :visualizar-to="{ name: 'pedido-compra-detalhe', params: { id: props.row.id } }"
              />
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import { varianteStatus } from 'utils/status-badge';
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useCompras } from 'composables/useCompras';
import { useFornecedores } from 'composables/useFornecedores';
import { ExportacaoFormato, PedidoCompraStatusOpcoes } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type {
  ListarPedidosCompraParams,
  PedidoCompraDto,
  PedidoCompraStatusValor,
} from 'types/dtos/compras.dto';
import { rotuloPedidoCompraStatus } from 'utils/compras.helpers';
import { formatarData, formatarDataHora, formatarMoeda } from 'utils/formatters';
import { computed, onMounted, ref } from 'vue';

const { pedidos, carregando, salvando, carregarPedidos, exportarPedidos } = useCompras();
const { fornecedores, carregar: carregarFornecedores } = useFornecedores();

const filtroFornecedorId = ref<string | null>(null);
const filtroStatus = ref<PedidoCompraStatusValor | null>(null);
const filtroDe = ref<string | null>(null);
const filtroAte = ref<string | null>(null);
const termoFornecedor = ref('');

const fornecedorOpcoes = computed(() =>
  fornecedores.value.map((f) => ({ label: f.nomeFantasia || f.razaoSocial, value: f.id })),
);
const fornecedorOpcoesFiltradas = computed(() => {
  const termo = termoFornecedor.value.toLowerCase();
  return termo ? fornecedorOpcoes.value.filter((o) => o.label.toLowerCase().includes(termo)) : fornecedorOpcoes.value;
});

const colunas: QTableColumn<PedidoCompraDto>[] = [
  { name: 'numero', label: 'Nº', field: 'numero', align: 'left', sortable: true },
  { name: 'createdAt', label: 'Criado em', field: 'createdAt', align: 'left', sortable: true },
  { name: 'fornecedorNome', label: 'Fornecedor', field: (r) => r.fornecedorNome ?? '—', align: 'left' },
  { name: 'previsaoEntrega', label: 'Previsão', field: 'previsaoEntrega', align: 'left' },
  { name: 'valorTotal', label: 'Total', field: 'valorTotal', align: 'right' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
];

function filtrarFornecedores(valor: string, atualizar: (fn: () => void) => void): void {
  atualizar(() => {
    termoFornecedor.value = valor;
  });
}

function paramsFiltro(): ListarPedidosCompraParams {
  return {
    fornecedorId: filtroFornecedorId.value ?? undefined,
    status: filtroStatus.value ?? undefined,
    de: filtroDe.value || undefined,
    ate: filtroAte.value || undefined,
  };
}

function aplicarFiltro(): void {
  void carregarPedidos(paramsFiltro());
}

onMounted(() => {
  void carregarFornecedores();
  void carregarPedidos();
});
</script>
