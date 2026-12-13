<template>
  <q-table
    flat
    bordered
    row-key="produtoId"
    :rows="relatorio.itens"
    :columns="colunas"
    :rows-per-page-options="[10, 25, 50]"
  >
    <template #body-cell-quantidadeVendida="props">
      <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.quantidadeVendida) }}</q-td>
    </template>
    <template #body-cell-precoMedioPraticado="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.precoMedioPraticado) }}</q-td>
    </template>
    <template #body-cell-precoTabela="props">
      <q-td :props="props" class="text-metric">
        {{ formatarMoeda(props.row.precoTabela) }}
        <agro-badge
          v-if="props.row.origemPrecoTabela === 'CadastroProduto'"
          label="Cadastro"
          variant="default"
        />
      </q-td>
    </template>
    <template #body-cell-descontoMedioPercentual="props">
      <q-td :props="props" class="text-metric">{{ textoMargem(props.row.descontoMedioPercentual) }}</q-td>
    </template>
    <template #body-cell-custoReposicao="props">
      <q-td :props="props" class="text-metric">{{ moeda(props.row.custoReposicao) }}</q-td>
    </template>
    <template #body-cell-custoMedioPonderado="props">
      <q-td :props="props" class="text-metric">{{ moeda(props.row.custoMedioPonderado) }}</q-td>
    </template>
    <template #body-cell-margemSobreReposicaoPercentual="props">
      <q-td :props="props" class="text-metric">
        {{ textoMargem(props.row.margemSobreReposicaoPercentual) }}
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import type { QTableColumn } from 'quasar';
import type {
  PrecoMedioMargemDto,
  PrecoMedioMargemItemDto,
} from 'types/dtos/relatorios/margem.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { textoMargem } from 'utils/relatorios/margemParams';
import { computed } from 'vue';

const props = defineProps<{ relatorio: PrecoMedioMargemDto }>();

const colunas = computed<QTableColumn<PrecoMedioMargemItemDto>[]>(() => {
  const base: QTableColumn<PrecoMedioMargemItemDto>[] = [
    { name: 'descricao', label: 'Produto', field: 'descricao', align: 'left' },
    { name: 'quantidadeVendida', label: 'Qtd. vendida', field: 'quantidadeVendida', align: 'right' },
    { name: 'precoMedioPraticado', label: 'Preço médio', field: 'precoMedioPraticado', align: 'right' },
    { name: 'precoTabela', label: 'Preço de tabela', field: 'precoTabela', align: 'right' },
    { name: 'descontoMedioPercentual', label: 'Desconto %', field: 'descontoMedioPercentual', align: 'right' },
    { name: 'custoReposicao', label: 'Custo reposição', field: 'custoReposicao', align: 'right' },
    { name: 'custoMedioPonderado', label: 'CMP', field: 'custoMedioPonderado', align: 'right' },
    {
      name: 'margemSobreReposicaoPercentual',
      label: 'Margem s/ reposição',
      field: 'margemSobreReposicaoPercentual',
      align: 'right',
    },
  ];
  return props.relatorio.verCustos
    ? base
    : base.filter(
        (c) => !['custoReposicao', 'custoMedioPonderado', 'margemSobreReposicaoPercentual'].includes(c.name),
      );
});

function moeda(valor: number | null): string {
  return valor == null ? '—' : formatarMoeda(valor);
}
</script>
