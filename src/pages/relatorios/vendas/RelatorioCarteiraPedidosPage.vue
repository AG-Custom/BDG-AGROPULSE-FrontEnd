<template>
  <relatorio-page-shell
    titulo="Carteira de Pedidos a Entregar"
    subtitulo="Pedidos aprovados ou faturados ainda não entregues, por idade."
  >
    <carteira-pedidos-tab />
  </relatorio-page-shell>
</template>

<script setup lang="ts">
import CarteiraPedidosTab from 'components/relatorios/vendas/CarteiraPedidosTab.vue';
import RelatorioPageShell from 'components/relatorios/RelatorioPageShell.vue';
</script>
