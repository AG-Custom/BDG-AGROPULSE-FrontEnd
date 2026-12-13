<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Painel"
      subtitulo="Indicadores gerenciais da sua operação."
    >
      <div class="dashboard-header-acoes">
        <q-input
          v-model="dias"
          outlined
          dense
          label="Dias"
          type="number"
          class="filtro-dias"
        />
        <agro-btn
          color="primary"
          unelevated
          icon="refresh"
          label="Atualizar"
          descricao="Atualizar painel"
          :loading="carregando"
          @click="atualizar"
        />
      </div>
    </app-page-header>

    <section class="agro-section">
      <dashboard-visitas-card v-if="podeVerVisitas" class="q-mb-md" />

      <empty-state
        v-if="!podeVerIndicadores && !podeVerVisitas"
        titulo="Painel indisponível para o seu perfil"
        descricao="Os indicadores gerenciais exigem acesso a Relatórios. Use o menu para acessar os seus módulos."
        icon="dashboard"
      />

      <template v-else-if="!podeVerIndicadores" />

      <agro-form-skeleton v-else-if="carregando && !kpis" :campos="6" />

      <template v-else-if="kpis">
        <dashboard-vencimentos-card
          v-if="kpis.verFinanceiro && kpis.vencimentosReceber && kpis.vencimentosPagar"
          class="q-mb-md"
          :receber="kpis.vencimentosReceber"
          :pagar="kpis.vencimentosPagar"
        />

        <div class="row q-col-gutter-md q-mb-md">
          <div v-for="tile in tiles" :key="tile.label" class="col-6 col-md-4 col-lg-2">
            <metric-tile
              :label="tile.label"
              :value="tile.value"
              :icon="tile.icon"
              :accent="tile.accent"
            />
          </div>
        </div>

        <div
          v-if="podeVerAprovacoes || podeVerPendentesEstoque"
          class="row q-col-gutter-md q-mb-md"
        >
          <div v-if="podeVerAprovacoes" class="col-12 col-md-6 col-lg-4">
            <agro-card>
              <div class="secao-header">
                <div class="text-subtitle1">Fila de aprovações</div>
                <agro-btn
                  flat
                  dense
                  color="primary"
                  label="Ver fila"
                  descricao="Ir para fila de aprovações"
                  :to="{ name: 'aprovacoes' }"
                />
              </div>
              <metric-tile
                label="Pedidos aguardando"
                :value="String(filaAprovacoes.length)"
                icon="rule"
                :accent="filaAprovacoes.length > 0"
              />
            </agro-card>
          </div>
          <div v-if="podeVerPendentesEstoque" class="col-12 col-md-6 col-lg-4">
            <agro-card>
              <div class="secao-header">
                <div class="text-subtitle1">Pendentes de estoque</div>
                <agro-btn
                  flat
                  dense
                  color="primary"
                  label="Ver pedidos"
                  descricao="Ir para pedidos pendentes de estoque"
                  :to="{ name: 'pedidos-venda', query: { status: PedidoVendaStatus.PendenteEstoque } }"
                />
              </div>
              <metric-tile
                label="Aguardando estoque"
                :value="String(pedidosPendentesEstoque.length)"
                icon="inventory_2"
                :accent="pedidosPendentesEstoque.length > 0"
              />
            </agro-card>
          </div>
        </div>

        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-6">
            <dashboard-alertas-card :alertas="alertasResumo" />
          </div>

          <div class="col-12 col-md-6">
            <agro-card>
              <div class="secao-header">
                <div class="text-subtitle1">Ranking de unidades</div>
                <relatorio-export-buttons :loading="exportandoRanking" @exportar="exportarRanking" />
              </div>
              <empty-state
                v-if="ranking.length === 0"
                titulo="Sem ranking"
                descricao="Não há dados de unidades no período."
                icon="emoji_events"
              />
              <q-table
                v-else
                flat
                bordered
                dense
                row-key="unidadeId"
                :rows="rankingComPosicao"
                :columns="colunasRanking"
                hide-pagination
                :rows-per-page-options="[0]"
              >
                <template #body-cell-posicao="props">
                  <q-td :props="props" class="text-metric">{{ props.row.posicao }}</q-td>
                </template>
                <template #body-cell-faturamento="props">
                  <q-td :props="props" class="text-metric">
                    {{ formatarMoeda(props.row.faturamento) }}
                  </q-td>
                </template>
                <template #body-cell-margemPercentual="props">
                  <q-td :props="props" class="text-metric">
                    {{
                      verCustos && props.row.margemPercentual != null
                        ? `${formatarDecimal(props.row.margemPercentual)}%`
                        : '—'
                    }}
                  </q-td>
                </template>
                <template #body-cell-metaAtingimentoPercentual="props">
                  <q-td :props="props" class="text-metric">
                    {{
                      props.row.metaAtingimentoPercentual != null
                        ? `${formatarDecimal(props.row.metaAtingimentoPercentual)}%`
                        : '—'
                    }}
                  </q-td>
                </template>
                <template #body-cell-inadimplenciaValor="props">
                  <q-td :props="props" class="text-metric">
                    {{ formatarMoeda(props.row.inadimplenciaValor) }}
                  </q-td>
                </template>
              </q-table>
            </agro-card>
          </div>
        </div>
      </template>

      <empty-state
        v-else
        titulo="Painel indisponível"
        descricao="Não foi possível carregar os indicadores. Tente novamente."
        icon="dashboard"
      />
    </section>
  </q-page>
</template>

