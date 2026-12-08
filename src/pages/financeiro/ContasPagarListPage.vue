<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Contas a pagar"
      subtitulo="Títulos a pagar com baixa, cancelamento e visão por escopo."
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
        label="Nova conta a pagar"
        descricao="Lançar uma despesa avulsa"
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
              v-model="filtroFornecedorId"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Fornecedor"
              :options="fornecedorOpcoes"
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
              :options="ContaPagarStatusOpcoes"
              @update:model-value="aplicarFiltro"
            />
          </div>
        </div>

        <agro-table-skeleton v-if="carregando && contas.length === 0" :colunas="7" />
        <empty-state
          v-else-if="!carregando && contas.length === 0"
          titulo="Nenhuma conta a pagar"
          descricao="As contas são geradas ao confirmar recebimentos de compra ou lançadas em Nova conta a pagar."
          icon="payments"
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
          <template #body-cell-fornecedorId="props">
            <q-td :props="props">{{ props.row.fornecedorNome ?? rotuloFornecedor(props.row.fornecedorId) }}</q-td>
          </template>
          <template #body-cell-saldo="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.saldo ?? 0) }}</q-td>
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
                  :disable="salvando"
                  @click="abrirBaixa(props.row)"
                >
                  <q-item-section avatar><span class="agro-acoes-menu__icon agro-acoes-menu__icon--success"><q-icon name="check_circle" size="16px" /></span></q-item-section>
                  <q-item-section>Registrar baixa</q-item-section>
                  <q-item-section v-if="salvando" side><q-spinner size="16px" color="primary" /></q-item-section>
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

    <baixa-conta-pagar-dialog
      v-model="dialogBaixa"
      :valor-sugerido="contaSelecionada?.saldo ?? contaSelecionada?.valor"
      :conta-opcoes="contaOpcoes"
      :loading="salvando"
      @confirmar="onBaixar"
      @atualizar-contas="carregarContasBancarias()"
    />

    <historico-baixas-dialog v-model="dialogHistorico" tipo="pagar" :titulo-id="tituloHistoricoId" />

    <novo-titulo-dialog
      v-model="dialogNovo"
      tipo="pagar"
      :pessoa-opcoes="fornecedorOpcoes"
      :centro-opcoes="centroOpcoes"
      :loading="salvando"
      @confirmar="onCriar"
      @atualizar-pessoas="carregarFornecedores()"
    />

    <q-dialog v-model="dialogVisualizar">
      <q-card class="dialog-visualizar">
        <q-card-section>
          <h4 class="titulo">Visualizar conta a pagar</h4>
        </q-card-section>
        <q-card-section>
          <q-form class="agro-formulario agro-formulario--bloqueado">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  :model-value="contaVisualizar ? rotuloFornecedor(contaVisualizar.fornecedorId) : ''"
                  outlined
                  label="Fornecedor"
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
                  :model-value="contaVisualizar ? rotuloStatus(contaVisualizar.status) : ''"
                  outlined
                  label="Status"
                  readonly
                />
              </div>
              <div class="col-12 col-md-4">
                <q-input
                  :model-value="contaVisualizar?.descricao ?? ''"
                  outlined
                  label="Descrição"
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
import BaixaContaPagarDialog from 'components/financeiro/BaixaContaPagarDialog.vue';
import FiltroEscopoSelect from 'components/financeiro/FiltroEscopoSelect.vue';
import FiltroVencimentoTitulos from 'components/financeiro/FiltroVencimentoTitulos.vue';
import HistoricoBaixasDialog from 'components/financeiro/HistoricoBaixasDialog.vue';
import NovoTituloDialog from 'components/financeiro/NovoTituloDialog.vue';
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useAuth } from 'composables/useAuth';
import { useCentrosCusto } from 'composables/useCentrosCusto';
import { useContasBancarias } from 'composables/useContasBancarias';
import { useContasPagar } from 'composables/useContasPagar';
import { useFornecedores } from 'composables/useFornecedores';
import {
  ContaPagarStatus,
  ContaPagarStatusOpcoes,
  EscopoFinanceiro,
  ExportacaoFormato,
  type ContaPagarStatusValor,
  type EscopoFinanceiroValor,
} from 'constants/enums';
import type { QTableColumn } from 'quasar';
import { Permissoes } from 'constants/permissoes';
import type {
  BaixarContaPagarPayload,
  ContaPagarDto,
  NovoTituloPayload,
} from 'types/dtos/financeiro.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed, onMounted, ref } from 'vue';

