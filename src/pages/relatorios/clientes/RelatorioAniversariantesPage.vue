<template>
  <relatorio-page-shell
    titulo="Aniversariantes"
    subtitulo="Clientes que fazem aniversário no mês ou nos próximos dias."
  >
    <aniversariantes-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import AniversariantesTab from 'components/relatorios/clientes/AniversariantesTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
