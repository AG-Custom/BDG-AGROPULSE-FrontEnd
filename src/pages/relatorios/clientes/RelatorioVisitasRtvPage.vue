<template>
  <relatorio-page-shell
    titulo="Visitas planejadas x realizadas por RTV"
    subtitulo="Cumprimento da agenda de visitas por vendedor no período."
  >
    <visitas-rtv-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import VisitasRtvTab from 'components/relatorios/clientes/VisitasRtvTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
