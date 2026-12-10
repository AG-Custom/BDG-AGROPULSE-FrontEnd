<template>
  <pedido-venda-previa-parcelas-card
    :previa="previa"
    :carregando="carregando"
    mensagem-vazia="Informe o valor e a quantidade de parcelas do boleto."
  />
</template>

<script setup lang="ts">
import PedidoVendaPreviaParcelasCard from 'components/pedidos-venda/PedidoVendaPreviaParcelasCard.vue';
import { usePreviaParcelas } from 'composables/usePreviaParcelas';
import { FormaPagamento, MAXIMO_PARCELAS_BOLETO } from 'constants/enums';
import { parseMascaraMoeda } from 'utils/formatters';
import { computed, watch } from 'vue';

const props = defineProps<{
  valor: string;
  numeroParcelas: string;
}>();

const { previa, carregando, simular, limpar } = usePreviaParcelas();

const entrada = computed(() => {
  const valorTotal = parseMascaraMoeda(props.valor) ?? 0;
  const parcelas = Number(props.numeroParcelas);

  if (!(valorTotal > 0) || !Number.isInteger(parcelas) || parcelas < 1 || parcelas > MAXIMO_PARCELAS_BOLETO) {
    return null;
  }

  return { formaPagamento: FormaPagamento.Boleto, valorTotal, numeroParcelas: parcelas };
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
