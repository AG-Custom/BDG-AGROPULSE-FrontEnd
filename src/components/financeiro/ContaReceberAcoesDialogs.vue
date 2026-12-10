<template>
  <div>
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

    <historico-baixas-dialog v-model="dialogHistorico" tipo="receber" :titulo-id="contaSelecionada?.id ?? null" />

    <conta-receber-visualizar-dialog v-model="dialogVisualizar" :conta="contaSelecionada" />
  </div>
</template>

<script setup lang="ts">
import BaixaContaReceberDialog from 'components/financeiro/BaixaContaReceberDialog.vue';
import ContaReceberVisualizarDialog from 'components/financeiro/ContaReceberVisualizarDialog.vue';
import HistoricoBaixasDialog from 'components/financeiro/HistoricoBaixasDialog.vue';
import PixCobrancaDialog from 'components/financeiro/PixCobrancaDialog.vue';
import { useBoletos } from 'composables/useBoletos';
import { useCobrancaPix } from 'composables/useCobrancaPix';
import { useContasBancarias } from 'composables/useContasBancarias';
import { useContasReceber } from 'composables/useContasReceber';
import type { BaixarContaReceberPayload, ContaReceberDto } from 'types/dtos/financeiro.dto';
import type { AcaoContaReceber } from 'utils/contas-receber-venda';
import { computed, onMounted, ref } from 'vue';

const emit = defineEmits<{ alterado: [] }>();

function avisarAlteracao(): Promise<void> {
  emit('alterado');
  return Promise.resolve();
}

const { salvando, baixar, cancelar, estornarBaixa } = useContasReceber({ aoAlterar: avisarAlteracao });
const {
  cobranca: cobrancaPix,
  dialogAberto: dialogPix,
  gerando: gerandoPix,
  cancelando: cancelandoPix,
  gerarParaContaReceber,
  cancelar: cancelarPix,
  copiar: copiarPix,
} = useCobrancaPix(() => emit('alterado'));
const { salvando: emitindoBoleto, confirmarEmissao } = useBoletos({ aoAlterar: avisarAlteracao });
const { contaOpcoes, carregar: carregarContasBancarias } = useContasBancarias();

const contaSelecionada = ref<ContaReceberDto | null>(null);
const dialogBaixa = ref(false);
const dialogHistorico = ref(false);
const dialogVisualizar = ref(false);

const ocupado = computed(() => salvando.value || gerandoPix.value || emitindoBoleto.value);

async function onBaixar(payload: BaixarContaReceberPayload): Promise<void> {
  if (!contaSelecionada.value) return;
  if (await baixar(contaSelecionada.value.id, payload)) dialogBaixa.value = false;
}

function executar(acao: AcaoContaReceber, conta: ContaReceberDto): void {
  contaSelecionada.value = conta;
  const acoes: Record<AcaoContaReceber, () => unknown> = {
    visualizar: () => (dialogVisualizar.value = true),
    baixar: () => (dialogBaixa.value = true),
    historico: () => (dialogHistorico.value = true),
    pix: () => gerarParaContaReceber(conta.id),
    boleto: () => confirmarEmissao(conta.id),
    estornar: () => estornarBaixa(conta),
    cancelar: () => cancelar(conta),
  };
  void acoes[acao]();
}

defineExpose({ executar, ocupado });

onMounted(() => {
  void carregarContasBancarias();
});
</script>
