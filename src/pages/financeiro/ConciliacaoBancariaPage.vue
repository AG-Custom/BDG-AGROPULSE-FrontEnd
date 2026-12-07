<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Conciliação bancária"
      subtitulo="Extrato do banco, sugestões de vínculo com títulos e proposta de lançamentos."
    />

    <section class="agro-section">
      <agro-card v-if="podeEditar" class="q-mb-md">
        <p class="aviso-conta">
          O extrato vem do Sicoob para a conta bancária definida em Financeiro › Configuração financeira.
        </p>
        <div class="row q-col-gutter-md items-end">
          <div class="col-6 col-md-3">
            <q-input v-model="dataInicio" outlined type="date" label="De" />
          </div>
          <div class="col-6 col-md-3">
            <q-input v-model="dataFim" outlined type="date" label="Até" />
          </div>
          <div class="col-12 col-md-6">
            <agro-btn
              color="primary"
              unelevated
              class="full-width"
              label="Importar extrato"
              descricao="Importar extrato do banco"
              :loading="salvando"
              :disable="!periodoValido"
              @click="onImportar"
            />
          </div>
        </div>
        <p v-if="dataInicio && dataFim && !periodoValido" class="aviso-periodo">
          Informe um período de no máximo 31 dias.
        </p>
      </agro-card>

      <div v-if="conciliacao" class="saldos q-mb-md">
        <metric-tile
          label="Saldo no Sicoob (na importação)"
          icon="account_balance"
          :value="conciliacao.saldoBanco == null ? '—' : formatarMoeda(conciliacao.saldoBanco)"
        />
        <metric-tile
          :label="contaDaConciliacao ? `Saldo no sistema — ${contaDaConciliacao.banco} ${contaDaConciliacao.conta}` : 'Saldo no sistema'"
          icon="savings"
          :value="contaDaConciliacao ? formatarMoeda(contaDaConciliacao.saldoAtual) : '—'"
        />
      </div>

      <agro-card>
        <template #header>
          <div class="header-acoes">
            <h3 class="secao-titulo">Lançamentos</h3>
            <q-select
              v-if="historico.length > 1"
              dense
              outlined
              emit-value
              map-options
              label="Importação"
              class="seletor-importacao"
              :model-value="conciliacao?.id"
              :options="opcoesImportacao"
              @update:model-value="selecionar"
            />
            <div v-if="conciliacao && podeEditar" class="header-acoes__botoes">
              <agro-btn
                flat
                icon="auto_fix_high"
                label="Buscar sugestões"
                descricao="Sugerir o título de cada lançamento pendente"
                :loading="salvando"
                @click="buscarSugestoes"
              />
              <agro-btn
                v-if="fortes.length > 0"
                flat
                icon="done_all"
                :label="`Vincular ${fortes.length} prováveis`"
                descricao="Vincular os lançamentos com sugestão provável"
                :loading="salvando"
                @click="confirmarFortes"
              />
              <agro-btn
                flat
                icon="auto_fix"
                label="Propor lançamentos"
                descricao="Gerar propostas para o restante"
                :loading="salvando"
                @click="propor"
              />
            </div>
          </div>
        </template>

        <agro-table-skeleton v-if="carregando && !conciliacao" :colunas="5" />
        <empty-state
          v-else-if="!conciliacao"
          titulo="Nenhuma conciliação"
          :descricao="podeEditar ? 'Importe o extrato de um período para iniciar.' : 'Ainda não há extrato importado.'"
          icon="sync_alt"
        />
        <q-table
          v-else
          flat
          bordered
          row-key="id"
          :rows="conciliacao.transacoes"
          :columns="colunas"
          :rows-per-page-options="[15, 30, 50]"
        >
          <template #body-cell-data="props">
            <q-td :props="props">{{ formatarData(props.row.data) }}</q-td>
          </template>
          <template #body-cell-valor="props">
            <q-td :props="props" class="text-metric">
              <span class="valor-transacao">
                <q-icon
                  name="check_circle"
                  size="16px"
                  :class="props.row.tipo === 'Debito' ? 'valor-transacao__icone--debito' : 'valor-transacao__icone--credito'"
                  :aria-label="props.row.tipo === 'Debito' ? 'Débito' : 'Crédito'"
                />
                {{ props.row.tipo === 'Debito' ? '-' : '' }}{{ formatarMoeda(props.row.valor) }}
              </span>
            </q-td>
          </template>
          <template #body-cell-situacao="props">
            <q-td :props="props">
              <agro-badge
                :label="rotuloSituacao(props.row)"
                :variant="varianteSituacao(props.row)"
              />
            </q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props" auto-width>
              <agro-btn
                v-if="props.row.conciliado && podeEditar"
                flat
                dense
                label="Desfazer vínculo"
                descricao="Desfazer o vínculo deste lançamento"
                :loading="salvando"
                @click="desvincular(props.row.id)"
              />
              <agro-btn
                v-if="!props.row.conciliado && podeEditar && props.row.tipo === 'Debito'"
                flat
                dense
                label="Lançar como despesa"
                descricao="Criar uma conta a pagar paga para este débito"
                @click="abrirDespesa(props.row)"
              />
              <agro-btn
                v-if="!props.row.conciliado && podeEditar && sugestoesDe(props.row.id).length > 0"
                flat
                dense
                color="primary"
                :label="`Ver sugestões (${sugestoesDe(props.row.id).length})`"
                descricao="Ver títulos sugeridos para este lançamento"
                @click="abrirSugestoes(props.row)"
              />
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>

    <lancar-despesa-extrato-dialog
      v-model="despesaAberta"
      :transacao="transacaoSelecionada"
      :salvando="salvando"
      @confirmar="onLancarDespesa"
    />

    <sugestoes-transacao-dialog
      v-model="dialogoAberto"
      :transacao="transacaoSelecionada"
      :sugestoes="transacaoSelecionada ? sugestoesDe(transacaoSelecionada.id) : []"
      :salvando="salvando"
      @vincular="onVincular"
    />
  </q-page>
