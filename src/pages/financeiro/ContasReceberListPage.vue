<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Contas a receber"
      subtitulo="Títulos a receber, com as parcelas de cada venda agrupadas."
    >
      <agro-btn
        flat
        icon="table_view"
        label="Excel"
        descricao="Exportar a listagem filtrada para Excel"
        :loading="exportando"
        @click="exportar(ExportacaoFormato.Excel, paramsFiltro())"
      />
      <agro-btn
        flat
        icon="picture_as_pdf"
        label="PDF"
        descricao="Exportar a listagem filtrada para PDF"
        :loading="exportando"
        @click="exportar(ExportacaoFormato.Pdf, paramsFiltro())"
      />
      <agro-btn
        v-if="podeLancar"
        color="primary"
        unelevated
        icon="add"
        label="Nova conta a receber"
        descricao="Lançar uma receita avulsa"
        @click="dialogNovo = true"
      />
    </app-page-header>

    <section class="agro-section">
      <agro-card>
        <div class="agro-filter-bar q-mb-md row q-col-gutter-md">
          <div class="col-12 col-md-3">
            <filtro-escopo-select v-model="filtroEscopo" @update:model-value="aplicarFiltro" />
          </div>
          <div class="col-12 col-md-4">
            <q-select
              v-model="filtroClienteId"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Cliente"
              :options="clienteOpcoes"
              @update:model-value="aplicarFiltro"
            />
          </div>
          <div class="col-12 col-md-4">
            <filtro-vencimento-titulos
              v-model:vencimento-de="filtroVencimentoDe"
              v-model:vencimento-ate="filtroVencimentoAte"
              @alterado="aplicarFiltro"
            />
          </div>
          <div class="col-12 col-md-3">
            <q-select
              v-model="filtroStatus"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Status"
              :options="ContaReceberStatusOpcoes"
              @update:model-value="aplicarFiltro"
            />
          </div>
        </div>

        <agro-table-skeleton v-if="carregando && grupos.length === 0" :colunas="8" />
        <empty-state
          v-else-if="!carregando && grupos.length === 0"
          titulo="Nenhuma conta a receber"
          descricao="As contas são geradas no faturamento de pedidos de venda ou lançadas em Nova conta a receber."
          icon="request_quote"
        />
        <contas-receber-grupos-table
          v-else
          :grupos="grupos"
          :carregando="carregando"
          :pode-lancar="podeLancar"
          :pode-editar="podeEditar"
          :ocupado="acoes?.ocupado"
          :cancelando="cancelando"
          @acao="(acao, conta) => acoes?.executar(acao, conta)"
          @cancelar-parcelas="onCancelarParcelas"
        />
      </agro-card>
    </section>

    <conta-receber-acoes-dialogs ref="acoes" @alterado="aplicarFiltro" />

    <novo-titulo-dialog
      v-model="dialogNovo"
      tipo="receber"
      :pessoa-opcoes="clienteOpcoes"
      :centro-opcoes="centroOpcoes"
      :loading="salvando"
      @confirmar="onCriar"
      @atualizar-pessoas="carregarClientes()"
    />
  </q-page>
</template>

<script setup lang="ts">
import ContaReceberAcoesDialogs from 'components/financeiro/ContaReceberAcoesDialogs.vue';
import ContasReceberGruposTable from 'components/financeiro/ContasReceberGruposTable.vue';
import FiltroEscopoSelect from 'components/financeiro/FiltroEscopoSelect.vue';
import FiltroVencimentoTitulos from 'components/financeiro/FiltroVencimentoTitulos.vue';
import NovoTituloDialog from 'components/financeiro/NovoTituloDialog.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useAuth } from 'composables/useAuth';
import { useCancelamentoParcelasVenda } from 'composables/useCancelamentoParcelasVenda';
import { useCentrosCusto } from 'composables/useCentrosCusto';
import { useClientes } from 'composables/useClientes';
import { useContasReceber } from 'composables/useContasReceber';
import { useContasReceberAgrupadas } from 'composables/useContasReceberAgrupadas';
import { usePermissao } from 'composables/usePermissao';
import { AreaAcesso } from 'constants/areas-acesso';
import {
  ContaReceberStatusOpcoes,
  EscopoFinanceiro,
  ExportacaoFormato,
  type ContaReceberStatusValor,
  type EscopoFinanceiroValor,
} from 'constants/enums';
import { NivelAcesso } from 'constants/niveis-acesso';
import { Permissoes } from 'constants/permissoes';
import type { ContaReceberGrupoDto, NovoTituloPayload } from 'types/dtos/financeiro.dto';
import { computed, onMounted, ref, useTemplateRef } from 'vue';

const { grupos, carregando, carregar } = useContasReceberAgrupadas();
const { salvando, exportando, exportar, criar } = useContasReceber({ aoAlterar: aplicarFiltro });
const { cancelando, cancelarParcelas } = useCancelamentoParcelasVenda();
const { centroOpcoes, carregar: carregarCentros } = useCentrosCusto();
const { clientes, carregar: carregarClientes } = useClientes();
const { possuiPermissao } = useAuth();
const { pode } = usePermissao();
const podeLancar = computed(() => possuiPermissao(Permissoes.Financeiro.Editar));
const podeEditar = computed(() => pode(AreaAcesso.Financeiro, NivelAcesso.Editar));
const acoes = useTemplateRef<InstanceType<typeof ContaReceberAcoesDialogs>>('acoes');

const dialogNovo = ref(false);
const filtroClienteId = ref<string | null>(null);
const filtroStatus = ref<ContaReceberStatusValor | null>(null);
const filtroVencimentoDe = ref<string | undefined>();
const filtroVencimentoAte = ref<string | undefined>();
const filtroEscopo = ref<EscopoFinanceiroValor | null>(EscopoFinanceiro.Unidade);

const clienteOpcoes = computed(() =>
  clientes.value.map((c) => ({ label: c.nomeFantasia || c.nomeRazao, value: c.id })),
);

function paramsFiltro() {
  return {
    clienteId: filtroClienteId.value ?? undefined,
    status: filtroStatus.value ?? undefined,
    escopo: filtroEscopo.value ?? undefined,
    vencimentoDe: filtroVencimentoDe.value,
    vencimentoAte: filtroVencimentoAte.value,
  };
}

async function aplicarFiltro(): Promise<void> {
  await carregar(paramsFiltro());
}

async function onCriar(payload: NovoTituloPayload): Promise<void> {
  if (await criar(payload)) dialogNovo.value = false;
}

async function onCancelarParcelas(grupo: ContaReceberGrupoDto): Promise<void> {
  if (await cancelarParcelas(grupo)) await aplicarFiltro();
}

onMounted(() => {
  void carregarClientes();
  void carregarCentros();
  void aplicarFiltro();
});
</script>
