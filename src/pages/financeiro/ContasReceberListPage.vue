<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Contas a receber"
      subtitulo="Títulos a receber com baixa parcial e visão por escopo."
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

        <agro-table-skeleton v-if="carregando && contas.length === 0" :colunas="7" />
        <empty-state
          v-else-if="!carregando && contas.length === 0"
          titulo="Nenhuma conta a receber"
          descricao="As contas são geradas no faturamento de pedidos de venda ou lançadas em Nova conta a receber."
          icon="request_quote"
        />
        <q-table
          v-else
          flat
          bordered
          row-key="id"
          :rows="contas"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
        >
          <template #body-cell-clienteId="props">
            <q-td :props="props">{{ props.row.clienteNome ?? rotuloCliente(props.row.clienteId) }}</q-td>
          </template>
          <template #body-cell-saldo="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.saldo) }}</q-td>
          </template>
          <template #body-cell-vencimento="props">
            <q-td :props="props">{{ formatarData(props.row.vencimento) }}</q-td>
          </template>
          <template #body-cell-valor="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valor) }}</q-td>
          </template>
          <template #body-cell-status="props">
            <q-td :props="props">
              <agro-badge
                :label="rotuloStatus(props.row.status)"
                :variant="varianteStatus(props.row.status)"
              />
            </q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props">
              <agro-acoes-menu :mostrar-editar="false" :mostrar-status="false" @visualizar="abrirDialogVisualizar(props.row)">
                <q-item
                  v-if="podeBaixar(props.row.status)"
                  v-close-popup
                  clickable
                  dense
                  class="agro-acoes-menu__item"
                  :disable="salvando"
                  @click="abrirBaixa(props.row)"
                >
                  <q-item-section avatar><span class="agro-acoes-menu__icon agro-acoes-menu__icon--success"><q-icon name="check_circle" size="16px" /></span></q-item-section>
                  <q-item-section>Registrar baixa</q-item-section>
                  <q-item-section v-if="salvando" side><q-spinner size="16px" color="primary" /></q-item-section>
                </q-item>
                <q-item
                  v-close-popup
                  clickable
                  dense
                  class="agro-acoes-menu__item"
                  @click="abrirHistorico(props.row)"
                >
                  <q-item-section avatar><span class="agro-acoes-menu__icon"><q-icon name="history" size="16px" /></span></q-item-section>
                  <q-item-section>Histórico de baixas</q-item-section>
                </q-item>
                <q-item
                  v-if="podeBaixar(props.row.status)"
                  v-close-popup
                  clickable
                  dense
                  class="agro-acoes-menu__item"
                  :disable="gerandoPix"
                  @click="gerarParaContaReceber(props.row.id)"
                >
                  <q-item-section avatar><span class="agro-acoes-menu__icon"><q-icon name="pix" size="16px" /></span></q-item-section>
                  <q-item-section>Gerar Pix</q-item-section>
                  <q-item-section v-if="gerandoPix" side><q-spinner size="16px" color="primary" /></q-item-section>
                </q-item>
                <q-item
                  v-if="podeEditar && podeBaixar(props.row.status)"
                  v-close-popup
                  clickable
                  dense
                  class="agro-acoes-menu__item"
                  :disable="emitindoBoleto"
                  @click="confirmarEmissao(props.row.id)"
                >
                  <q-item-section avatar><span class="agro-acoes-menu__icon"><q-icon name="receipt" size="16px" /></span></q-item-section>
                  <q-item-section>Emitir boleto</q-item-section>
                  <q-item-section v-if="emitindoBoleto" side><q-spinner size="16px" color="primary" /></q-item-section>
                </q-item>
                <q-item
                  v-if="podeLancar && podeEstornarBaixa(props.row.status)"
                  v-close-popup
                  clickable
                  dense
                  class="agro-acoes-menu__item"
                  :disable="salvando"
                  @click="onEstornarBaixa(props.row)"
                >
                  <q-item-section avatar><span class="agro-acoes-menu__icon"><q-icon name="undo" size="16px" /></span></q-item-section>
                  <q-item-section>Estornar baixa</q-item-section>
                  <q-item-section v-if="salvando" side><q-spinner size="16px" color="primary" /></q-item-section>
                </q-item>
                <q-item
                  v-if="podeCancelar(props.row.status)"
                  v-close-popup
                  clickable
                  dense
                  class="agro-acoes-menu__item"
                  :disable="salvando"
                  @click="onCancelar(props.row)"
                >
                  <q-item-section avatar><span class="agro-acoes-menu__icon agro-acoes-menu__icon--danger"><q-icon name="cancel" size="16px" /></span></q-item-section>
                  <q-item-section>Cancelar</q-item-section>
                  <q-item-section v-if="salvando" side><q-spinner size="16px" color="primary" /></q-item-section>
                </q-item>
              </agro-acoes-menu>
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>

    <pix-cobranca-dialog
      v-model="dialogPix"
      :cobranca="cobrancaPix"
      pode-cancelar
      :cancelando="cancelandoPix"
      @copiar="copiarPix"
      @cancelar="cancelarPix"
    />

    <baixa-conta-receber-dialog
      v-model="dialogBaixa"
      :valor-sugerido="contaSelecionada?.saldo"
      :conta-id="contaSelecionada?.id"
      :conta-opcoes="contaOpcoes"
      :loading="salvando"
      @confirmar="onBaixar"
      @atualizar-contas="carregarContasBancarias()"
    />

    <historico-baixas-dialog v-model="dialogHistorico" tipo="receber" :titulo-id="tituloHistoricoId" />

    <novo-titulo-dialog
      v-model="dialogNovo"
      tipo="receber"
      :pessoa-opcoes="clienteOpcoes"
      :centro-opcoes="centroOpcoes"
      :loading="salvando"
      @confirmar="onCriar"
      @atualizar-pessoas="carregarClientes()"
    />

    <q-dialog v-model="dialogVisualizar">
      <q-card class="dialog-visualizar">
        <q-card-section>
          <h4 class="titulo">Visualizar conta a receber</h4>
        </q-card-section>
        <q-card-section>
          <q-form class="agro-formulario agro-formulario--bloqueado">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  :model-value="contaVisualizar ? rotuloCliente(contaVisualizar.clienteId) : ''"
                  outlined
                  label="Cliente"
                  readonly
                />
              </div>
              <div class="col-12 col-md-3">
                <q-input
                  :model-value="contaVisualizar ? String(contaVisualizar.parcela) : ''"
                  outlined
                  label="Parcela"
                  readonly
                />
              </div>
              <div class="col-12 col-md-3">
                <q-input
                  :model-value="contaVisualizar ? formatarData(contaVisualizar.vencimento) : ''"
                  outlined
                  label="Vencimento"
                  readonly
                />
              </div>
              <div class="col-12 col-md-4">
                <q-input
                  :model-value="contaVisualizar ? formatarMoeda(contaVisualizar.valor) : ''"
                  outlined
                  label="Valor"
                  readonly
                  input-class="text-metric"
                />
              </div>
              <div class="col-12 col-md-4">
                <q-input
                  :model-value="contaVisualizar?.formaPagamento ?? ''"
                  outlined
                  label="Forma de pagamento"
                  readonly
                />
              </div>
              <div class="col-12 col-md-4">
                <q-input
                  :model-value="contaVisualizar ? rotuloStatus(contaVisualizar.status) : ''"
                  outlined
                  label="Status"
                  readonly
                />
              </div>
            </div>
            <div class="agro-form-actions">
              <agro-btn flat label="Fechar" descricao="Fechar" @click="dialogVisualizar = false" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup lang="ts">
