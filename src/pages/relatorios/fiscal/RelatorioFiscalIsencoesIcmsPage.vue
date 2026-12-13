<template>
  <relatorio-page-shell
    titulo="Isenções e Reduções de Base de ICMS"
    subtitulo="Itens escriturados com isenção, não incidência, suspensão, diferimento ou redução de base."
  >
    <isencoes-icms-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import IsencoesIcmsTab from 'components/relatorios/fiscal/IsencoesIcmsTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
