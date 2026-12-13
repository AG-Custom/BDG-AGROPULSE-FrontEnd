<template>
  <relatorio-page-shell
    titulo="Divergências de recebimento"
    subtitulo="Ocorrências registradas na conferência por fornecedor e tipo."
  >
    <divergencias-recebimento-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import DivergenciasRecebimentoTab from 'components/relatorios/compras/DivergenciasRecebimentoTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
