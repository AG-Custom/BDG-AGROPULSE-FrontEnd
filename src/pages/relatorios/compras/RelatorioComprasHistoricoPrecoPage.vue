<template>
  <relatorio-page-shell
    titulo="Histórico de preço de compra"
    subtitulo="Evolução do preço pago por produto em reais e em dólar (PTAX)."
  >
    <historico-preco-compra-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import HistoricoPrecoCompraTab from 'components/relatorios/compras/HistoricoPrecoCompraTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
