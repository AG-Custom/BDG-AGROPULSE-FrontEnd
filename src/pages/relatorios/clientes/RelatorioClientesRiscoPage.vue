<template>
  <relatorio-page-shell
    titulo="Clientes em risco de perda"
    subtitulo="Clientes com queda de compra, sem compra ou sem visita recente."
  >
    <clientes-risco-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import ClientesRiscoTab from 'components/relatorios/clientes/ClientesRiscoTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
