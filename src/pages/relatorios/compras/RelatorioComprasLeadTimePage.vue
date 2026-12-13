<template>
  <relatorio-page-shell
    titulo="Lead time de fornecedores"
    subtitulo="Prazo entre o pedido e o recebimento e pontualidade das entregas por fornecedor."
  >
    <lead-time-fornecedores-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import LeadTimeFornecedoresTab from 'components/relatorios/compras/LeadTimeFornecedoresTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