import BaixaContaReceberDialog from 'components/financeiro/BaixaContaReceberDialog.vue';
import FiltroEscopoSelect from 'components/financeiro/FiltroEscopoSelect.vue';
import FiltroVencimentoTitulos from 'components/financeiro/FiltroVencimentoTitulos.vue';
import HistoricoBaixasDialog from 'components/financeiro/HistoricoBaixasDialog.vue';
import PixCobrancaDialog from 'components/financeiro/PixCobrancaDialog.vue';
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useBoletos } from 'composables/useBoletos';
import NovoTituloDialog from 'components/financeiro/NovoTituloDialog.vue';
import { useAuth } from 'composables/useAuth';
import { useCentrosCusto } from 'composables/useCentrosCusto';
import { useClientes } from 'composables/useClientes';
import { useCobrancaPix } from 'composables/useCobrancaPix';
import { useContasBancarias } from 'composables/useContasBancarias';
import { useContasReceber } from 'composables/useContasReceber';
import { usePermissao } from 'composables/usePermissao';
import { AreaAcesso } from 'constants/areas-acesso';
import { NivelAcesso } from 'constants/niveis-acesso';
import {
  ContaReceberStatus,
  ContaReceberStatusOpcoes,
  EscopoFinanceiro,
  ExportacaoFormato,
  type ContaReceberStatusValor,
  type EscopoFinanceiroValor,
} from 'constants/enums';
import type { QTableColumn } from 'quasar';
import { Permissoes } from 'constants/permissoes';
import type {
  BaixarContaReceberPayload,
  ContaReceberDto,
  NovoTituloPayload,
} from 'types/dtos/financeiro.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed, onMounted, ref } from 'vue';

const { contas, carregando, salvando, exportando, exportar, carregar, baixar, cancelar, criar, estornarBaixa } =
  useContasReceber();
const { centroOpcoes, carregar: carregarCentros } = useCentrosCusto();
const { possuiPermissao } = useAuth();
const podeLancar = computed(() => possuiPermissao(Permissoes.Financeiro.Editar));
const dialogNovo = ref(false);
const { clientes, carregar: carregarClientes } = useClientes();
const {
  cobranca: cobrancaPix,
  dialogAberto: dialogPix,
  gerando: gerandoPix,
  cancelando: cancelandoPix,
  gerarParaContaReceber,
  cancelar: cancelarPix,
  copiar: copiarPix,
} = useCobrancaPix(() => void aplicarFiltro());
const { contaOpcoes, carregar: carregarContasBancarias } = useContasBancarias();
const { salvando: emitindoBoleto, confirmarEmissao } = useBoletos();
const { pode } = usePermissao();
const podeEditar = computed(() => pode(AreaAcesso.Financeiro, NivelAcesso.Editar));

