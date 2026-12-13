<template>
  <q-table
    flat
    dense
    row-key="produtoId"
    :rows="divergencias"
    :columns="colunas"
    :rows-per-page-options="[0]"
    hide-pagination
  >
    <template #body-cell-quantidadeSistema="props">
      <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.quantidadeSistema, 4) }}</q-td>
    </template>
    <template #body-cell-quantidadeContada="props">
      <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.quantidadeContada, 4) }}</q-td>
    </template>
    <template #body-cell-diferenca="props">
      <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.diferenca, 4) }}</q-td>
    </template>
    <template #body-cell-valorDivergencia="props">
      <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.valorDivergencia) }}</q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import type { InventarioDivergenciaItemDto } from 'types/dtos/relatorios/estoque.dto';
import { formatarDecimal } from 'utils/formatters';
import { moedaOuTraco } from 'utils/relatorios/estoque';
import { computed } from 'vue';

const props = defineProps<{
  divergencias: InventarioDivergenciaItemDto[];
  verCustos: boolean;
}>();

const colunas = computed<QTableColumn<InventarioDivergenciaItemDto>[]>(() => {
  const base: QTableColumn<InventarioDivergenciaItemDto>[] = [
    { name: 'produtoDescricao', label: 'Produto', field: 'produtoDescricao', align: 'left' },
    { name: 'numeroLote', label: 'Lote', field: 'numeroLote', align: 'left' },
    { name: 'quantidadeSistema', label: 'Sistema', field: 'quantidadeSistema', align: 'right' },
    { name: 'quantidadeContada', label: 'Contada', field: 'quantidadeContada', align: 'right' },
    { name: 'diferenca', label: 'Diferença', field: 'diferenca', align: 'right' },
  ];
  if (props.verCustos) {
    base.push({ name: 'valorDivergencia', label: 'Valor', field: 'valorDivergencia', align: 'right' });
  }
  return base;
});
</script>
