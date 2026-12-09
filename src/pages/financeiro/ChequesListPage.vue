<template>
  <q-page class="agro-page">
    <app-page-header titulo="Cheques" subtitulo="Carteira de cheques recebidos e emitidos.">
      <agro-btn
        color="primary"
        unelevated
        icon="add"
        label="Novo cheque"
        descricao="Registrar cheque"
        @click="abrirDialog()"
      />
    </app-page-header>

    <section class="agro-section">
      <agro-card>
        <div class="agro-filter-bar q-mb-md row q-col-gutter-md">
          <div class="col-12 col-md-3">
            <q-select
              v-model="filtroTipo"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Tipo"
              :options="TipoChequeOpcoes"
              @update:model-value="aplicarFiltro"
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
              :options="StatusChequeOpcoes"
              @update:model-value="aplicarFiltro"
            />
          </div>
        </div>

        <agro-table-skeleton v-if="carregando && cheques.length === 0" :colunas="7" />
        <empty-state
          v-else-if="!carregando && cheques.length === 0"
          titulo="Nenhum cheque"
          descricao="Registre cheques para acompanhar depósito e compensação."
          icon="money"
        />
        <q-table
          v-else
          flat
          bordered
          row-key="id"
          :rows="cheques"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
        >
          <template #body-cell-valor="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valor) }}</q-td>
          </template>
          <template #body-cell-bomPara="props">
            <q-td :props="props">{{ formatarData(props.row.bomPara) }}</q-td>
          </template>
          <template #body-cell-status="props">
            <q-td :props="props">
              <agro-badge :label="rotuloStatus(props.row.status)" :variant="varianteStatus(props.row.status)" />
            </q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props" class="acoes">
              <agro-acoes-menu :mostrar-editar="false" :mostrar-status="false" @visualizar="abrirDialogVisualizar(props.row)">
                <q-item v-if="props.row.status === StatusCheque.EmCustodia" v-close-popup clickable dense class="agro-acoes-menu__item" :disable="salvando" @click="depositar(props.row.id)">
                  <q-item-section avatar><span class="agro-acoes-menu__icon agro-acoes-menu__icon--edit"><q-icon name="account_balance" size="16px" /></span></q-item-section>
                  <q-item-section>Depositar</q-item-section>
                  <q-item-section v-if="salvando" side><q-spinner size="16px" color="primary" /></q-item-section>
                </q-item>
                <q-item v-if="props.row.status === StatusCheque.EmCustodia || props.row.status === StatusCheque.Depositado" v-close-popup clickable dense class="agro-acoes-menu__item" :disable="salvando" @click="abrirCompensacao(props.row)">
                  <q-item-section avatar><span class="agro-acoes-menu__icon agro-acoes-menu__icon--success"><q-icon name="done_all" size="16px" /></span></q-item-section>
                  <q-item-section>Compensar</q-item-section>
                  <q-item-section v-if="salvando" side><q-spinner size="16px" color="primary" /></q-item-section>
                </q-item>
                <q-item
                v-if="
                  props.row.status === StatusCheque.EmCustodia ||
                  props.row.status === StatusCheque.Depositado
                "
                  v-close-popup
                  clickable
                dense
                  class="agro-acoes-menu__item"
                  :disable="salvando"
                @click="devolver(props.row.id)"
                >
                  <q-item-section avatar><span class="agro-acoes-menu__icon agro-acoes-menu__icon--danger"><q-icon name="undo" size="16px" /></span></q-item-section>
                  <q-item-section>Devolver</q-item-section>
                  <q-item-section v-if="salvando" side><q-spinner size="16px" color="primary" /></q-item-section>
                </q-item>
              </agro-acoes-menu>
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>

    <q-dialog v-model="dialog" persistent>
      <q-card class="dialog">
        <q-card-section><h4 class="titulo">{{ somenteLeitura ? 'Visualizar cheque' : 'Novo cheque' }}</h4></q-card-section>
        <q-card-section>
          <q-form greedy class="agro-formulario" :class="{ 'agro-formulario--bloqueado': somenteLeitura }" @submit.prevent="salvar">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-4">
                <q-select
                  v-model="formulario.tipo"
                  outlined
                  emit-value
                  map-options
                  label="Tipo"
                  class="field-required"
                  :options="TipoChequeOpcoes"
                  :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-4">
                <q-input
                  v-model="formulario.numero"
                  outlined
                  label="Número"
                  class="field-required"
                  :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-4">
                <AgroMoneyInput
                  v-model="formulario.valor"
                  label="Valor"
                  class="field-required"
                  :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-4">
                <q-input v-model="formulario.banco" outlined label="Banco" class="field-required" :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-4">
                <q-input v-model="formulario.agencia" outlined label="Agência" class="field-required" :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-4">
                <q-input v-model="formulario.conta" outlined label="Conta" class="field-required" :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12 col-md-4">
                <q-input
                  v-model="formulario.bomPara"
                  outlined
                  type="date"
                  label="Bom para"
                  class="field-required"
                  :rules="[obrigatorio]" :readonly="somenteLeitura" />
              </div>
              <div class="col-12">
                <titulo-cheque-select
                  v-model="formulario.tituloId"
                  :tipo="formulario.tipo || null"
                  :readonly="somenteLeitura"
                />
              </div>
            </div>
            <div class="agro-form-actions">
              <template v-if="somenteLeitura">
                <agro-btn flat label="Fechar" descricao="Fechar" @click="dialog = false" />
              </template>
              <template v-else>
                <agro-btn flat label="Cancelar" descricao="Fechar" @click="dialog = false" />
                <agro-btn color="primary" unelevated label="Salvar" type="submit" :loading="salvando" />
              </template>
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
    <conta-bancaria-destino-dialog
      v-model="dialogCompensar"
      titulo="Compensar cheque"
      mensagem="Baixa o título vinculado ao cheque (forma Cheque) e movimenta a conta bancária: crédito para cheque recebido, débito para emitido."
      texto-confirmar="Compensar"
      rotulo-data="Data da compensação"
      :conta-opcoes="contaOpcoes"
      :loading="salvando"
      @confirmar="onCompensar"
      @atualizar-contas="carregarContas()"
    />
  </q-page>
