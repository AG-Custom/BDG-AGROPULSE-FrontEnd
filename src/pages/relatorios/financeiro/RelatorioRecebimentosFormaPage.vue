<template>
  <relatorio-page-shell
    titulo="Recebimentos por Forma"
    subtitulo="Baixas de contas a receber por forma de pagamento e compensação."
  >
    <recebimentos-forma-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import RecebimentosFormaTab from 'components/relatorios/financeiro/RecebimentosFormaTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
