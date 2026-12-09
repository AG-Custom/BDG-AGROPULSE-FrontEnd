<template>
  <q-page class="agro-page">
    <app-page-header titulo="Expedição" subtitulo="Pedidos aprovados e faturados para separar, conferir e expedir." />

    <section class="agro-section">
      <agro-card>
        <div class="agro-filter-bar q-mb-md row q-col-gutter-md items-center">
          <div class="col-12 col-md-4">
            <q-select
              v-model="filtroStatus"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Status da expedição"
              :options="StatusExpedicaoOpcoes"
              @update:model-value="aplicarFiltro"
            />
          </div>
          <div class="col-12 col-md-4">
            <q-toggle v-model="incluirEntregues" label="Mostrar entregues" @update:model-value="aplicarFiltro" />
          </div>
        </div>

        <agro-table-skeleton v-if="carregando && pedidos.length === 0" :colunas="6" />
        <empty-state
          v-else-if="!carregando && pedidos.length === 0"
          titulo="Nenhum pedido para expedir"
          descricao="Não há pedidos aprovados ou faturados com o filtro escolhido."
          icon="local_shipping"
        />
        <q-table
          v-else
          flat
          bordered
          row-key="pedidoId"
          :rows="pedidos"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
        >
          <template #body-cell-statusPedido="props">
            <q-td :props="props">
              <agro-badge :label="rotuloPedidoVendaStatus(props.row.statusPedido)" :variant="variantePedidoVendaStatus(props.row.statusPedido)" />
            </q-td>
          </template>
          <template #body-cell-statusExpedicao="props">
            <q-td :props="props">
              <agro-badge :label="rotuloStatusExpedicao(props.row.statusExpedicao)" :variant="varianteStatusExpedicao(props.row.statusExpedicao)" />
            </q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props">
              <agro-acoes-menu
                :mostrar-editar="false"
                :mostrar-status="false"
                :visualizar-to="{ name: 'expedicao-romaneio', params: { pedidoId: props.row.pedidoId } }"
              />
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useExpedicao } from 'composables/useExpedicao';
import { StatusExpedicaoOpcoes, type StatusExpedicaoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { ExpedicaoPedidoDto } from 'types/dtos/expedicao.dto';
import { rotuloStatusExpedicao, varianteStatusExpedicao } from 'utils/compras.helpers';
import { formatarDataHora } from 'utils/formatters';
import { rotuloPedidoVendaStatus, variantePedidoVendaStatus } from 'utils/pedido-venda.helpers';
import { onMounted, ref } from 'vue';

const { pedidos, carregando, carregar } = useExpedicao();

const filtroStatus = ref<StatusExpedicaoValor | null>(null);
const incluirEntregues = ref(false);

const colunas: QTableColumn<ExpedicaoPedidoDto>[] = [
  { name: 'numero', label: 'Pedido', field: (r) => (r.numero ? `#${r.numero}` : '—'), align: 'left' },
  { name: 'clienteNome', label: 'Cliente', field: 'clienteNome', align: 'left', sortable: true },
  {
    name: 'destino',
    label: 'Destino',
    field: (r) => [r.cidade, r.uf].filter(Boolean).join(' / ') || '—',
    align: 'left',
  },
  {
    name: 'aprovadoEm',
    label: 'Aprovado em',
    field: (r) => (r.aprovadoEm ? formatarDataHora(r.aprovadoEm) : '—'),
    align: 'left',
  },
  { name: 'quantidadeItens', label: 'Itens', field: 'quantidadeItens', align: 'right' },
  { name: 'statusPedido', label: 'Pedido', field: 'statusPedido', align: 'left' },
  { name: 'statusExpedicao', label: 'Expedição', field: 'statusExpedicao', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'pedidoId', align: 'right' },
];

function aplicarFiltro(): void {
  void carregar({ status: filtroStatus.value ?? undefined, incluirEntregues: incluirEntregues.value });
}

onMounted(aplicarFiltro);
</script>
