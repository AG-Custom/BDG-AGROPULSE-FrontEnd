<template>
  <agro-card>
    <template #header>
      <div class="previa-parcelas__cabecalho">
        <h3 class="previa-parcelas__titulo">Prévia das parcelas</h3>
        <span v-if="previa" class="previa-parcelas__hint">
          Se faturado hoje ({{ formatarData(previa.dataBase) }})
        </span>
      </div>
    </template>

    <agro-table-skeleton v-if="carregando && !previa" :colunas="3" />

    <empty-state
      v-else-if="!previa"
      titulo="Sem prévia"
      :descricao="mensagemVazia"
      icon="calendar_month"
    />

    <template v-else>
      <div class="previa-parcelas__resumo">
        <span class="text-metric">{{ resumo }}</span>
        <span>Total {{ formatarMoeda(previa.valorTotal) }}</span>
      </div>
      <p v-if="previa.acrescimo > 0" class="previa-parcelas__hint">
        Inclui {{ formatarMoeda(previa.acrescimo) }} de juros da forma de pagamento
        sobre {{ formatarMoeda(previa.valorPedido) }}.
      </p>

      <q-table
        flat
        bordered
        dense
        row-key="numero"
        hide-pagination
        :rows="previa.parcelas"
        :columns="colunas"
        :loading="carregando"
        :pagination="{ rowsPerPage: 0 }"
      >
        <template #body-cell-numero="props">
          <q-td :props="props">{{ props.row.numero }}/{{ previa.parcelas.length }}</q-td>
        </template>
        <template #body-cell-vencimento="props">
          <q-td :props="props">{{ formatarData(props.row.vencimento) }}</q-td>
        </template>
        <template #body-cell-valor="props">
          <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valor) }}</q-td>
        </template>
      </q-table>
    </template>
  </agro-card>
</template>

<script setup lang="ts">
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import type { QTableColumn } from 'quasar';
import type { ParcelaPreviaDto, PreviaParcelasPedidoVendaDto } from 'types/dtos/pedido-venda.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    previa: PreviaParcelasPedidoVendaDto | null;
    carregando: boolean;
    mensagemVazia?: string;
  }>(),
  { mensagemVazia: 'Não foi possível calcular as parcelas.' },
);

const resumo = computed(() => {
  const parcelas = props.previa?.parcelas ?? [];
  if (parcelas.length === 0) {
    return '';
  }

  const primeira = parcelas[0]!;
  const ultima = parcelas[parcelas.length - 1]!;
  if (parcelas.length === 1) {
    return `1x de ${formatarMoeda(primeira.valor)}`;
  }

  return primeira.valor === ultima.valor
    ? `${parcelas.length}x de ${formatarMoeda(primeira.valor)}`
    : `${parcelas.length - 1}x de ${formatarMoeda(primeira.valor)} + 1x de ${formatarMoeda(ultima.valor)}`;
});

const colunas: QTableColumn<ParcelaPreviaDto>[] = [
  { name: 'numero', label: 'Parcela', field: 'numero', align: 'left' },
  { name: 'vencimento', label: 'Vencimento', field: 'vencimento', align: 'left' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
];
</script>

<style scoped>
.previa-parcelas__cabecalho {
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  justify-content: space-between;
}

.previa-parcelas__titulo {
  color: var(--color-text-primary);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  margin: 0;
}

.previa-parcelas__hint {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  margin: 0 0 var(--spacing-3);
}

.previa-parcelas__resumo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-4);
  justify-content: space-between;
  margin-bottom: var(--spacing-2);
}
</style>
