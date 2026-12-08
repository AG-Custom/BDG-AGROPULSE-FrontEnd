<template>
  <q-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)">
    <q-card class="dialog">
      <q-card-section>
        <h4 class="titulo">Histórico de baixas</h4>
      </q-card-section>
      <q-card-section>
        <agro-table-skeleton v-if="carregando && baixas.length === 0" :colunas="6" />
        <empty-state
          v-else-if="baixas.length === 0"
          titulo="Nenhuma baixa registrada"
          descricao="As baixas deste título aparecem aqui, inclusive as estornadas."
          icon="history"
        />
        <q-table v-else flat bordered row-key="id" :rows="baixas" :columns="colunas" hide-pagination :rows-per-page-options="[0]">
          <template #body-cell-dataPagamento="props">
            <q-td :props="props">{{ formatarData(props.row.dataPagamento) }}</q-td>
          </template>
          <template #body-cell-valor="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valor) }}</q-td>
          </template>
          <template #body-cell-encargos="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.juros + props.row.multa) }}</q-td>
          </template>
          <template #body-cell-desconto="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.desconto) }}</q-td>
          </template>
          <template #body-cell-situacao="props">
            <q-td :props="props">
              <agro-badge
                :label="props.row.estornada ? 'Estornada' : 'Ativa'"
                :variant="props.row.estornada ? 'error' : 'success'"
              />
              <div v-if="props.row.motivoEstorno" class="motivo">{{ props.row.motivoEstorno }}</div>
            </q-td>
          </template>
        </q-table>
        <div class="agro-form-actions">
          <agro-btn flat label="Fechar" descricao="Fechar histórico" @click="$emit('update:modelValue', false)" />
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useBaixasTitulo, type TipoTitulo } from 'composables/useBaixasTitulo';
import type { QTableColumn } from 'quasar';
import type { BaixaTituloDto } from 'types/dtos/financeiro.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { watch } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  tipo: TipoTitulo;
  tituloId: string | null;
}>();

defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { baixas, carregando, carregarHistorico } = useBaixasTitulo();

const colunas: QTableColumn<BaixaTituloDto>[] = [
  { name: 'dataPagamento', label: 'Data', field: 'dataPagamento', align: 'left' },
  { name: 'formaPagamento', label: 'Forma', field: (r) => r.formaPagamento ?? '—', align: 'left' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
  { name: 'encargos', label: 'Juros + multa', field: 'juros', align: 'right' },
  { name: 'desconto', label: 'Desconto', field: 'desconto', align: 'right' },
  { name: 'situacao', label: 'Situação', field: 'estornada', align: 'left' },
];

watch(
  () => props.modelValue,
  (aberto) => {
    if (aberto && props.tituloId) void carregarHistorico(props.tipo, props.tituloId);
  },
);
</script>

<style scoped>
.dialog {
  min-width: min(760px, 96vw);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.motivo {
  margin-top: var(--spacing-1);
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}
</style>
