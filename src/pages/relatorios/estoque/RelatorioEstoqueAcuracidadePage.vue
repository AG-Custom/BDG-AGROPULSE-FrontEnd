<template>
  <relatorio-page-shell
    titulo="Acuracidade de Inventário"
    subtitulo="Aderência entre contagem física e saldo do sistema nos inventários concluídos."
  >
    <acuracidade-inventario-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import AcuracidadeInventarioTab from 'components/relatorios/estoque/AcuracidadeInventarioTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
