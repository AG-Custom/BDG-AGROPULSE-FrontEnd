<template>
  <relatorio-page-shell
    titulo="PIS e COFINS por Período"
    subtitulo="Débitos, créditos e saldo estimado por competência e CST."
  >
    <pis-cofins-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import PisCofinsTab from 'components/relatorios/fiscal/PisCofinsTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
