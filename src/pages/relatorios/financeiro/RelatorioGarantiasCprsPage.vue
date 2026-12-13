<template>
  <relatorio-page-shell
    titulo="Garantias e CPRs"
    subtitulo="Garantias de crédito e CPRs com prazo para vencer."
  >
    <garantias-cprs-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import GarantiasCprsTab from 'components/relatorios/financeiro/GarantiasCprsTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
