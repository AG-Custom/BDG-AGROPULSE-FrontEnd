<template>
  <q-table
    flat
    bordered
    row-key="chave"
    :rows="relatorio.itens"
    :columns="colunas"
    :rows-per-page-options="[10, 25, 50]"
  >
    <template #body-cell-custoAbastecimento="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.custoAbastecimento) }}</q-td>
    </template>
    <template #body-cell-pedagio="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.pedagio) }}</q-td>
    </template>
    <template #body-cell-custoMotorista="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.custoMotorista) }}</q-td>
    </template>
    <template #body-cell-valorFrete="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valorFrete) }}</q-td>
    </template>
    <template #body-cell-freteMedioPorEntrega="props">
      <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.freteMedioPorEntrega) }}</q-td>
    </template>
    <template #body-cell-valorVendido="props">
      <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.valorVendido) }}</q-td>
    </template>
    <template #body-cell-percentualSobreVendido="props">
      <q-td :props="props" class="text-metric">{{ percentualOuTraco(props.row.percentualSobreVendido) }}</q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import type { CustoFreteDto, CustoFreteItemDto } from 'types/dtos/relatorios/logistica.dto';
import { formatarMoeda } from 'utils/formatters';
import { moedaOuTraco, percentualOuTraco, rotuloDimensaoFrete } from 'utils/relatorios/logistica';
import { computed } from 'vue';

const props = defineProps<{ relatorio: CustoFreteDto }>();

const colunas = computed<QTableColumn<CustoFreteItemDto>[]>(() => [
  { name: 'nome', label: rotuloDimensaoFrete(props.relatorio.dimensao), field: 'nome', align: 'left', sortable: true },
  { name: 'cargas', label: 'Cargas', field: 'cargas', align: 'right', sortable: true },
  { name: 'entregas', label: 'Entregas', field: 'entregas', align: 'right', sortable: true },
  { name: 'custoAbastecimento', label: 'Abastecimento', field: 'custoAbastecimento', align: 'right' },
  { name: 'pedagio', label: 'Pedágio', field: 'pedagio', align: 'right' },
  { name: 'custoMotorista', label: 'Motorista', field: 'custoMotorista', align: 'right' },
  { name: 'valorFrete', label: 'Frete', field: 'valorFrete', align: 'right', sortable: true },
  { name: 'freteMedioPorEntrega', label: 'Frete médio/entrega', field: 'freteMedioPorEntrega', align: 'right' },
  { name: 'valorVendido', label: 'Valor vendido', field: 'valorVendido', align: 'right' },
  { name: 'percentualSobreVendido', label: '% sobre vendido', field: 'percentualSobreVendido', align: 'right', sortable: true },
]);
</script>
