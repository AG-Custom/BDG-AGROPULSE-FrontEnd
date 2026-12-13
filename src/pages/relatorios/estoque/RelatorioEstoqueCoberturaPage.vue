<template>
  <relatorio-page-shell
    titulo="Cobertura de Estoque"
    subtitulo="Quantos dias o saldo atual cobre o consumo do período, por produto."
  >
    <cobertura-estoque-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import CoberturaEstoqueTab from 'components/relatorios/estoque/CoberturaEstoqueTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
