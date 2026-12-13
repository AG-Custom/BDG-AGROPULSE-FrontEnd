<template>
  <div>
    <div class="resumo-metricas">
      <metric-tile label="Planejadas" icon="event" :value="dados.total.planejadas" />
      <metric-tile label="Realizadas" icon="task_alt" :value="dados.total.realizadas" />
      <metric-tile
        label="% de realização"
        icon="percent"
        accent
        :value="`${formatarDecimal(dados.total.percentualRealizacao)}%`"
      />
      <metric-tile label="Atrasadas" icon="event_busy" :value="dados.total.atrasadas" />
    </div>

    <q-table
      flat
      bordered
      row-key="vendedorUsuarioId"
      :rows="dados.vendedores"
      :columns="colunas"
      :rows-per-page-options="[10, 25, 50]"
    >
      <template #body-cell-vendedorNome="props">
        <q-td :props="props">{{ props.row.vendedorNome ?? '—' }}</q-td>
      </template>
      <template #body-cell-percentualRealizacao="props">
        <q-td :props="props" class="text-metric">
          {{ formatarDecimal(props.row.percentualRealizacao) }}%
        </q-td>
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import MetricTile from 'components/ui/MetricTile.vue';
import type { QTableColumn } from 'quasar';
import type {
  VisitasPlanejadasRealizadasDto,
  VisitasVendedorDto,
} from 'types/dtos/relatorios/clientes.dto';
import { formatarDecimal } from 'utils/formatters';

defineProps<{ dados: VisitasPlanejadasRealizadasDto }>();

const colunas: QTableColumn<VisitasVendedorDto>[] = [
  { name: 'vendedorNome', label: 'Vendedor / RTV', field: 'vendedorNome', align: 'left' },
  { name: 'planejadas', label: 'Planejadas', field: 'planejadas', align: 'right' },
  { name: 'realizadas', label: 'Realizadas', field: 'realizadas', align: 'right' },
  { name: 'agendadas', label: 'Em aberto', field: 'agendadas', align: 'right' },
  { name: 'canceladas', label: 'Canceladas', field: 'canceladas', align: 'right' },
  { name: 'atrasadas', label: 'Atrasadas', field: 'atrasadas', align: 'right' },
  { name: 'percentualRealizacao', label: '% realização', field: 'percentualRealizacao', align: 'right' },
];
</script>

<style scoped>
.resumo-metricas {
  display: grid;
  gap: var(--spacing-3);
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  margin-bottom: var(--spacing-4);
}
</style>
