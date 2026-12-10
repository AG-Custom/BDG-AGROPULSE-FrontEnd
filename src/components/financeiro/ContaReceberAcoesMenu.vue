<template>
  <agro-acoes-menu :mostrar-editar="false" :mostrar-status="false" @visualizar="emit('acao', 'visualizar')">
    <q-item
      v-for="acao in acoesVisiveis"
      :key="acao.id"
      v-close-popup
      clickable
      dense
      class="agro-acoes-menu__item"
      :disable="ocupado"
      @click="emit('acao', acao.id)"
    >
      <q-item-section avatar>
        <span class="agro-acoes-menu__icon" :class="acao.classe"><q-icon :name="acao.icone" size="16px" /></span>
      </q-item-section>
      <q-item-section>{{ acao.label }}</q-item-section>
    </q-item>
  </agro-acoes-menu>
</template>

<script setup lang="ts">
import AgroAcoesMenu from 'components/ui/AgroAcoesMenu.vue';
import { ContaReceberStatus, FormaPagamento } from 'constants/enums';
import type { ContaReceberDto } from 'types/dtos/financeiro.dto';
import type { AcaoContaReceber } from 'utils/contas-receber-venda';
import { computed } from 'vue';

const props = defineProps<{
  conta: ContaReceberDto;
  podeLancar: boolean;
  podeEditar: boolean;
  ocupado?: boolean;
}>();

const emit = defineEmits<{ acao: [acao: AcaoContaReceber] }>();

const emAberto = computed(
  () => props.conta.status === ContaReceberStatus.Aberta || props.conta.status === ContaReceberStatus.ParcialmentePaga,
);
const comBaixa = computed(
  () => props.conta.status === ContaReceberStatus.Paga || props.conta.status === ContaReceberStatus.ParcialmentePaga,
);

const acoesVisiveis = computed(() =>
  [
    { id: 'baixar' as const, label: 'Registrar baixa', icone: 'check_circle', classe: 'agro-acoes-menu__icon--success', visivel: emAberto.value },
    { id: 'historico' as const, label: 'Histórico de baixas', icone: 'history', classe: '', visivel: true },
    { id: 'pix' as const, label: 'Gerar Pix', icone: 'pix', classe: '', visivel: emAberto.value && props.conta.formaPagamento === FormaPagamento.Pix },
    {
      id: 'boleto' as const,
      label: 'Emitir boleto',
      icone: 'receipt',
      classe: '',
      visivel: props.podeEditar && emAberto.value && props.conta.formaPagamento === FormaPagamento.Boleto,
    },
    { id: 'estornar' as const, label: 'Estornar baixa', icone: 'undo', classe: '', visivel: props.podeLancar && comBaixa.value },
    { id: 'cancelar' as const, label: 'Cancelar', icone: 'cancel', classe: 'agro-acoes-menu__icon--danger', visivel: emAberto.value },
  ].filter((acao) => acao.visivel),
);
</script>
