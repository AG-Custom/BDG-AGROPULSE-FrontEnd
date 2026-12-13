<template>
  <relatorio-page-shell
    titulo="Curva de Vencimentos"
    subtitulo="Concentração mensal de vencimentos e picos de safra."
  >
    <curva-vencimentos-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import CurvaVencimentosTab from 'components/relatorios/financeiro/CurvaVencimentosTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
