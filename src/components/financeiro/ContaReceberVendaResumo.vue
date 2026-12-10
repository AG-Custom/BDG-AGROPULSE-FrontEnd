<template>
  <div class="row q-col-gutter-md">
    <div v-for="tile in tiles" :key="tile.label" class="col-6 col-md-4 col-lg-2">
      <metric-tile :label="tile.label" :value="tile.valor" :icon="tile.icone" :trend="tile.detalhe" :accent="tile.destaque" />
    </div>
  </div>
</template>

<script setup lang="ts">
import MetricTile from 'components/ui/MetricTile.vue';
import type { ContaReceberGrupoDto } from 'types/dtos/financeiro.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { rotuloContaReceberStatus, rotuloFormaPagamento } from 'utils/pedido-venda.helpers';
import { computed } from 'vue';

const props = defineProps<{ venda: ContaReceberGrupoDto }>();

const tiles = computed(() => {
  const v = props.venda;
  return [
    {
      label: 'Parcelas',
      valor: v.quantidadeParcelas,
      icone: 'format_list_numbered',
      detalhe: v.formaPagamento ? rotuloFormaPagamento(v.formaPagamento) : undefined,
      destaque: false,
    },
    { label: 'Pagas', valor: v.parcelasPagas, icone: 'task_alt', detalhe: undefined, destaque: false },
    {
      label: 'Em aberto',
      valor: v.parcelasAbertas,
      icone: 'schedule',
      detalhe: v.parcelasVencidas > 0 ? `${v.parcelasVencidas} vencida(s)` : undefined,
      destaque: false,
    },
    {
      label: 'Valor da venda',
      valor: formatarMoeda(v.valorTotal),
      icone: 'payments',
      detalhe: rotuloContaReceberStatus(v.status),
      destaque: false,
    },
    { label: 'Recebido', valor: formatarMoeda(v.valorPago), icone: 'savings', detalhe: undefined, destaque: false },
    {
      label: 'Saldo',
      valor: formatarMoeda(v.saldo),
      icone: 'account_balance_wallet',
      detalhe: v.proximoVencimento ? `Próx. venc. ${formatarData(v.proximoVencimento)}` : undefined,
      destaque: true,
    },
  ];
});
</script>
