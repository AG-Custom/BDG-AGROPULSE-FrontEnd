<template>
  <div class="painel">
    <div class="agro-filter-bar">
      <q-input
        v-model.number="diasSemSaida"
        outlined
        dense
        type="number"
        min="1"
        label="Dias sem saída"
        class="filtro"
      />
      <agro-btn
        color="primary"
        unelevated
        label="Atualizar"
        descricao="Carregar produtos parados"
        :loading="carregando"
        @click="atualizar"
      />
      <relatorio-export-buttons :loading="exportando" @exportar="exportarRelatorio" />
    </div>

    <agro-table-skeleton v-if="carregando && !relatorio" :colunas="7" />
    <empty-state
      v-else-if="!carregando && (!relatorio || relatorio.itens.length === 0)"
      titulo="Nenhum produto parado"
      descricao="Todos os produtos com saldo tiveram saída dentro do prazo informado."
      icon="inventory_2"
    />
    <template v-else-if="relatorio">
      <div class="metricas">
        <metric-tile label="Produtos parados" icon="pause_circle" :value="relatorio.itens.length" />
        <metric-tile
          v-if="relatorio.verCustos"
          label="Capital empatado"
          icon="account_balance_wallet"
          accent
          :value="moedaOuTraco(relatorio.totalCapitalEmpatado)"
        />
      </div>
      <q-table
        flat
        bordered
        row-key="produtoId"
        :rows="relatorio.itens"
        :columns="colunas"
        :rows-per-page-options="[10, 25, 50]"
      >
        <template #body-cell-ultimaSaida="props">
          <q-td :props="props">
            {{ props.row.nuncaSaiu ? 'Nunca saiu' : formatarData(props.row.ultimaSaida) }}
          </q-td>
        </template>
        <template #body-cell-saldo="props">
          <q-td :props="props" class="text-metric">{{ formatarDecimal(props.row.saldo, 4) }}</q-td>
        </template>
        <template #body-cell-cmp="props">
          <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.cmp) }}</q-td>
        </template>
        <template #body-cell-capitalEmpatado="props">
          <q-td :props="props" class="text-metric">{{ moedaOuTraco(props.row.capitalEmpatado) }}</q-td>
        </template>
        <template #body-cell-faixa="props">
          <q-td :props="props">
            <agro-badge
              :label="rotuloFaixaParado(props.row.faixa)"
              :variant="varianteFaixaParado(props.row.faixa)"
            />
          </q-td>
        </template>
      </q-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useRelatorioEstoqueParados } from 'composables/relatorios/useRelatorioEstoqueParados';
import type { ExportacaoFormatoValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type {
  ProdutoParadoItemDto,
  ProdutosParadosParams,
} from 'types/dtos/relatorios/estoque.dto';
import { formatarData, formatarDecimal } from 'utils/formatters';
import { moedaOuTraco, rotuloFaixaParado, varianteFaixaParado } from 'utils/relatorios/estoque';
import { computed, onMounted, ref } from 'vue';

const { relatorio, carregando, exportando, carregar, exportar } = useRelatorioEstoqueParados();

const diasSemSaida = ref<number | null>(90);

const colunas = computed<QTableColumn<ProdutoParadoItemDto>[]>(() => {
  const base: QTableColumn<ProdutoParadoItemDto>[] = [
    { name: 'produtoCodigo', label: 'Código', field: 'produtoCodigo', align: 'left' },
    { name: 'produtoDescricao', label: 'Produto', field: 'produtoDescricao', align: 'left', sortable: true },
    { name: 'ultimaSaida', label: 'Última saída', field: 'ultimaSaida', align: 'left' },
    { name: 'diasParado', label: 'Dias parado', field: 'diasParado', align: 'right', sortable: true },
    { name: 'faixa', label: 'Faixa', field: 'faixa', align: 'left' },
    { name: 'saldo', label: 'Saldo', field: 'saldo', align: 'right', sortable: true },
  ];
  if (relatorio.value?.verCustos) {
    base.push(
      { name: 'cmp', label: 'CMP', field: 'cmp', align: 'right' },
      { name: 'capitalEmpatado', label: 'Capital empatado', field: 'capitalEmpatado', align: 'right', sortable: true },
    );
  }
  return base;
});

function params(): ProdutosParadosParams {
  return { diasSemSaida: diasSemSaida.value && diasSemSaida.value > 0 ? diasSemSaida.value : undefined };
}

async function atualizar(): Promise<void> {
  await carregar(params());
}

async function exportarRelatorio(formato: ExportacaoFormatoValor): Promise<void> {
  await exportar(formato, params());
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.painel {
  padding-top: var(--spacing-4);
}
.filtro {
  min-width: 160px;
}
.metricas {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  margin-bottom: var(--spacing-5);
}
</style>
