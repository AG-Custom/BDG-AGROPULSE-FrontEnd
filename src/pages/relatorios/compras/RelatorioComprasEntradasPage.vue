<template>
  <relatorio-page-shell
    titulo="Entradas por CFOP e fornecedor"
    subtitulo="Notas fiscais de entrada escrituradas, agrupadas por CFOP e fornecedor."
  >
    <entradas-cfop-fornecedor-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import EntradasCfopFornecedorTab from 'components/relatorios/compras/EntradasCfopFornecedorTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
