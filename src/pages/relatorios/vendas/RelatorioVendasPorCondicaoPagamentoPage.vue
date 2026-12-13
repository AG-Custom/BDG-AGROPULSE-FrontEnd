<template>
  <relatorio-page-shell
    titulo="Vendas por Condição de Pagamento"
    subtitulo="Valor, participação e prazo médio por condição e forma de pagamento."
  >
    <vendas-por-condicao-pagamento-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import VendasPorCondicaoPagamentoTab from 'components/relatorios/vendas/VendasPorCondicaoPagamentoTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
