<template>
  <q-table
    flat
    bordered
    dense
    row-key="chave"
    :title="titulo"
    :rows="itens"
    :columns="colunas"
    :rows-per-page-options="[5, 10, 25]"
  />
</template>

<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import type { DivergenciaAgrupadaDto } from 'types/dtos/relatorios/compras.dto';
import { formatarValorOpcional } from 'utils/relatorios/compras';
import { computed } from 'vue';

const props = defineProps<{
  titulo: string;
  rotuloPrimeiraColuna: string;
  itens: DivergenciaAgrupadaDto[];
  verCustos: boolean;
}>();

const colunas = computed<QTableColumn<DivergenciaAgrupadaDto>[]>(() => [
  { name: 'rotulo', label: props.rotuloPrimeiraColuna, field: 'rotulo', align: 'left' },
  { name: 'ocorrencias', label: 'Ocorrências', field: 'ocorrencias', align: 'right' },
  { name: 'recebimentos', label: 'Recebimentos', field: 'recebimentos', align: 'right' },
  ...(props.verCustos
    ? [
        {
          name: 'valorEnvolvido',
          label: 'Valor envolvido',
          field: (d: DivergenciaAgrupadaDto) => formatarValorOpcional(d.valorEnvolvido, 2, 'R$ '),
          align: 'right' as const,
        },
      ]
    : []),
]);
</script>
