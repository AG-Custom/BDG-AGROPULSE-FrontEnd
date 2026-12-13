<template>
  <relatorio-page-shell
    titulo="Resultado de campanha por tabela de preço"
    subtitulo="Pedidos que usaram a tabela, com comparação do período anterior."
  >
    <campanha-tabela-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import CampanhaTabelaTab from 'components/relatorios/clientes/CampanhaTabelaTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
