<template>
  <q-page class="agro-page">
    <app-page-header
      titulo="Lançamentos recorrentes"
      subtitulo="Custos fixos que viram contas a pagar todo mês (aluguel, energia, arrendamento)."
    >
      <agro-btn
        v-if="podeEditar"
        color="primary"
        unelevated
        icon="add"
        label="Novo recorrente"
        descricao="Cadastrar lançamento recorrente"
        @click="abrir(null)"
      />
    </app-page-header>

    <section class="agro-section">
      <agro-card>
        <div v-if="podeEditar" class="agro-filter-bar q-mb-md row q-col-gutter-md items-center">
          <div class="col-6 col-md-2">
            <q-input v-model.number="mes" outlined dense type="number" min="1" max="12" label="Mês" />
          </div>
          <div class="col-6 col-md-2">
            <q-input v-model.number="ano" outlined dense type="number" label="Ano" />
          </div>
          <div class="col-12 col-md-4">
            <agro-btn
              unelevated
              color="primary"
              icon="event_repeat"
              label="Gerar contas do mês"
              descricao="Criar as contas a pagar do mês para os lançamentos ativos"
              :loading="salvando"
              @click="gerarMes(mes, ano)"
            />
          </div>
        </div>

        <agro-table-skeleton v-if="carregando && recorrentes.length === 0" :colunas="6" />
        <empty-state
          v-else-if="!carregando && recorrentes.length === 0"
          titulo="Nenhum lançamento recorrente"
          descricao="Cadastre despesas que se repetem todo mês para gerar as contas a pagar automaticamente."
          icon="event_repeat"
        />
        <q-table
          v-else
          flat
          bordered
          row-key="id"
          :rows="recorrentes"
          :columns="colunas"
          :loading="carregando"
          :rows-per-page-options="[10, 25, 50]"
        >
          <template #body-cell-valor="props">
            <q-td :props="props" class="text-metric">{{ formatarMoeda(props.row.valor) }}</q-td>
          </template>
          <template #body-cell-vigencia="props">
            <q-td :props="props">
              {{ formatarData(props.row.vigenciaInicio) }}{{ props.row.vigenciaFim ? ` a ${formatarData(props.row.vigenciaFim)}` : '' }}
            </q-td>
          </template>
          <template #body-cell-ativo="props">
            <q-td :props="props">
              <agro-badge :label="props.row.ativo ? 'Ativo' : 'Inativo'" :variant="props.row.ativo ? 'success' : 'default'" />
            </q-td>
          </template>
          <template #body-cell-acoes="props">
            <q-td :props="props">
              <agro-acoes-menu
                :mostrar-visualizar="false"
                :mostrar-editar="podeEditar"
                :mostrar-status="podeEditar"
                :ativo="props.row.ativo"
                @editar="abrir(props.row)"
                @desabilitar="alternarAtivo(props.row)"
                @ativar="alternarAtivo(props.row)"
              />
            </q-td>
          </template>
        </q-table>
      </agro-card>
    </section>

    <lancamento-recorrente-dialog
      v-model="dialog"
      :lancamento="selecionado"
      :fornecedor-opcoes="fornecedorOpcoes"
      :centro-opcoes="centroOpcoes"
      :loading="salvando"
      @salvar="onSalvar"
    />
  </q-page>
</template>

<script setup lang="ts">
import LancamentoRecorrenteDialog from 'components/financeiro/LancamentoRecorrenteDialog.vue';
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroCard from 'components/ui/AgroCard.vue';
import AgroTableSkeleton from 'components/ui/AgroTableSkeleton.vue';
import EmptyState from 'components/ui/EmptyState.vue';
import { useAuth } from 'composables/useAuth';
import { useCentrosCusto } from 'composables/useCentrosCusto';
import { useFornecedores } from 'composables/useFornecedores';
import { useLancamentosRecorrentes } from 'composables/useLancamentosRecorrentes';
import { Permissoes } from 'constants/permissoes';
import type { QTableColumn } from 'quasar';
import type { LancamentoRecorrenteDto, LancamentoRecorrenteFormModel } from 'types/dtos/financeiro.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed, onMounted, ref } from 'vue';

const { recorrentes, carregando, salvando, carregar, salvar, alternarAtivo, gerarMes } = useLancamentosRecorrentes();
const { fornecedores, carregar: carregarFornecedores } = useFornecedores();
const { centroOpcoes, carregar: carregarCentros } = useCentrosCusto();
const { possuiPermissao } = useAuth();
const podeEditar = computed(() => possuiPermissao(Permissoes.Financeiro.Editar));

const agora = new Date();
const mes = ref(agora.getMonth() + 1);
const ano = ref(agora.getFullYear());
const dialog = ref(false);
const selecionado = ref<LancamentoRecorrenteDto | null>(null);

const fornecedorOpcoes = computed(() => fornecedores.value.map((f) => ({ label: f.razaoSocial, value: f.id })));
const nomesFornecedor = computed(() => new Map(fornecedores.value.map((f) => [f.id, f.razaoSocial])));

const colunas: QTableColumn<LancamentoRecorrenteDto>[] = [
  { name: 'descricao', label: 'Descrição', field: 'descricao', align: 'left' },
  {
    name: 'fornecedor',
    label: 'Fornecedor',
    field: (r) => (r.fornecedorId ? (nomesFornecedor.value.get(r.fornecedorId) ?? '—') : '—'),
    align: 'left',
  },
  { name: 'valor', label: 'Valor', field: 'valor', align: 'right' },
  { name: 'diaVencimento', label: 'Dia venc.', field: 'diaVencimento', align: 'right' },
  { name: 'vigencia', label: 'Vigência', field: 'vigenciaInicio', align: 'left' },
  { name: 'ativo', label: 'Situação', field: 'ativo', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'id', align: 'right' },
];

function abrir(item: LancamentoRecorrenteDto | null): void {
  selecionado.value = item;
  dialog.value = true;
}

async function onSalvar(form: LancamentoRecorrenteFormModel): Promise<void> {
  const ok = await salvar(selecionado.value?.id ?? null, form);
  if (ok) dialog.value = false;
}

onMounted(() => {
  void carregar();
  void carregarFornecedores();
  void carregarCentros();
});
</script>
