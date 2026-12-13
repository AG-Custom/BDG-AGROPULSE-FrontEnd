<template>
  <q-page class="agro-page">
    <app-page-header titulo="Painel" :subtitulo="subtitulo">
      <div class="dashboard-header-acoes">
        <q-select
          v-if="podeAcompanharVendedores"
          v-model="vendedorSelecionado"
          outlined
          dense
          clearable
          emit-value
          map-options
          label="Painel do vendedor"
          :options="vendedorOpcoes"
          class="filtro-vendedor"
          @update:model-value="atualizar"
        />
        <q-input v-model="dias" outlined dense label="Dias" type="number" class="filtro-dias" />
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
      <agro-form-skeleton v-if="carregando && !kpis" :campos="6" />

      <empty-state
        v-else-if="!kpis"
        titulo="Painel indisponível"
        descricao="Não foi possível carregar o painel. Tente novamente."
        icon="dashboard"
      />

      <empty-state
        v-else-if="!temCards"
        titulo="Painel sem indicadores para o seu perfil"
        descricao="Use o menu para acessar os seus módulos."
        icon="dashboard"
      />

      <div v-else class="dashboard-cards">
        <div v-if="kpis.acompanhandoVendedor" class="aviso-vendedor">
          <q-icon name="visibility" />
          <span>Você está vendo o painel de {{ nomeVendedor }} como ele vê, com os números dele.</span>
        </div>

        <dashboard-visitas-card v-if="paineis.visitas" :vendedor-usuario-id="kpis.vendedorUsuarioId" />

        <dashboard-vencimentos-card
          v-if="kpis.verFinanceiro && kpis.vencimentosReceber && kpis.vencimentosPagar"
          :receber="kpis.vencimentosReceber"
          :pagar="kpis.vencimentosPagar"
        />

        <dashboard-indicadores :kpis="kpis" />

        <div v-if="paineis.aprovacoes || paineis.pendentesEstoque || paineis.fiscal" class="row q-col-gutter-md">
          <div v-if="paineis.aprovacoes" class="col-12 col-md-6 col-lg-4">
            <dashboard-atalho-card
              titulo="Fila de aprovações"
              rotulo="Pedidos aguardando"
              icon="rule"
              :quantidade="filaAprovacoes.length"
              rotulo-link="Ver fila"
              descricao-link="Ir para fila de aprovações"
              :destino="{ name: 'aprovacoes' }"
            />
          </div>
          <div v-if="paineis.pendentesEstoque" class="col-12 col-md-6 col-lg-4">
            <dashboard-atalho-card
              titulo="Pendentes de estoque"
              rotulo="Aguardando estoque"
              icon="inventory_2"
              :quantidade="kpis.pedidosPendentesEstoque ?? 0"
              rotulo-link="Ver pedidos"
              descricao-link="Ir para pedidos pendentes de estoque"
              :destino="{ name: 'pedidos-venda', query: { status: PedidoVendaStatus.PendenteEstoque } }"
            />
          </div>
          <div v-if="paineis.fiscal" class="col-12 col-lg-4">
            <dashboard-fiscal-card />
          </div>
        </div>

        <div v-if="paineis.alertas || paineis.rankingUnidades" class="row q-col-gutter-md">
          <div v-if="paineis.alertas" class="col-12 col-md-6">
            <dashboard-alertas-card :alertas="alertasResumo" />
          </div>
          <div v-if="paineis.rankingUnidades" class="col-12 col-md-6">
            <dashboard-ranking-card :ranking="ranking" :dias="diasNumero" />
          </div>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup lang="ts">
import DashboardAlertasCard from 'components/dashboard/DashboardAlertasCard.vue';
import DashboardAtalhoCard from 'components/dashboard/DashboardAtalhoCard.vue';
import DashboardFiscalCard from 'components/dashboard/DashboardFiscalCard.vue';
import DashboardIndicadores from 'components/dashboard/DashboardIndicadores.vue';
import DashboardRankingCard from 'components/dashboard/DashboardRankingCard.vue';
import DashboardVencimentosCard from 'components/dashboard/DashboardVencimentosCard.vue';
import DashboardVisitasCard from 'components/dashboard/DashboardVisitasCard.vue';
import AgroFormSkeleton from 'components/ui/AgroFormSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useAprovacoes } from 'composables/useAprovacoes';
import { useAuth } from 'composables/useAuth';
import { useDashboard } from 'composables/useDashboard';
import { PedidoVendaStatus } from 'constants/enums';
import type { PainelDashboardDto } from 'types/dtos/relatorio.dto';
import { filtrarAlertasGerenciaisPorPolitica } from 'utils/alerta-politica';
import { computed, onMounted, ref } from 'vue';

const SEM_PAINEIS: PainelDashboardDto = {
  vendas: false,
  financeiro: false,
  estoque: false,
  aprovacoes: false,
  pendentesEstoque: false,
  visitas: false,
  rankingUnidades: false,
  alertas: false,
  fiscal: false,
};

const { usuario } = useAuth();
const { kpis, ranking, alertas, vendedores, carregando, carregar, carregarVendedores } =
  useDashboard();
const { fila: filaAprovacoes, carregar: carregarAprovacoes } = useAprovacoes();
const dias = ref('30');
const vendedorSelecionado = ref<string | null>(null);

const diasNumero = computed(() => Number(dias.value) || 30);
const paineis = computed(() => kpis.value?.paineis ?? SEM_PAINEIS);
const temCards = computed(() => Object.values(paineis.value).some(Boolean));
const podeAcompanharVendedores = computed(() => kpis.value?.podeAcompanharVendedores ?? false);

const vendedorOpcoes = computed(() =>
  vendedores.value.map((v) => ({ label: v.nome, value: v.usuarioId })),
);

const nomeVendedor = computed(
  () =>
    vendedores.value.find((v) => v.usuarioId === kpis.value?.vendedorUsuarioId)?.nome ??
    'o vendedor',
);

const subtitulo = computed(() =>
  kpis.value?.acompanhandoVendedor
    ? `Painel de ${nomeVendedor.value}.`
    : 'Indicadores da sua operação.',
);

const alertasResumo = computed(() =>
  filtrarAlertasGerenciaisPorPolitica(
    alertas.value,
    kpis.value?.perfilPainel ?? usuario.value?.perfil ?? null,
  ).slice(0, 5),
);

async function atualizar(): Promise<void> {
  await carregar({
    dias: diasNumero.value,
    vendedorUsuarioId: vendedorSelecionado.value ?? undefined,
  });
  if (paineis.value.aprovacoes) {
    void carregarAprovacoes();
  }
}

onMounted(async () => {
  await atualizar();
  if (podeAcompanharVendedores.value) {
    void carregarVendedores();
  }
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
.filtro-vendedor {
  min-width: 220px;
}
.dashboard-cards {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}
.aviso-vendedor {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3);
  border-radius: var(--radius-md);
  background: var(--color-bg-subtle);
  color: var(--color-text-secondary);
}
</style>
