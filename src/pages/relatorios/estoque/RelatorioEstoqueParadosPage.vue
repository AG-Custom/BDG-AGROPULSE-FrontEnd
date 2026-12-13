<template>
  <relatorio-page-shell
    titulo="Produtos Parados"
    subtitulo="Produtos com saldo e sem saída há muito tempo, com o capital empatado."
  >
    <produtos-parados-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import ProdutosParadosTab from 'components/relatorios/estoque/ProdutosParadosTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
