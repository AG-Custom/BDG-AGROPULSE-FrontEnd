<template>
  <relatorio-page-shell
    titulo="DIFAL e ICMS-ST"
    subtitulo="DIFAL e substituição tributária por competência e UF, nas entradas e saídas."
  >
    <difal-st-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import DifalStTab from 'components/relatorios/fiscal/DifalStTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
