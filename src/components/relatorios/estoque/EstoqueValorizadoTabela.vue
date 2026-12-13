<template>
  <q-table
    flat
    bordered
    :row-key="chaveLinha"
    :rows="relatorio.itens"
    :columns="colunas"
    :rows-per-page-options="[10, 25, 50]"
  >
    <template #body-cell-saldo="props">
      <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.saldo, 4) }}</q-td>
    </template>
    <template #body-cell-cmp="props">
      <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.cmp) }}</q-td>
    </template>
    <template #body-cell-valorCmp="props">
      <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.valorCmp) }}</q-td>
    </template>
    <template #body-cell-custoReposicao="props">
      <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.custoReposicao) }}</q-td>
    </template>
    <template #body-cell-valorReposicao="props">
      <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.valorReposicao) }}</q-td>
    </template>
    <template #body-cell-custoLote="props">
      <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.custoLote) }}</q-td>
    </template>
    <template #body-cell-precoVenda="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.precoVenda) }}</q-td>
    </template>
    <template #body-cell-valorPrecoVenda="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valorPrecoVenda) }}</q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import type {
  EstoqueValorizadoDto,
  EstoqueValorizadoItemDto,
} from 'types/dtos/relatorios/estoque.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { moedaOuTraco } from 'utils/relatorios/estoque';
import { computed } from 'vue';

const props = defineProps<{ relatorio: EstoqueValorizadoDto }>();

type Coluna = QTableColumn<EstoqueValorizadoItemDto>;

const colunas = computed<Coluna[]>(() => {
  const { verCustos, porLote } = props.relatorio;
  const base: Coluna[] = [
    { name: 'produtoCodigo', label: 'Código', field: 'produtoCodigo', align: 'left', sortable: true },
    { name: 'produtoDescricao', label: 'Produto', field: 'produtoDescricao', align: 'left', sortable: true },
    { name: 'categoriaNome', label: 'Categoria', field: 'categoriaNome', align: 'left' },
    { name: 'galpaoNome', label: 'Galpão', field: 'galpaoNome', align: 'left' },
  ];
  if (porLote) {
    base.push({ name: 'numeroLote', label: 'Lote', field: 'numeroLote', align: 'left' });
  }
  base.push({ name: 'saldo', label: 'Saldo', field: 'saldo', align: 'right', sortable: true });
  if (verCustos) {
    base.push(
      { name: 'cmp', label: 'CMP', field: 'cmp', align: 'right' },
      { name: 'valorCmp', label: 'Valor a CMP', field: 'valorCmp', align: 'right', sortable: true },
      { name: 'custoReposicao', label: 'Custo reposição', field: 'custoReposicao', align: 'right' },
      { name: 'valorReposicao', label: 'Valor reposição', field: 'valorReposicao', align: 'right', sortable: true },
    );
    if (porLote) {
      base.push({ name: 'custoLote', label: 'Custo do lote', field: 'custoLote', align: 'right' });
    }
  }
  base.push(
    { name: 'precoVenda', label: 'Preço venda', field: 'precoVenda', align: 'right' },
    { name: 'valorPrecoVenda', label: 'Valor a preço venda', field: 'valorPrecoVenda', align: 'right', sortable: true },
  );
  return base;
});

function chaveLinha(item: EstoqueValorizadoItemDto): string {
  return `${item.produtoId}:${item.loteId ?? ''}`;
}
</script>
