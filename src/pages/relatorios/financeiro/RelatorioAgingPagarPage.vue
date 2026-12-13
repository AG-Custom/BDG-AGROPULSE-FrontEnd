<template>
  <relatorio-page-shell
    titulo="Aging de Contas a Pagar"
    subtitulo="Saldo em aberto por faixa de vencimento e por fornecedor."
  >
    <aging-pagar-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import AgingPagarTab from 'components/relatorios/financeiro/AgingPagarTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
