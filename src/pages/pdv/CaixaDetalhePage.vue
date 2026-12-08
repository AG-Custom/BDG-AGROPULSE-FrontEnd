<template>
  <q-page class="agro-page">
    <app-page-header titulo="Caixa do PDV" :subtitulo="subtitulo">
      <agro-btn flat icon="arrow_back" label="Caixas" descricao="Voltar ao histórico" :to="{ name: 'pdv-caixas' }" />
    </app-page-header>

    <section class="agro-section">
      <agro-form-skeleton v-if="carregando && !caixa" />
      <template v-else-if="caixa">
        <div class="caixa-detalhe__metricas">
          <metric-tile label="Saldo inicial" :value="formatarMoeda(caixa.sessao.saldoInicial)" icon="savings" />
          <metric-tile label="Suprimentos" :value="formatarMoeda(caixa.suprimentos)" icon="add_circle" />
          <metric-tile label="Sangrias" :value="formatarMoeda(caixa.sangrias)" icon="remove_circle" />
          <metric-tile label="Vendas em dinheiro" :value="formatarMoeda(caixa.vendasDinheiro)" icon="payments" />
          <metric-tile label="Dinheiro esperado" :value="formatarMoeda(caixa.saldoDinheiroEsperado)" icon="account_balance_wallet" accent />
          <metric-tile
            v-if="caixa.sessao.saldoInformado !== null"
            label="Contado no fechamento"
            :value="formatarMoeda(caixa.sessao.saldoInformado)"
            :trend="caixa.sessao.diferenca ? `Diferença ${formatarMoeda(caixa.sessao.diferenca)}` : 'Sem diferença'"
            icon="fact_check"
          />
        </div>

        <agro-card class="caixa-detalhe__bloco">
          <h3 class="caixa-detalhe__titulo">Vendas por forma de pagamento</h3>
          <p v-if="caixa.vendasPorForma.length === 0" class="caixa-detalhe__vazio">Nenhuma venda neste caixa.</p>
          <div v-for="forma in caixa.vendasPorForma" :key="forma.formaPagamento ?? 'prazo'" class="caixa-detalhe__linha">
            <span>{{ rotuloFormaCaixa(forma.formaPagamento) }}</span>
            <span class="text-metric">{{ formatarMoeda(forma.valor) }}</span>
          </div>
          <div class="caixa-detalhe__linha caixa-detalhe__linha--total">
            <span>Total ({{ caixa.quantidadeVendas }} vendas)</span>
            <span class="text-metric">{{ formatarMoeda(caixa.totalVendas) }}</span>
          </div>
          <p v-if="caixa.sessao.observacaoFechamento" class="caixa-detalhe__obs">
            Observação do fechamento: {{ caixa.sessao.observacaoFechamento }}
          </p>
        </agro-card>

        <agro-card class="caixa-detalhe__bloco">
          <h3 class="caixa-detalhe__titulo">Movimentos</h3>
          <q-table flat bordered row-key="id" :rows="caixa.movimentos" :columns="colunas" :rows-per-page-options="[25, 50, 100]">
            <template #body-cell-pdvVendaId="props">
              <q-td :props="props">
                <router-link v-if="props.row.pdvVendaId" :to="{ name: 'pdv-venda-detalhe', params: { id: props.row.pdvVendaId } }">
                  Ver venda
                </router-link>
                <span v-else>—</span>
              </q-td>
            </template>
          </q-table>
        </agro-card>
      </template>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useCaixaPdv } from 'composables/useCaixaPdv';
import type { QTableColumn } from 'quasar';
import type { MovimentoCaixaDto } from 'types/dtos/caixa-pdv.dto';
import { movimentoCaixaReduzSaldo, rotuloFormaCaixa, rotuloTipoMovimentoCaixa } from 'utils/caixa-pdv.helpers';
import { formatarDataHora, formatarMoeda } from 'utils/formatters';
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const { caixa, carregando, obterSessao } = useCaixaPdv();

const subtitulo = computed(() => {
  if (!caixa.value) return 'Carregando...';
  const { abertaEm, fechadaEm } = caixa.value.sessao;
  return fechadaEm
    ? `Aberto em ${formatarDataHora(abertaEm)} · fechado em ${formatarDataHora(fechadaEm)}`
    : `Aberto em ${formatarDataHora(abertaEm)} · ainda aberto`;
});

const colunas: QTableColumn<MovimentoCaixaDto>[] = [
  { name: 'createdAt', label: 'Data', field: 'createdAt', align: 'left', format: formatarDataHora },
  { name: 'tipo', label: 'Tipo', field: 'tipo', align: 'left', format: rotuloTipoMovimentoCaixa },
  { name: 'formaPagamento', label: 'Forma', field: 'formaPagamento', align: 'left', format: rotuloFormaCaixa },
  {
    name: 'valor',
    label: 'Valor',
    field: (row) => (movimentoCaixaReduzSaldo(row.tipo) ? -row.valor : row.valor),
    align: 'right',
    format: formatarMoeda,
  },
  { name: 'motivo', label: 'Motivo', field: 'motivo', align: 'left', format: (v: string | null) => v ?? '—' },
  { name: 'pdvVendaId', label: 'Venda', field: 'pdvVendaId', align: 'left' },
];

onMounted(() => {
  void obterSessao(route.params.id as string);
});
</script>

<style scoped>
.caixa-detalhe__metricas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--spacing-3);
}
.caixa-detalhe__bloco {
  margin-top: var(--spacing-4);
}
.caixa-detalhe__titulo {
  margin: 0 0 var(--spacing-3);
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.caixa-detalhe__vazio,
.caixa-detalhe__obs {
  color: var(--color-text-secondary);
}
.caixa-detalhe__linha {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-2) 0;
  border-bottom: 1px solid var(--color-border-default);
}
.caixa-detalhe__linha--total {
  font-weight: var(--font-weight-semibold);
  border-bottom: none;
}
</style>
