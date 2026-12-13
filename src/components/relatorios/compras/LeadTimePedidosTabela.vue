<template>
  <q-table
    flat
    dense
    row-key="pedidoId"
    hide-pagination
    :rows="pedidos"
    :columns="colunas"
    :rows-per-page-options="[0]"
  >
    <template #body-cell-previsaoEntrega="props">
      <q-td :props="props">{{ formatarData(props.row.previsaoEntrega) }}</q-td>
    </template>
    <template #body-cell-noPrazo="props">
      <q-td :props="props">
        <agro-badge
          v-if="props.row.noPrazo !== null"
          :label="props.row.noPrazo ? 'No prazo' : `Atraso ${props.row.diasAtraso} d`"
          :variant="props.row.noPrazo ? 'success' : 'error'"
        />
        <span v-else>—</span>
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import type { QTableColumn } from 'quasar';
import type { LeadTimePedidoDto } from 'types/dtos/relatorios/compras.dto';
import { formatarData } from 'utils/formatters';

defineProps<{ pedidos: LeadTimePedidoDto[] }>();

const colunas: QTableColumn<LeadTimePedidoDto>[] = [
  { name: 'numero', label: 'Pedido', field: 'numero', align: 'left' },
  { name: 'dataPedido', label: 'Data do pedido', field: (l) => formatarData(l.dataPedido), align: 'left' },
  { name: 'previsaoEntrega', label: 'Previsão', field: 'previsaoEntrega', align: 'left' },
  { name: 'dataRecebimento', label: 'Recebimento', field: (l) => formatarData(l.dataRecebimento), align: 'left' },
  { name: 'leadTimeDias', label: 'Lead time (d)', field: 'leadTimeDias', align: 'right' },
  { name: 'noPrazo', label: 'Prazo', field: 'noPrazo', align: 'left' },
];
</script>