const filtroClienteId = ref<string | null>(null);
const filtroStatus = ref<ContaReceberStatusValor | null>(null);
const filtroVencimentoDe = ref<string | undefined>();
const filtroVencimentoAte = ref<string | undefined>();
const dialogHistorico = ref(false);
const tituloHistoricoId = ref<string | null>(null);
const filtroEscopo = ref<EscopoFinanceiroValor | null>(EscopoFinanceiro.Unidade);
const dialogBaixa = ref(false);
const contaSelecionada = ref<ContaReceberDto | null>(null);
const dialogVisualizar = ref(false);
const contaVisualizar = ref<ContaReceberDto | null>(null);

const clienteOpcoes = computed(() =>
  clientes.value.map((c) => ({
    label: c.nomeFantasia || c.nomeRazao,
    value: c.id,
  })),
);
const mapa = computed(() => {
  const m = new Map<string, string>();
  for (const c of clientes.value) m.set(c.id, c.nomeFantasia || c.nomeRazao);
  return m;
});

const colunas: QTableColumn<ContaReceberDto>[] = [
  { name: 'clienteId', label: 'Cliente', field: 'clienteId', align: 'left' },
  { name: 'parcela', label: 'Parcela', field: 'parcela', align: 'right' },
  { name: 'vencimento', label: 'Vencimento', field: 'vencimento', align: 'left', sortable: true },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
  { name: 'saldo', label: 'Saldo', field: 'saldo', align: 'right' },
  { name: 'formaPagamento', label: 'Forma', field: 'formaPagamento', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'descricao', label: 'Descrição', field: 'descricao', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
];

function rotuloCliente(id: string): string {
  return mapa.value.get(id) ?? id;
}

function rotuloStatus(status: ContaReceberStatusValor): string {
  return ContaReceberStatusOpcoes.find((o) => o.value === status)?.label ?? status;
}

function varianteStatus(
  status: ContaReceberStatusValor,
): 'success' | 'warning' | 'default' | 'error' {
  if (status === ContaReceberStatus.Paga) return 'success';
  if (status === ContaReceberStatus.ParcialmentePaga) return 'warning';
  if (status === ContaReceberStatus.Cancelada) return 'error';
  return 'default';
}

function podeBaixar(status: ContaReceberStatusValor): boolean {
  return status === ContaReceberStatus.Aberta || status === ContaReceberStatus.ParcialmentePaga;
}

function podeEstornarBaixa(status: ContaReceberStatusValor): boolean {
  return status === ContaReceberStatus.Paga || status === ContaReceberStatus.ParcialmentePaga;
}

function podeCancelar(status: ContaReceberStatusValor): boolean {
  return status === ContaReceberStatus.Aberta || status === ContaReceberStatus.ParcialmentePaga;
}

function paramsFiltro() {
  return {
    clienteId: filtroClienteId.value ?? undefined,
    status: filtroStatus.value ?? undefined,
    escopo: filtroEscopo.value ?? undefined,
    vencimentoDe: filtroVencimentoDe.value,
    vencimentoAte: filtroVencimentoAte.value,
  };
}

function abrirHistorico(item: ContaReceberDto): void {
  tituloHistoricoId.value = item.id;
  dialogHistorico.value = true;
}

async function aplicarFiltro(): Promise<void> {
  await carregar(paramsFiltro());
}

function abrirBaixa(item: ContaReceberDto): void {
  contaSelecionada.value = item;
  dialogBaixa.value = true;
}

async function onBaixar(payload: BaixarContaReceberPayload): Promise<void> {
  if (!contaSelecionada.value) return;
  const ok = await baixar(contaSelecionada.value.id, payload, paramsFiltro());
  if (ok) {
    dialogBaixa.value = false;
    contaSelecionada.value = null;
  }
}

async function onCriar(payload: NovoTituloPayload): Promise<void> {
  const ok = await criar(payload, paramsFiltro());
  if (ok) dialogNovo.value = false;
}

async function onEstornarBaixa(item: ContaReceberDto): Promise<void> {
  await estornarBaixa(item, paramsFiltro());
}

async function onCancelar(item: ContaReceberDto): Promise<void> {
  await cancelar(item, paramsFiltro());
}

onMounted(() => {
  void carregarClientes();
  void carregarContasBancarias();
  void carregarCentros();
  void carregar(paramsFiltro());
});
function abrirDialogVisualizar(item: ContaReceberDto): void {
  contaVisualizar.value = item;
  dialogVisualizar.value = true;
}

</script>

<style scoped>
.dialog-visualizar {
  min-width: min(560px, 94vw);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
</style>
