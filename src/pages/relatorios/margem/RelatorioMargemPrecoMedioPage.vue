<template>
  <relatorio-page-shell
    titulo="Preço Médio × Tabela × Reposição"
    subtitulo="Preço praticado, desconto sobre a tabela padrão e margem sobre o custo de reposição por produto."
  >
    <preco-medio-margem-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import PrecoMedioMargemTab from 'components/relatorios/margem/PrecoMedioMargemTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
