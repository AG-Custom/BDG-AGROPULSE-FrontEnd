<template>
  <relatorio-page-shell
    titulo="DRE por Centro de Custo"
    subtitulo="Receitas e despesas baixadas no mês, por centro de custo (regime de caixa)."
  >
    <dre-centro-custo-painel />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import DreCentroCustoPainel from 'components/relatorios/DreCentroCustoPainel.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
