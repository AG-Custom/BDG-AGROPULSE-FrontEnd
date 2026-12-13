<template>
  <q-table
    flat
    bordered
    row-key="clienteId"
    :rows="itens"
    :columns="colunas"
    :loading="carregando"
    :rows-per-page-options="[10, 25, 50]"
  >
    <template #body-cell-nivel="props">
      <q-td :props="props">
        <agro-badge
          :label="ROTULO_NIVEL_RISCO[props.row.nivel as NivelRiscoCliente]"
          :variant="VARIANTE_NIVEL_RISCO[props.row.nivel as NivelRiscoCliente]"
        />
      </q-td>
    </template>
    <template #body-cell-ultimaCompra="props">
      <q-td :props="props">
        {{ formatarData(props.row.ultimaCompra) }} · {{ props.row.diasSemCompra }} d
      </q-td>
    </template>
    <template #body-cell-valorJanelaAtual="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valorJanelaAtual) }}</q-td>
    </template>
    <template #body-cell-valorJanelaAnterior="props">
      <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valorJanelaAnterior) }}</q-td>
    </template>
    <template #body-cell-variacaoPercentual="props">
      <q-td :props="props" class="text-metric">{{ formatarVariacao(props.row.variacaoPercentual) }}</q-td>
    </template>
    <template #body-cell-ultimaVisita="props">
      <q-td :props="props">
        <template v-if="props.row.ultimaVisita">
          {{ formatarData(props.row.ultimaVisita) }} · {{ props.row.diasSemVisita }} d
        </template>
        <template v-else>Nunca visitado</template>
      </q-td>
    </template>
    <template #body-cell-motivos="props">
      <q-td :props="props">
        <div class="motivos">
          <agro-badge
            v-for="motivo in props.row.motivos as MotivoRiscoCliente[]"
            :key="motivo"
            :label="ROTULO_MOTIVO_RISCO[motivo]"
            variant="info"
          />
        </div>
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import type { QTableColumn } from 'quasar';
import type {
  ClienteRiscoDto,
  MotivoRiscoCliente,
  NivelRiscoCliente,
} from 'types/dtos/relatorios/clientes.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import {
  formatarVariacao,
  ROTULO_MOTIVO_RISCO,
  ROTULO_NIVEL_RISCO,
  VARIANTE_NIVEL_RISCO,
} from 'utils/relatorios/clientesRisco';

defineProps<{ itens: ClienteRiscoDto[]; carregando: boolean }>();

const colunas: QTableColumn<ClienteRiscoDto>[] = [
  { name: 'nivel', label: 'Risco', field: 'nivel', align: 'left' },
  { name: 'clienteNome', label: 'Cliente', field: 'clienteNome', align: 'left' },
  { name: 'vendedorNome', label: 'Vendedor', field: (c) => c.vendedorNome ?? '—', align: 'left' },
  { name: 'ultimaCompra', label: 'Última compra', field: 'ultimaCompra', align: 'left' },
  { name: 'valorJanelaAtual', label: 'Janela atual', field: 'valorJanelaAtual', align: 'right' },
  { name: 'valorJanelaAnterior', label: 'Janela anterior', field: 'valorJanelaAnterior', align: 'right' },
  { name: 'variacaoPercentual', label: 'Variação', field: 'variacaoPercentual', align: 'right' },
  { name: 'ultimaVisita', label: 'Última visita', field: 'ultimaVisita', align: 'left' },
  { name: 'motivos', label: 'Motivos', field: 'motivos', align: 'left' },
];
</script>

<style scoped>
.motivos {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-1);
}
</style>
