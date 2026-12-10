<template>
  <q-page class="agro-page">
    <app-page-header :titulo="titulo" :subtitulo="venda?.clienteNome ?? undefined">
      <agro-btn
        flat
        icon="arrow_back"
        label="Contas a receber"
        descricao="Voltar para contas a receber"
        :to="{ name: 'contas-receber' }"
      />
      <agro-btn
        v-if="venda?.origem === OrigemVendaReceber.PedidoVenda && venda.vendaId"
        flat
        icon="receipt_long"
        label="Ver pedido"
        descricao="Abrir o pedido de venda"
        :to="{ name: 'pedido-venda-detalhe', params: { id: venda.vendaId } }"
      />
      <agro-btn
        v-if="venda && podeLancar && venda.podeCancelarParcelas"
        color="negative"
        unelevated
        icon="cancel"
        label="Cancelar parcelas em aberto"
        descricao="Cancelar todas as parcelas em aberto desta venda"
        :loading="cancelando"
        @click="onCancelarParcelas"
      />
    </app-page-header>

    <section class="agro-section">
      <agro-table-skeleton v-if="carregando && !venda" :colunas="7" />
      <empty-state
        v-else-if="!venda"
        titulo="Venda não encontrada"
        descricao="Não há contas a receber para esta venda."
        icon="request_quote"
      />
      <template v-else>
        <conta-receber-venda-resumo :venda="venda" class="q-mb-md" />
        <agro-card>
          <template #header>
            <h3 class="conta-receber-venda__titulo">Parcelas</h3>
          </template>
          <conta-receber-parcelas-tabela
            :parcelas="venda.parcelas"
            :pode-lancar="podeLancar"
            :pode-editar="podeEditar"
            :ocupado="acoes?.ocupado || salvandoBoleto"
            com-boleto
            @acao="(acao, conta) => acoes?.executar(acao, conta)"
          >
            <template #boleto="{ conta }">
              <div v-if="boletoDa(conta.id)" class="conta-receber-venda__boleto">
                <agro-badge :label="rotuloStatus(boletoDa(conta.id)!.status)" :variant="varianteStatus(boletoDa(conta.id)!.status)" />
                <boleto-acoes
                  :boleto="boletoDa(conta.id)!"
                  :salvando="salvandoBoleto"
                  :pode-editar="podeEditar"
                  @sincronizar="sincronizar(boletoDa(conta.id)!)"
                  @baixar="baixarBoleto(boletoDa(conta.id)!)"
                  @pdf="baixarPdf(boletoDa(conta.id)!)"
                  @email="enviarPorEmail(boletoDa(conta.id)!)"
                  @copiar="copiar"
                />
              </div>
              <span v-else class="text-caption">Sem boleto</span>
            </template>
          </conta-receber-parcelas-tabela>
        </agro-card>
      </template>
    </section>

    <conta-receber-acoes-dialogs ref="acoes" @alterado="recarregar" />
  </q-page>
</template>

<script setup lang="ts">
import BoletoAcoes from 'components/financeiro/BoletoAcoes.vue';
import ContaReceberAcoesDialogs from 'components/financeiro/ContaReceberAcoesDialogs.vue';
import ContaReceberParcelasTabela from 'components/financeiro/ContaReceberParcelasTabela.vue';
import ContaReceberVendaResumo from 'components/financeiro/ContaReceberVendaResumo.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useAuth } from 'composables/useAuth';
import { useBoletos } from 'composables/useBoletos';
import { useCancelamentoParcelasVenda } from 'composables/useCancelamentoParcelasVenda';
import { useContaReceberVenda } from 'composables/useContaReceberVenda';
import { usePermissao } from 'composables/usePermissao';
import { AreaAcesso } from 'constants/areas-acesso';
import { OrigemVendaReceber, type OrigemVendaReceberValor } from 'constants/enums';
import { NivelAcesso } from 'constants/niveis-acesso';
import { Permissoes } from 'constants/permissoes';
import type { BoletoDto } from 'types/dtos/financeiro-gestao.dto';
import { descreverVendaReceber } from 'utils/contas-receber-venda';
import { rotuloStatus, varianteStatus } from 'utils/status-badge';
import { computed, onMounted, useTemplateRef, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const { venda, carregando, carregar } = useContaReceberVenda();
const { cancelando, cancelarParcelas } = useCancelamentoParcelasVenda();
const {
  salvando: salvandoBoleto,
  sincronizar,
  baixar: baixarBoleto,
  baixarPdf,
  enviarPorEmail,
  copiar,
} = useBoletos({ aoAlterar: recarregar });
const { possuiPermissao } = useAuth();
const { pode } = usePermissao();
const podeLancar = computed(() => possuiPermissao(Permissoes.Financeiro.Editar));
const podeEditar = computed(() => pode(AreaAcesso.Financeiro, NivelAcesso.Editar));
const acoes = useTemplateRef<InstanceType<typeof ContaReceberAcoesDialogs>>('acoes');

const origem = computed(() => String(route.params.origem) as OrigemVendaReceberValor);
const vendaId = computed(() => String(route.params.vendaId));
const titulo = computed(() => (venda.value ? descreverVendaReceber(venda.value) : 'Parcelas da venda'));

const boletoPorConta = computed(() => {
  const mapa = new Map<string, BoletoDto>();
  for (const boleto of venda.value?.boletos ?? []) {
    if (!mapa.has(boleto.contaReceberId)) mapa.set(boleto.contaReceberId, boleto);
  }
  return mapa;
});

function boletoDa(contaId: string): BoletoDto | undefined {
  return boletoPorConta.value.get(contaId);
}

async function recarregar(): Promise<void> {
  await carregar(origem.value, vendaId.value);
}

async function onCancelarParcelas(): Promise<void> {
  if (venda.value && (await cancelarParcelas(venda.value))) await recarregar();
}

watch(vendaId, () => void recarregar());
onMounted(() => void recarregar());
</script>

<style scoped>
.conta-receber-venda__titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}

.conta-receber-venda__boleto {
  align-items: center;
  display: flex;
  gap: var(--spacing-2);
  justify-content: space-between;
}
</style>
