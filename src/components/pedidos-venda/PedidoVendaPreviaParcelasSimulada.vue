<template>
  <pedido-venda-previa-parcelas-card
    :previa="previa"
    :carregando="carregando"
    mensagem-vazia="Escolha a forma de pagamento e adicione itens para ver as parcelas."
  />
</template>

<script setup lang="ts">
import PedidoVendaPreviaParcelasCard from 'components/pedidos-venda/PedidoVendaPreviaParcelasCard.vue';
import { usePreviaParcelas } from 'composables/usePreviaParcelas';
import { FormaPagamento, MAXIMO_PARCELAS_BOLETO, type FormaPagamentoValor } from 'constants/enums';
import type { PedidoVendaItemFormModel } from 'types/dtos/pedido-venda.dto';
import { totalPedidoPreview } from 'utils/mappers/pedido-venda.mapper';
import { computed, watch } from 'vue';

const props = defineProps<{
  formaPagamento: FormaPagamentoValor | '';
  numeroParcelas: string;
  itens: PedidoVendaItemFormModel[];
}>();

const { previa, carregando, simular, limpar } = usePreviaParcelas();

const entrada = computed(() => {
  const valorTotal = Math.round(totalPedidoPreview(props.itens) * 100) / 100;
  const parcelas = Number(props.numeroParcelas);
  const ehBoleto = props.formaPagamento === FormaPagamento.Boleto;

  if (!props.formaPagamento || !(valorTotal > 0)) {
    return null;
  }

  if (ehBoleto && !(Number.isInteger(parcelas) && parcelas >= 1 && parcelas <= MAXIMO_PARCELAS_BOLETO)) {
    return null;
  }

  return {
    formaPagamento: props.formaPagamento,
    valorTotal,
    numeroParcelas: ehBoleto ? parcelas : null,
  };
});

watch(
  () => JSON.stringify(entrada.value),
  () => {
    if (entrada.value) {
      simular(entrada.value);
    } else {
      limpar();
    }
  },
  { immediate: true },
);
</script>