</template>

<script setup lang="ts">
import LancarDespesaExtratoDialog from 'components/financeiro/LancarDespesaExtratoDialog.vue';
import SugestoesTransacaoDialog from 'components/financeiro/SugestoesTransacaoDialog.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import { useConciliacaoBancaria } from 'composables/useConciliacaoBancaria';
import { useContasBancarias } from 'composables/useContasBancarias';
import { usePermissao } from 'composables/usePermissao';
import { AreaAcesso } from 'constants/areas-acesso';
import { NivelAcesso } from 'constants/niveis-acesso';
import type { QTableColumn } from 'quasar';
import type { SugestaoConciliacaoDto, TransacaoBancariaDto } from 'types/dtos/financeiro-gestao.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed, onMounted, ref } from 'vue';

const {
  conciliacao,
  carregando,
  salvando,
  carregarUltima,
  importarExtrato,
  historico,
  selecionar,
  sugestoesPorTransacao,
  fortes,
  buscarSugestoes,
  vincular,
  desvincular,
  lancarDespesa,
  confirmarFortes,
  propor,
} = useConciliacaoBancaria();
const { contas, carregar: carregarContas } = useContasBancarias();

const { pode } = usePermissao();
const podeEditar = computed(() => pode(AreaAcesso.Financeiro, NivelAcesso.Editar));

const hoje = new Date();
const trintaDiasAtras = new Date(hoje.getTime() - 30 * 24 * 60 * 60 * 1000);
const dataInicio = ref(trintaDiasAtras.toISOString().slice(0, 10));
const dataFim = ref(hoje.toISOString().slice(0, 10));

const periodoValido = computed(() => {
  if (!dataInicio.value || !dataFim.value) return false;
  const dias = (Date.parse(dataFim.value) - Date.parse(dataInicio.value)) / 86_400_000;
  return dias >= 0 && dias <= 31;
});

const contaDaConciliacao = computed(() =>
  contas.value.find((c) => c.id === conciliacao.value?.contaBancariaId) ?? null,
);

const colunas: QTableColumn<TransacaoBancariaDto>[] = [
  { name: 'data', label: 'Data', field: 'data', align: 'left' },
  { name: 'descricao', label: 'Descrição', field: 'descricao', align: 'left' },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
  { name: 'situacao', label: 'Situação', field: 'conciliado', align: 'left' },
  { name: 'acoes', label: '', field: 'id', align: 'right' },
];

function rotuloSituacao(t: TransacaoBancariaDto): string {
  if (t.conciliado) return t.contaReceberId ? 'Conciliado (receber)' : 'Conciliado (pagar)';
  return t.propostaLancamento ? 'Proposta de lançamento' : 'Pendente';
}

function varianteSituacao(t: TransacaoBancariaDto): 'success' | 'info' | 'warning' {
  if (t.conciliado) return 'success';
  return t.propostaLancamento ? 'info' : 'warning';
}

const opcoesImportacao = computed(() =>
  historico.value.map((c) => ({
    value: c.id,
    label: `${formatarData(c.dataInicio)} a ${formatarData(c.dataFim)} — ${c.transacoes.filter((t) => !t.conciliado).length} pendente(s)`,
  })),
);

const dialogoAberto = ref(false);
const despesaAberta = ref(false);
const transacaoSelecionada = ref<TransacaoBancariaDto | null>(null);

function sugestoesDe(transacaoId: string): SugestaoConciliacaoDto[] {
  return sugestoesPorTransacao.value.get(transacaoId) ?? [];
}

function abrirSugestoes(transacao: TransacaoBancariaDto): void {
  transacaoSelecionada.value = transacao;
  dialogoAberto.value = true;
}

async function onVincular(sugestao: SugestaoConciliacaoDto): Promise<void> {
  if (!transacaoSelecionada.value) return;
  if (await vincular(transacaoSelecionada.value.id, sugestao)) dialogoAberto.value = false;
}

function abrirDespesa(transacao: TransacaoBancariaDto): void {
  transacaoSelecionada.value = transacao;
  despesaAberta.value = true;
}

async function onLancarDespesa(dados: { fornecedorId: string; descricao: string | null }): Promise<void> {
  if (!transacaoSelecionada.value) return;
  if (await lancarDespesa(transacaoSelecionada.value.id, dados)) despesaAberta.value = false;
}

async function onImportar(): Promise<void> {
  await importarExtrato({
    dataInicio: dataInicio.value,
    dataFim: dataFim.value,
  });
}

onMounted(() => {
  void carregarContas();
  void carregarUltima();
});
</script>

<style scoped>
.aviso-conta {
  margin: 0 0 var(--spacing-3);
  color: var(--color-text-secondary);
}
.saldos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--spacing-4);
}
.secao-titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
}
.header-acoes {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: var(--spacing-3);
}
.header-acoes__botoes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}
.seletor-importacao {
  min-width: 260px;
}
.valor-transacao {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
}
.valor-transacao__icone--credito {
  color: var(--color-success-500);
}
.valor-transacao__icone--debito {
  color: var(--color-error-500);
}
.aviso-periodo {
  margin: var(--spacing-3) 0 0;
  color: var(--color-text-secondary);
}
</style>
