<template>
  <agro-card>
    <h3 class="titulo">Comparativo</h3>
    <p v-if="podeEscolher" class="dica">
      Escolha a proposta vencedora de cada item. Depois, gere os pedidos: um rascunho por fornecedor vencedor.
    </p>
    <empty-state
      v-if="!comparativo || comparativo.itens.length === 0"
      titulo="Sem comparativo"
      descricao="Registre respostas para comparar propostas lado a lado."
      icon="compare"
    />
    <div v-else class="comparativo-lista">
      <div v-for="item in comparativo.itens" :key="item.itemCotacaoId">
        <div class="comparativo-item__titulo">
          {{ rotuloProduto(item.produtoId) }}
          <span class="text-metric"> — qtd {{ formatarDecimal(item.quantidade) }}</span>
        </div>
        <q-table
          flat
          bordered
          hide-pagination
          row-key="respostaId"
          :rows="item.propostas"
          :columns="colunas"
          :pagination="{ rowsPerPage: 0 }"
        >
          <template #body-cell-fornecedorId="props">
            <q-td :props="props">
              {{ rotuloFornecedor(props.row.fornecedorId) }}
              <agro-badge v-if="props.row.menorPreco" label="Menor preço" variant="info" class="q-ml-sm" />
            </q-td>
          </template>
          <template #body-cell-precoUnitario="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.precoUnitario) }}</q-td>
          </template>
          <template #body-cell-total="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.total) }}</q-td>
          </template>
          <template #body-cell-validadeProposta="props">
            <q-td :props="props">
              {{ props.row.validadeProposta ? formatarData(props.row.validadeProposta) : '—' }}
            </q-td>
          </template>
          <template #body-cell-vencedora="props">
            <q-td :props="props">
              <agro-badge v-if="props.row.vencedora && !podeEscolher" label="Vencedora" variant="success" />
              <agro-btn
                v-else-if="podeEscolher"
                dense
                :flat="!props.row.vencedora"
                :unelevated="props.row.vencedora"
                :color="props.row.vencedora ? 'positive' : 'primary'"
                :icon="props.row.vencedora ? 'emoji_events' : undefined"
                :label="props.row.vencedora ? 'Vencedora' : 'Escolher'"
                :descricao="props.row.vencedora ? 'Desmarcar vencedora deste item' : 'Escolher esta proposta como vencedora'"
                :disable="loading"
                @click="emit('escolher', { itemCotacaoId: item.itemCotacaoId, respostaId: props.row.vencedora ? null : props.row.respostaId })"
              />
            </q-td>
          </template>
        </q-table>
      </div>
    </div>
  </agro-card>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import type { QTableColumn } from 'quasar';
import type {
  ComparativoCotacaoDto,
  ComparativoCotacaoPropostaDto,
  DefinirVencedorCotacaoPayload,
} from 'types/dtos/compras.dto';
import { formatarData, formatarDecimal, formatarMoeda } from 'utils/formatters';

defineProps<{
  comparativo: ComparativoCotacaoDto | null;
  podeEscolher: boolean;
  loading?: boolean;
  rotuloProduto: (id: string) => string;
  rotuloFornecedor: (id: string) => string;
}>();

const emit = defineEmits<{
  escolher: [payload: DefinirVencedorCotacaoPayload];
}>();

const colunas: QTableColumn<ComparativoCotacaoPropostaDto>[] = [
  { name: 'fornecedorId', label: 'Fornecedor', field: 'fornecedorId', align: 'left' },
  { name: 'precoUnitario', label: 'Preço', field: 'precoUnitario', align: 'right' },
  { name: 'total', label: 'Total', field: 'total', align: 'right' },
  { name: 'prazoEntregaDias', label: 'Prazo (dias)', field: 'prazoEntregaDias', align: 'right' },
  { name: 'condicoesComerciais', label: 'Condições', field: 'condicoesComerciais', align: 'left' },
  { name: 'validadeProposta', label: 'Validade', field: 'validadeProposta', align: 'left' },
  { name: 'vencedora', label: 'Vencedora', field: 'vencedora', align: 'center' },
];
</script>

<style scoped>
.titulo {
  margin: 0 0 var(--spacing-3);
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.dica {
  color: var(--color-text-secondary);
  margin: 0 0 var(--spacing-3);
}
.comparativo-lista {
  display: grid;
  gap: var(--spacing-4);
}
.comparativo-item__titulo {
  margin-bottom: var(--spacing-2);
  font-weight: var(--font-weight-medium);
}
</style>
