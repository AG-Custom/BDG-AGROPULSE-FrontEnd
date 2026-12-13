<template>
  <q-table
    flat
    bordered
    row-key="chave"
    :rows="relatorio.itens"
    :columns="colunas"
    :rows-per-page-options="[10, 25, 50]"
  >
    <template #body-cell-quantidade="props">
      <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.quantidade) }}</q-td>
    </template>
    <template #body-cell-receita="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.receita) }}</q-td>
    </template>
    <template #body-cell-custo="props">
      <q-td :props="props" class="text-metric">{{ moeda(props.row.custo) }}</q-td>
    </template>
    <template #body-cell-lucro="props">
      <q-td :props="props" class="text-metric">{{ moeda(props.row.lucro) }}</q-td>
    </template>
    <template #body-cell-margemPercentual="props">
      <q-td :props="props" class="text-metric">{{ textoMargem(props.row.margemPercentual) }}</q-td>
    </template>
    <template #body-cell-participacaoReceitaPercentual="props">
      <q-td :props="props" class="text-metric">
        {{ textoMargem(props.row.participacaoReceitaPercentual) }}
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import type {
  RentabilidadeMargemDto,
  RentabilidadeMargemItemDto,
} from 'types/dtos/relatorios/margem.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { rotuloDimensaoMargem } from 'utils/relatorios/margemOpcoes';
import { textoMargem } from 'utils/relatorios/margemParams';
import { computed } from 'vue';

const props = defineProps<{ relatorio: RentabilidadeMargemDto }>();

const colunas = computed<QTableColumn<RentabilidadeMargemItemDto>[]>(() => {
  const base: QTableColumn<RentabilidadeMargemItemDto>[] = [
    { name: 'nome', label: rotuloDimensaoMargem(props.relatorio.dimensao), field: 'nome', align: 'left' },
    { name: 'quantidade', label: 'Quantidade', field: 'quantidade', align: 'right' },
    { name: 'receita', label: 'Receita', field: 'receita', align: 'right' },
    { name: 'custo', label: 'CMV', field: 'custo', align: 'right' },
    { name: 'lucro', label: 'Lucro bruto', field: 'lucro', align: 'right' },
    { name: 'margemPercentual', label: 'Margem %', field: 'margemPercentual', align: 'right' },
    {
      name: 'participacaoReceitaPercentual',
      label: 'Part. %',
      field: 'participacaoReceitaPercentual',
      align: 'right',
    },
  ];
  return props.relatorio.verCustos
    ? base
    : base.filter((c) => !['custo', 'lucro', 'margemPercentual'].includes(c.name));
});

function moeda(valor: number | null): string {
  return valor == null ? '—' : formatarMoeda(valor);
}
</script>
