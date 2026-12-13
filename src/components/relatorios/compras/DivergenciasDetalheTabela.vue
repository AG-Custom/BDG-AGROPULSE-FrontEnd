<template>
  <q-table
    flat
    bordered
    row-key="divergenciaId"
    title="Detalhe por recebimento"
    :rows="itens"
    :columns="colunas"
    :rows-per-page-options="[10, 25, 50]"
  />
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import type { DivergenciaDetalheDto } from 'types/dtos/relatorios/compras.dto';
import { formatarData, formatarDecimal } from 'utils/formatters';
import { formatarValorOpcional } from 'utils/relatorios/compras';
import { computed } from 'vue';

const props = defineProps<{ itens: DivergenciaDetalheDto[]; verCustos: boolean }>();

const colunas = computed<QTableColumn<DivergenciaDetalheDto>[]>(() => [
  { name: 'dataRegistro', label: 'Data', field: (d) => formatarData(d.dataRegistro), align: 'left' },
  { name: 'fornecedorNome', label: 'Fornecedor', field: 'fornecedorNome', align: 'left' },
  { name: 'numeroNota', label: 'Nota', field: (d) => d.numeroNota ?? '—', align: 'left' },
  { name: 'tipo', label: 'Tipo', field: 'tipo', align: 'left' },
  { name: 'produtoDescricao', label: 'Produto', field: (d) => d.produtoDescricao ?? '—', align: 'left' },
  {
    name: 'quantidadeEsperada',
    label: 'Esperada',
    field: (d) => (d.quantidadeEsperada === null ? '—' : formatarDecimal(d.quantidadeEsperada, 4)),
    align: 'right',
  },
  {
    name: 'quantidadeInformada',
    label: 'Informada',
    field: (d) => (d.quantidadeInformada === null ? '—' : formatarDecimal(d.quantidadeInformada, 4)),
    align: 'right',
  },
  ...(props.verCustos
    ? [
        {
          name: 'valorEnvolvido',
          label: 'Valor envolvido',
          field: (d: DivergenciaDetalheDto) => formatarValorOpcional(d.valorEnvolvido, 2, 'R$ '),
          align: 'right' as const,
        },
      ]
    : []),
  { name: 'descricao', label: 'Descrição', field: 'descricao', align: 'left' },
]);
</script>