<script setup lang="ts">
import DashboardAlertasCard from 'components/dashboard/DashboardAlertasCard.vue';
import DashboardVencimentosCard from 'components/dashboard/DashboardVencimentosCard.vue';
import DashboardVisitasCard from 'components/dashboard/DashboardVisitasCard.vue';
import RelatorioExportButtons from 'components/relatorios/RelatorioExportButtons.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useAprovacoes } from 'composables/useAprovacoes';
import { useAuth } from 'composables/useAuth';
import { useDashboard } from 'composables/useDashboard';
import { usePedidosVenda } from 'composables/usePedidosVenda';
import { useRelatorios } from 'composables/useRelatorios';
import { useVerCustos } from 'composables/useVerCustos';
import type { ExportacaoFormatoValor } from 'constants/enums';
import { PedidoVendaStatus } from 'constants/enums';
import { Permissoes } from 'constants/permissoes';
import type { QTableColumn } from 'quasar';
import { filtrarAlertasGerenciaisPorPolitica } from 'utils/alerta-politica';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { computed, onMounted, ref } from 'vue';

const { usuario, possuiPermissao } = useAuth();
const { kpis, ranking, alertas, carregando, carregar } = useDashboard();
const { exportando: exportandoRanking, exportarRankingUnidades } = useRelatorios();
const { fila: filaAprovacoes, carregar: carregarAprovacoes } = useAprovacoes();
const {
  pedidos: pedidosPendentesEstoque,
  carregar: carregarPendentesEstoque,
} = usePedidosVenda();
const { verCustos } = useVerCustos();
const dias = ref('30');

const podeVerIndicadores = computed(() =>
  possuiPermissao(Permissoes.Relatorios.Visualizar),
);

/** Visitas do vendedor: aparecem para quem acessa a área Safras, mesmo sem Relatórios. */
const podeVerVisitas = computed(() =>
  possuiPermissao(Permissoes.Rastreabilidade.Visualizar),
);

const podeVerAprovacoes = computed(() =>
  possuiPermissao(Permissoes.Aprovacoes.Visualizar),
);

const podeVerPendentesEstoque = computed(() =>
  possuiPermissao(Permissoes.PedidosVenda.Visualizar),
);

const alertasResumo = computed(() =>
  filtrarAlertasGerenciaisPorPolitica(
    alertas.value,
    usuario.value?.perfil ?? null,
  ).slice(0, 5),
);

const rankingComPosicao = computed(() =>
  ranking.value.map((item, index) => ({ ...item, posicao: index + 1 })),
);

const tiles = computed(() => {
  const d = kpis.value;
  if (!d) return [];

  const base: { label: string; value: string; icon: string; accent: boolean }[] = [];

  if (d.verVendas) {
    base.push({
      label: d.somenteProprio ? 'Meu faturamento' : 'Faturamento',
      value: formatarMoeda(d.faturamento ?? 0),
      icon: 'payments',
      accent: false,
    });
  }

  if (d.verFinanceiro) {
    base.push(
      {
        label: 'Inadimplência',
        value: `${formatarDecimal(d.inadimplenciaPercentual ?? 0)}%`,
        icon: 'money_off',
        accent: true,
      },
      {
        label: 'A receber',
        value: formatarMoeda(d.totalAReceber ?? 0),
        icon: 'account_balance_wallet',
        accent: false,
      },
    );
  }

  if (d.verEstoque) {
    base.push({
      label: 'Alertas de estoque',
      value: String(d.estoqueItensAbaixoMinimo ?? 0),
      icon: 'inventory_2',
      accent: false,
    });
  }

  if (d.verVendas) {
    base.push({
      label: d.somenteProprio ? 'Minha meta' : 'Meta',
      value:
        d.metaAtingimentoPercentual != null
          ? `${formatarDecimal(d.metaAtingimentoPercentual)}%`
          : '—',
      icon: 'flag',
      accent: false,
    });
  }

  if (d.verVendas && verCustos.value && d.margemPercentual != null) {
    base.splice(1, 0, {
      label: 'Margem',
      value: `${formatarDecimal(d.margemPercentual)}%`,
      icon: 'trending_up',
      accent: false,
    });
  }

  return base;
});

const colunasRanking: QTableColumn[] = [
  { name: 'posicao', label: '#', field: 'posicao', align: 'left' },
  { name: 'unidadeNome', label: 'Unidade', field: 'unidadeNome', align: 'left' },
  { name: 'faturamento', label: 'Faturamento', field: 'faturamento', align: 'right' },
  { name: 'margemPercentual', label: 'Margem %', field: 'margemPercentual', align: 'right' },
  {
    name: 'metaAtingimentoPercentual',
    label: 'Meta %',
    field: 'metaAtingimentoPercentual',
    align: 'right',
  },
  {
    name: 'inadimplenciaValor',
    label: 'Inadimplência',
    field: 'inadimplenciaValor',
    align: 'right',
  },
];

async function atualizar(): Promise<void> {
  if (!podeVerIndicadores.value) {
    return;
  }

  await carregar({ dias: Number(dias.value) || 30 });
  if (podeVerAprovacoes.value) {
    void carregarAprovacoes();
  }
  if (podeVerPendentesEstoque.value) {
    void carregarPendentesEstoque({ status: PedidoVendaStatus.PendenteEstoque });
  }
}

async function exportarRanking(formato: ExportacaoFormatoValor): Promise<void> {
  await exportarRankingUnidades(formato, { dias: Number(dias.value) || undefined });
}

onMounted(() => {
  void atualizar();
});
</script>

<style scoped>
.dashboard-header-acoes {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  flex-wrap: wrap;
}
.filtro-dias {
  min-width: 100px;
  max-width: 120px;
}
.secao-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-3);
}
</style>
