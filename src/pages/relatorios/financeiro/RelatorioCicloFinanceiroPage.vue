<template>
  <relatorio-page-shell
    titulo="Ciclo Financeiro"
    subtitulo="Prazos médios de recebimento, pagamento e estoque e o descasamento de caixa."
  >
    <ciclo-financeiro-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import CicloFinanceiroTab from 'components/relatorios/financeiro/CicloFinanceiroTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
