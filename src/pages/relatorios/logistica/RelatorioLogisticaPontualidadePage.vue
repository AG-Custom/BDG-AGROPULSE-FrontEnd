<template>
  <relatorio-page-shell
    titulo="Pontualidade de Entregas"
    subtitulo="Romaneios entregues no prazo, com atraso e ainda em atraso, pela data prevista."
  >
    <pontualidade-entregas-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import PontualidadeEntregasTab from 'components/relatorios/logistica/PontualidadeEntregasTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
