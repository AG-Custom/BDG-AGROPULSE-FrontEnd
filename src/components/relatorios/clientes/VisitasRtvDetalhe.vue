<template>
  <q-table
    flat
    bordered
    class="detalhe"
    row-key="id"
    title="Visitas do período"
    :rows="visitas"
    :columns="colunas"
    :rows-per-page-options="[10, 25, 50]"
  >
    <template #body-cell-dataVisita="props">
      <q-td :props="props">{{ formatarData(props.row.dataVisita) }}</q-td>
    </template>
    <template #body-cell-status="props">
      <q-td :props="props">
        <agro-badge :label="rotuloStatus(props.row)" :variant="varianteStatus(props.row)" />
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import type { QTableColumn } from 'quasar';
import type { VisitaDetalheDto } from 'types/dtos/relatorios/clientes.dto';
import { formatarData } from 'utils/formatters';

defineProps<{ visitas: VisitaDetalheDto[] }>();

const colunas: QTableColumn<VisitaDetalheDto>[] = [
  { name: 'dataVisita', label: 'Data', field: 'dataVisita', align: 'left' },
  { name: 'vendedorNome', label: 'Vendedor', field: (v) => v.vendedorNome ?? '—', align: 'left' },
  { name: 'clienteNome', label: 'Cliente', field: (v) => v.clienteNome ?? '—', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
];

function rotuloStatus(visita: VisitaDetalheDto): string {
  if (visita.atrasada) return `Atrasada (${visita.diasAtraso} d)`;
  return visita.status === 'Agendada' ? 'Agendada' : visita.status === 'Realizada' ? 'Realizada' : 'Cancelada';
}

function varianteStatus(visita: VisitaDetalheDto): 'success' | 'error' | 'info' | 'default' {
  if (visita.atrasada) return 'error';
  if (visita.status === 'Realizada') return 'success';
  return visita.status === 'Agendada' ? 'info' : 'default';
}
</script>

<style scoped>
.detalhe {
  margin-top: var(--spacing-4);
}
</style>
