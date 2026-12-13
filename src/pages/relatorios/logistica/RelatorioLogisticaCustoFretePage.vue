<template>
  <relatorio-page-shell
    titulo="Custo de Frete"
    subtitulo="Custo logístico por rota, cliente ou veículo, com frete médio por entrega."
  >
    <custo-frete-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import CustoFreteTab from 'components/relatorios/logistica/CustoFreteTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
