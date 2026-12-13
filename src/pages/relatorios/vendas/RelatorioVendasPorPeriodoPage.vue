<template>
  <relatorio-page-shell
    titulo="Vendas por Período"
    subtitulo="Pedidos faturados e vendas do PDV por dia, mês ou ano-safra."
  >
    <vendas-por-periodo-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import VendasPorPeriodoTab from 'components/relatorios/vendas/VendasPorPeriodoTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