</template>

<script setup lang="ts">
import { rotuloStatus, varianteStatus } from 'utils/status-badge';
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import ContaBancariaDestinoDialog from 'components/financeiro/ContaBancariaDestinoDialog.vue';
import TituloChequeSelect from 'components/financeiro/TituloChequeSelect.vue';
import { useCheques } from 'composables/useCheques';
import { useContasBancarias } from 'composables/useContasBancarias';
import {
  StatusCheque,
  StatusChequeOpcoes,
  TipoChequeOpcoes,
  type StatusChequeValor,
  type TipoChequeValor,
} from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { ChequeDto, ChequeFormModel } from 'types/dtos/financeiro-gestao.dto';
import { formatarData, formatarMoeda, formatarMoedaParaInput } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { onMounted, ref } from 'vue';


const { cheques, carregando, salvando, carregar, criar, depositar, compensar, devolver } =
  useCheques();
const { contaOpcoes, carregar: carregarContas } = useContasBancarias();

const dialog = ref(false);
const dialogCompensar = ref(false);
const chequeCompensar = ref<ChequeDto | null>(null);
const somenteLeitura = ref(false);
const filtroTipo = ref<TipoChequeValor | null>(null);
const filtroStatus = ref<StatusChequeValor | null>(null);
const formulario = ref<ChequeFormModel>(formVazio());

const colunas: QTableColumn<ChequeDto>[] = [
  { name: 'tipo', label: 'Tipo', field: 'tipo', align: 'left' },
  { name: 'numero', label: 'Número', field: 'numero', align: 'left' },
  { name: 'banco', label: 'Banco', field: 'banco', align: 'left' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
  { name: 'bomPara', label: 'Bom para', field: 'bomPara', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
];

function abrirCompensacao(cheque: ChequeDto): void {
  chequeCompensar.value = cheque;
  dialogCompensar.value = true;
}

async function onCompensar(payload: { contaBancariaId: string | null; data: string | null }): Promise<void> {
  if (!chequeCompensar.value) return;
  const ok = await compensar(chequeCompensar.value.id, {
    contaBancariaId: payload.contaBancariaId,
    dataCompensacao: payload.data,
  });
  if (ok) dialogCompensar.value = false;
}

async function aplicarFiltro(): Promise<void> {
  await carregar({
    tipo: filtroTipo.value ?? undefined,
    status: filtroStatus.value ?? undefined,
  });
}

async function salvar(): Promise<void> {
  const ok = await criar(formulario.value);
  if (ok) {
    dialog.value = false;
    await aplicarFiltro();
  }
}

function formVazio(): ChequeFormModel {
  return {
    tipo: '',
    numero: '',
    banco: '',
    agencia: '',
    conta: '',
    valor: '',
    bomPara: '',
    tituloId: '',
  };
}

function abrirDialog(): void {
  somenteLeitura.value = false;
  formulario.value = formVazio();
  dialog.value = true;
}

function abrirDialogVisualizar(item: ChequeDto): void {
  somenteLeitura.value = true;
  formulario.value = {
    tipo: item.tipo,
    numero: item.numero,
    banco: item.banco,
    agencia: item.agencia ?? '',
    conta: item.conta ?? '',
    valor: formatarMoedaParaInput(item.valor),
    bomPara: item.bomPara.slice(0, 10),
    tituloId: item.contaReceberId ?? item.contaPagarId ?? '',
  };
  dialog.value = true;
}

onMounted(() => {
  void carregarContas();
  void carregar();
});
</script>

<style scoped>
.dialog {
  min-width: min(560px, 94vw);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.acoes {
  white-space: nowrap;
}
</style>
