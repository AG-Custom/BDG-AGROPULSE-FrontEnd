<template>
  <q-table
    flat
    bordered
    row-key="chave"
    hide-pagination
    :rows="linhas"
    :columns="colunas"
    :pagination="{ rowsPerPage: 0 }"
  >
    <template #body-cell-quantidade="props">
      <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.quantidade) }}</q-td>
    </template>
    <template #body-cell-conferido="props">
      <q-td :props="props">
        <q-input
          v-if="props.row.primeiroDoProduto"
          :model-value="conferidos[props.row.produtoId] ?? ''"
          outlined
          dense
          type="number"
          min="0"
          step="0.0001"
          class="conferido"
          :error="divergente(props.row.produtoId)"
          @update:model-value="emit('update:conferidos', { ...conferidos, [props.row.produtoId]: String($event ?? '') })"
        />
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import type { RomaneioItemDto } from 'types/dtos/expedicao.dto';
import { formatarData, formatarDecimal } from 'utils/formatters';
import { computed } from 'vue';

interface LinhaRomaneio {
  chave: string;
  produtoId: string;
  produto: string;
  unidade: string;
  lote: string;
  validade: string;
  quantidade: number;
  totalProduto: number;
  primeiroDoProduto: boolean;
}

const props = defineProps<{
  itens: RomaneioItemDto[];
  conferindo: boolean;
  conferidos: Record<string, string>;
}>();

const emit = defineEmits<{
  'update:conferidos': [valor: Record<string, string>];
}>();

const linhas = computed<LinhaRomaneio[]>(() =>
  props.itens.flatMap((item) => {
    const lotes = item.lotes.length > 0 ? item.lotes : [{ loteId: null, numeroLote: null, dataValidade: null, quantidade: item.quantidade }];
    return lotes.map((lote, indice) => ({
      chave: `${item.produtoId}-${lote.loteId ?? indice}`,
      produtoId: item.produtoId,
      produto: `${item.produtoCodigo} — ${item.produtoDescricao}`,
      unidade: item.unidade ?? '',
      lote: lote.numeroLote ?? '—',
      validade: lote.dataValidade ? formatarData(lote.dataValidade) : '—',
      quantidade: lote.quantidade,
      totalProduto: item.quantidade,
      primeiroDoProduto: indice === 0,
    }));
  }),
);

const colunas = computed<QTableColumn<LinhaRomaneio>[]>(() => [
  { name: 'produto', label: 'Produto', field: 'produto', align: 'left' },
  { name: 'unidade', label: 'Un.', field: 'unidade', align: 'left' },
  { name: 'lote', label: 'Lote', field: 'lote', align: 'left' },
  { name: 'validade', label: 'Validade', field: 'validade', align: 'left' },
  { name: 'quantidade', label: 'Qtd.', field: 'quantidade', align: 'right' },
  ...(props.conferindo ? [{ name: 'conferido', label: 'Conferido (total do produto)', field: 'produtoId', align: 'right' } as QTableColumn<LinhaRomaneio>] : []),
]);

function divergente(produtoId: string): boolean {
  const valor = props.conferidos[produtoId];
  if (valor === undefined || valor === '') return false;
  const total = props.itens.find((i) => i.produtoId === produtoId)?.quantidade ?? 0;
  return Number(valor) !== total;
}
</script>

<style scoped>
.conferido {
  max-width: 140px;
  margin-left: auto;
}
</style>
