<template>
  <q-table
    flat
    bordered
    :rows="grupos"
    :columns="colunas"
    :row-key="chaveGrupo"
    :loading="carregando"
    :rows-per-page-options="[10, 25, 50]"
  >
    <template #body="props">
      <q-tr :props="props">
        <q-td auto-width>
          <agro-icon-btn
            v-if="ehGrupoDeVenda(props.row)"
            :name="props.expand ? 'expand_less' : 'expand_more'"
            size="20px"
            :descricao="props.expand ? 'Ocultar parcelas' : 'Mostrar parcelas'"
            @click="props.expand = !props.expand"
          />
        </q-td>
        <q-td key="cliente" :props="props">{{ props.row.clienteNome ?? '—' }}</q-td>
        <q-td key="origem" :props="props">
          <router-link v-if="ehGrupoDeVenda(props.row)" :to="rotaVenda(props.row)" class="contas-receber-grupos__link">
            {{ descreverVendaReceber(props.row) }}
          </router-link>
          <span v-else>{{ descreverTitulo(props.row) }}</span>
        </q-td>
        <q-td key="parcelas" :props="props">
          {{ ehGrupoDeVenda(props.row) ? resumoParcelasVenda(props.row) : props.row.parcelas[0]?.parcela }}
        </q-td>
        <q-td key="vencimento" :props="props">{{ formatarData(vencimento(props.row)) }}</q-td>
        <q-td key="valor" :props="props" class="text-metric">{{ formatarMoeda(valor(props.row)) }}</q-td>
        <q-td key="saldo" :props="props" class="text-metric">{{ formatarMoeda(saldo(props.row)) }}</q-td>
        <q-td key="formaPagamento" :props="props">
          {{ props.row.formaPagamento ? rotuloFormaPagamento(props.row.formaPagamento) : 'Várias' }}
        </q-td>
        <q-td key="status" :props="props">
          <agro-badge :label="rotuloContaReceberStatus(status(props.row))" :variant="varianteContaReceberStatus(status(props.row))" />
        </q-td>
        <q-td key="acoes" :props="props">
          <contas-receber-grupo-acoes
            v-if="ehGrupoDeVenda(props.row)"
            :grupo="props.row"
            :pode-lancar="podeLancar"
            :cancelando="cancelando"
            @cancelar-parcelas="emit('cancelar-parcelas', props.row)"
          />
          <conta-receber-acoes-menu
            v-else-if="props.row.parcelas[0]"
            :conta="props.row.parcelas[0]"
            :pode-lancar="podeLancar"
            :pode-editar="podeEditar"
            :ocupado="ocupado"
            @acao="(acao) => emit('acao', acao, props.row.parcelas[0]!)"
          />
        </q-td>
      </q-tr>
      <q-tr v-if="ehGrupoDeVenda(props.row)" v-show="props.expand" :props="props" no-hover>
        <q-td colspan="100%" class="contas-receber-grupos__parcelas">
          <conta-receber-parcelas-tabela
            :parcelas="props.row.parcelas"
            :pode-lancar="podeLancar"
            :pode-editar="podeEditar"
            :ocupado="ocupado"
            @acao="(acao, conta) => emit('acao', acao, conta)"
          />
        </q-td>
      </q-tr>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import ContaReceberAcoesMenu from 'components/financeiro/ContaReceberAcoesMenu.vue';
import ContaReceberParcelasTabela from 'components/financeiro/ContaReceberParcelasTabela.vue';
import ContasReceberGrupoAcoes from 'components/financeiro/ContasReceberGrupoAcoes.vue';
import AgroBadge from 'components/ui/AgroBadge.vue';
import AgroIconBtn from 'components/ui/AgroIconBtn.vue';
import type { ContaReceberStatusValor } from 'constants/enums';
import type { QTableColumn } from 'quasar';
import type { ContaReceberDto, ContaReceberGrupoDto } from 'types/dtos/financeiro.dto';
import {
  descreverVendaReceber,
  ehGrupoDeVenda,
  resumoParcelasVenda,
  rotaVendaReceber,
  type AcaoContaReceber,
} from 'utils/contas-receber-venda';
import { formatarData, formatarMoeda } from 'utils/formatters';
import {
  rotuloContaReceberStatus,
  rotuloFormaPagamento,
  varianteContaReceberStatus,
} from 'utils/pedido-venda.helpers';

defineProps<{
  grupos: ContaReceberGrupoDto[];
  carregando: boolean;
  podeLancar: boolean;
  podeEditar: boolean;
  ocupado?: boolean;
  cancelando?: boolean;
}>();

const emit = defineEmits<{
  acao: [acao: AcaoContaReceber, conta: ContaReceberDto];
  'cancelar-parcelas': [grupo: ContaReceberGrupoDto];
}>();

const colunas: QTableColumn<ContaReceberGrupoDto>[] = [
  { name: 'expandir', label: '', field: 'vendaId', align: 'left' },
  { name: 'cliente', label: 'Cliente', field: 'clienteNome', align: 'left' },
  { name: 'origem', label: 'Origem', field: 'origem', align: 'left' },
  { name: 'parcelas', label: 'Parcelas', field: 'quantidadeParcelas', align: 'left' },
  { name: 'vencimento', label: 'Vencimento', field: 'proximoVencimento', align: 'left' },
  { name: 'valor', label: 'Valor', field: 'valorTotal', align: 'right' },
  { name: 'saldo', label: 'Saldo', field: 'saldo', align: 'right' },
  { name: 'formaPagamento', label: 'Forma', field: 'formaPagamento', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'acoes', label: 'Ações', field: 'vendaId', align: 'right' },
];

function primeira(grupo: ContaReceberGrupoDto): ContaReceberDto | undefined {
  return grupo.parcelas[0];
}

function chaveGrupo(grupo: ContaReceberGrupoDto): string {
  return grupo.vendaId ?? primeira(grupo)?.id ?? '';
}

function rotaVenda(grupo: ContaReceberGrupoDto) {
  return rotaVendaReceber(grupo);
}

function descreverTitulo(grupo: ContaReceberGrupoDto): string {
  return grupo.origem ? descreverVendaReceber(grupo) : (primeira(grupo)?.descricao ?? 'Título avulso');
}

function vencimento(grupo: ContaReceberGrupoDto): string | null {
  return ehGrupoDeVenda(grupo) ? (grupo.proximoVencimento ?? primeira(grupo)?.vencimento ?? null) : (primeira(grupo)?.vencimento ?? null);
}

function valor(grupo: ContaReceberGrupoDto): number {
  return ehGrupoDeVenda(grupo) ? grupo.valorTotal : (primeira(grupo)?.valor ?? 0);
}

function saldo(grupo: ContaReceberGrupoDto): number {
  return ehGrupoDeVenda(grupo) ? grupo.saldo : (primeira(grupo)?.saldo ?? 0);
}

function status(grupo: ContaReceberGrupoDto): ContaReceberStatusValor {
  return ehGrupoDeVenda(grupo) ? grupo.status : (primeira(grupo)?.status ?? grupo.status);
}
</script>

<style scoped>
.contas-receber-grupos__link {
  color: var(--color-text-link);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
}

.contas-receber-grupos__parcelas {
  background: var(--color-surface-sunken);
  padding: var(--spacing-3) var(--spacing-4);
}
</style>
