<template>
  <q-table
    flat
    bordered
    row-key="chave"
    :rows="linhas"
    :columns="colunas"
    hide-pagination
    :rows-per-page-options="[0]"
  >
    <template #body-cell-rotulo="props">
      <q-td :props="props">
        {{ props.row.rotulo }}
        <agro-badge v-if="props.row.compensacao" label="Sem caixa" variant="info" />
      </q-td>
    </template>
    <template #body-cell-quantidade="props">
      <q-td :props="props" class="text-metric">{{ props.row.quantidade }}</q-td>
    </template>
    <template v-for="campo in camposMoeda" :key="campo" #[`body-cell-${campo}`]="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row[campo]) }}</q-td>
    </template>
    <template #body-cell-percentual="props">
      <q-td :props="props" class="text-metric">{{ formatarPercentual(props.row.percentual) }}</q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import type { QTableColumn } from 'quasar';
import type { RecebimentoFormaDto } from 'types/dtos/relatorios/financeiro.dto';
import { formatarMoeda } from 'utils/formatters';
import { formatarPercentual } from 'utils/relatorios/financeiroFormatos';

defineProps<{ linhas: RecebimentoFormaDto[] }>();

const camposMoeda = ['valor', 'juros', 'multa', 'desconto'] as const;

const colunas: QTableColumn<RecebimentoFormaDto>[] = [
  { name: 'rotulo', label: 'Forma', field: 'rotulo', align: 'left' },
  { name: 'quantidade', label: 'Baixas', field: 'quantidade', align: 'right' },
  { name: 'valor', label: 'Valor recebido', field: 'valor', align: 'right' },
  { name: 'juros', label: 'Juros', field: 'juros', align: 'right' },
  { name: 'multa', label: 'Multa', field: 'multa', align: 'right' },
  { name: 'desconto', label: 'Descontos', field: 'desconto', align: 'right' },
  { name: 'percentual', label: '% do total', field: 'percentual', align: 'right' },
];
</script>
