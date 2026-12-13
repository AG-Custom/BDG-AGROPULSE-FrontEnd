<template>
  <div>
    <div class="resumo-metricas">
      <metric-tile label="Pedidos" icon="receipt_long" :value="dados.quantidadePedidos" />
      <metric-tile label="Clientes distintos" icon="groups" :value="dados.clientesDistintos" />
      <metric-tile label="Receita" icon="payments" accent :value="formatarMoeda(dados.receita)" />
      <metric-tile label="Ticket médio" icon="local_offer" :value="formatarMoeda(dados.ticketMedio)" />
      <metric-tile
        v-if="dados.verCustos && dados.margemPercentual !== null"
        label="Margem"
        icon="trending_up"
        :value="`${formatarDecimal(dados.margemPercentual)}%`"
      />
    </div>

    <div class="comparacao">
      <span class="text-secondary">
        Mesmos produtos de {{ formatarData(dados.anteriorDe) }} a {{ formatarData(dados.anteriorAte) }}:
      </span>
      <strong class="text-metric">{{ formatarMoeda(dados.receitaAnteriorMesmosProdutos) }}</strong>
      <agro-badge
        :label="formatarVariacao(dados.variacaoPercentual)"
        :variant="(dados.variacaoPercentual ?? 0) >= 0 ? 'success' : 'error'"
      />
    </div>

    <q-table
      flat
      bordered
      row-key="produtoId"
      title="Top produtos"
      :rows="dados.topProdutos"
      :columns="colunas"
      :rows-per-page-options="[10, 25]"
    >
      <template #body-cell-receita="props">
        <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.receita) }}</q-td>
      </template>
      <template #body-cell-quantidade="props">
        <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.quantidade) }}</q-td>
      </template>
      <template #body-cell-margemPercentual="props">
        <q-td :props="props" class="text-metric">
          {{ props.row.margemPercentual === null ? '—' : `${formatarDecimal(props.row.margemPercentual)}%` }}
        </q-td>
      </template>
    </q-table>
  </div>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import type { QTableColumn } from 'quasar';
import type { CampanhaProdutoDto, CampanhaTabelaPrecoDto } from 'types/dtos/relatorios/clientes.dto';
import { formatarData, formatarDecimal, formatarMoeda } from 'utils/formatters';
import { formatarVariacao } from 'utils/relatorios/clientesRisco';
import { computed } from 'vue';

const props = defineProps<{ dados: CampanhaTabelaPrecoDto }>();

const colunas = computed<QTableColumn<CampanhaProdutoDto>[]>(() => {
  const base: QTableColumn<CampanhaProdutoDto>[] = [
    { name: 'descricao', label: 'Produto', field: (p) => `${p.codigo ?? ''} ${p.descricao ?? ''}`.trim(), align: 'left' },
    { name: 'quantidade', label: 'Quantidade', field: 'quantidade', align: 'right' },
    { name: 'receita', label: 'Receita', field: 'receita', align: 'right' },
  ];
  if (props.dados.verCustos) {
    base.push({ name: 'margemPercentual', label: 'Margem', field: 'margemPercentual', align: 'right' });
  }
  return base;
});
</script>

<style scoped>
.resumo-metricas {
  display: grid;
  gap: var(--spacing-3);
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  margin-bottom: var(--spacing-4);
}
.comparacao {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-4);
}
</style>
