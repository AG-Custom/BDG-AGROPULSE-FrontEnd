<template>
  <relatorio-page-shell
    titulo="Estoque Valorizado"
    subtitulo="Saldo por produto ou lote valorizado a CMP, reposição e preço de venda."
  >
    <estoque-valorizado-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import EstoqueValorizadoTab from 'components/relatorios/estoque/EstoqueValorizadoTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
