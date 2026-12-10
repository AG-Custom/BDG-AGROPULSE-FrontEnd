<template>
  <q-table
    flat
    bordered
    dense
    row-key="id"
    :rows="parcelas"
    :columns="colunas"
    :pagination="{ rowsPerPage: 0, sortBy: 'parcela' }"
    hide-pagination
  >
    <template #body-cell-vencimento="props">
      <q-td :props="props">{{ formatarData(props.row.vencimento) }}</q-td>
    </template>
    <template #body-cell-valor="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valor) }}</q-td>
    </template>
    <template #body-cell-saldo="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.saldo) }}</q-td>
    </template>
    <template #body-cell-formaPagamento="props">
      <q-td :props="props">{{ rotuloFormaPagamento(props.row.formaPagamento) }}</q-td>
    </template>
    <template #body-cell-status="props">
      <q-td :props="props">
        <agro-badge :label="rotuloContaReceberStatus(props.row.status)" :variant="varianteContaReceberStatus(props.row.status)" />
      </q-td>
    </template>
    <template #body-cell-boleto="props">
      <q-td :props="props"><slot name="boleto" :conta="props.row" /></q-td>
    </template>
    <template #body-cell-acoes="props">
      <q-td :props="props">
        <conta-receber-acoes-menu
          :conta="props.row"
          :pode-lancar="podeLancar"
          :pode-editar="podeEditar"
          :ocupado="ocupado"
          @acao="(acao) => emit('acao', acao, props.row)"
        />
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import ContaReceberAcoesMenu from 'components/financeiro/ContaReceberAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import type { QTableColumn } from 'quasar';
import type { ContaReceberDto } from 'types/dtos/financeiro.dto';
import type { AcaoContaReceber } from 'utils/contas-receber-venda';
import { formatarData, formatarMoeda } from 'utils/formatters';
import {
  rotuloContaReceberStatus,
  rotuloFormaPagamento,
  varianteContaReceberStatus,
} from 'utils/pedido-venda.helpers';
import { computed } from 'vue';

const props = defineProps<{
  parcelas: ContaReceberDto[];
  podeLancar: boolean;
  podeEditar: boolean;
  ocupado?: boolean;
  comBoleto?: boolean;
}>();

const emit = defineEmits<{ acao: [acao: AcaoContaReceber, conta: ContaReceberDto] }>();

const colunasBase: QTableColumn<ContaReceberDto>[] = [
  { name: 'parcela', label: 'Parcela', field: 'parcela', align: 'right', sortable: true },
  { name: 'vencimento', label: 'Vencimento', field: 'vencimento', align: 'left', sortable: true },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
  { name: 'saldo', label: 'Saldo', field: 'saldo', align: 'right' },
  { name: 'formaPagamento', label: 'Forma', field: 'formaPagamento', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
];
const colunaBoleto: QTableColumn<ContaReceberDto> = { name: 'boleto', label: 'Boleto', field: 'id', align: 'left' };
const colunaAcoes: QTableColumn<ContaReceberDto> = { name: 'acoes', label: 'Ações', field: 'id', align: 'right' };

const colunas = computed(() =>
  props.comBoleto ? [...colunasBase, colunaBoleto, colunaAcoes] : [...colunasBase, colunaAcoes],
);
</script>
