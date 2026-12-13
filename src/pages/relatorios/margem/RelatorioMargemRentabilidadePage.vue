<template>
  <relatorio-page-shell
    titulo="Rentabilidade por Dimensão"
    subtitulo="Receita, CMV, lucro bruto e margem por produto, cliente, vendedor, unidade, categoria ou ano-safra."
  >
    <rentabilidade-margem-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import RentabilidadeMargemTab from 'components/relatorios/margem/RentabilidadeMargemTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