const { contas, carregando, salvando, exportando, exportar, carregar, baixar, cancelar, criar, estornarBaixa } =
  useContasPagar();
const { centroOpcoes, carregar: carregarCentros } = useCentrosCusto();
const { possuiPermissao } = useAuth();
const podeLancar = computed(() => possuiPermissao(Permissoes.Financeiro.Editar));
const dialogNovo = ref(false);
const { fornecedores, carregar: carregarFornecedores } = useFornecedores();
const { contaOpcoes, carregar: carregarContasBancarias } = useContasBancarias();

const filtroFornecedorId = ref<string | null>(null);
const filtroStatus = ref<ContaPagarStatusValor | null>(null);
const filtroVencimentoDe = ref<string | undefined>();
const filtroVencimentoAte = ref<string | undefined>();
const dialogHistorico = ref(false);
const tituloHistoricoId = ref<string | null>(null);
const filtroEscopo = ref<EscopoFinanceiroValor | null>(EscopoFinanceiro.Unidade);
const dialogBaixa = ref(false);
const contaSelecionada = ref<ContaPagarDto | null>(null);
const dialogVisualizar = ref(false);
const contaVisualizar = ref<ContaPagarDto | null>(null);

const fornecedorOpcoes = computed(() =>
  fornecedores.value.map((f) => ({ label: f.razaoSocial, value: f.id })),
);
const mapa = computed(() => {
  const m = new Map<string, string>();
  for (const f of fornecedores.value) m.set(f.id, f.razaoSocial);
  return m;
});

const colunas: QTableColumn<ContaPagarDto>[] = [
  { name: 'fornecedorId', label: 'Fornecedor', field: 'fornecedorId', align: 'left' },
  { name: 'parcela', label: 'Parcela', field: 'parcela', align: 'right' },
  { name: 'vencimento', label: 'Vencimento', field: 'vencimento', align: 'left', sortable: true },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
  { name: 'saldo', label: 'Saldo', field: 'saldo', align: 'right' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'descricao', label: 'Descrição', field: 'descricao', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
];

function rotuloFornecedor(id: string | null): string {
  if (!id) return 'Sem fornecedor';
  return mapa.value.get(id) ?? id;
}

function rotuloStatus(status: ContaPagarStatusValor): string {
  return ContaPagarStatusOpcoes.find((o) => o.value === status)?.label ?? status;
}

function varianteStatus(status: ContaPagarStatusValor): 'success' | 'warning' | 'default' | 'error' {
  if (status === ContaPagarStatus.Paga) return 'success';
  if (status === ContaPagarStatus.ParcialmentePaga) return 'warning';
  if (status === ContaPagarStatus.Cancelada) return 'error';
  return 'default';
}

function podeBaixar(status: ContaPagarStatusValor): boolean {
  return status === ContaPagarStatus.Aberta || status === ContaPagarStatus.ParcialmentePaga;
}

function podeEstornarBaixa(status: ContaPagarStatusValor): boolean {
  return status === ContaPagarStatus.Paga || status === ContaPagarStatus.ParcialmentePaga;
}

function podeCancelar(status: ContaPagarStatusValor): boolean {
  return status === ContaPagarStatus.Aberta || status === ContaPagarStatus.ParcialmentePaga;
}

function paramsFiltro() {
  return {
    fornecedorId: filtroFornecedorId.value ?? undefined,
    status: filtroStatus.value ?? undefined,
    escopo: filtroEscopo.value ?? undefined,
    vencimentoDe: filtroVencimentoDe.value,
    vencimentoAte: filtroVencimentoAte.value,
  };
}

function abrirHistorico(item: ContaPagarDto): void {
  tituloHistoricoId.value = item.id;
  dialogHistorico.value = true;
}

async function aplicarFiltro(): Promise<void> {
  await carregar(paramsFiltro());
}

function abrirBaixa(item: ContaPagarDto): void {
  contaSelecionada.value = item;
  dialogBaixa.value = true;
}

async function onBaixar(payload: BaixarContaPagarPayload): Promise<void> {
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

async function onEstornarBaixa(item: ContaPagarDto): Promise<void> {
  await estornarBaixa(item, paramsFiltro());
}

async function onCancelar(item: ContaPagarDto): Promise<void> {
  await cancelar(item, paramsFiltro());
}

onMounted(() => {
  void carregarFornecedores();
  void carregarContasBancarias();
  void carregarCentros();
  void carregar(paramsFiltro());
});
function abrirDialogVisualizar(item: ContaPagarDto): void {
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
