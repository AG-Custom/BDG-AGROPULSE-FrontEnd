<template>
  <div class="metricas">
    <metric-tile
      label="No prazo"
      icon="verified"
      accent
      :value="percentualOuTraco(relatorio.percentualNoPrazo)"
    />
    <metric-tile label="Previstas" icon="event" :value="relatorio.previstas" />
    <metric-tile label="Entregues no prazo" icon="check_circle" :value="relatorio.entreguesNoPrazo" />
    <metric-tile label="Entregues com atraso" icon="schedule" :value="relatorio.entreguesComAtraso" />
    <metric-tile label="Em atraso" icon="warning_amber" :value="relatorio.emAtraso" />
    <metric-tile
      label="Atraso médio"
      icon="hourglass_bottom"
      :value="
        relatorio.atrasoMedioDias === null ? '—' : `${formatarDecimal(relatorio.atrasoMedioDias, 1)} dias`
      "
    />
    <metric-tile label="Pedidos expedidos" icon="outbox" :value="relatorio.pedidosExpedidos" />
    <metric-tile label="Pedidos entregues" icon="inventory" :value="relatorio.pedidosEntregues" />
  </div>
</template>

<script setup lang="ts">
import MetricTile from 'components/ui/MetricTile.vue';
import type { PontualidadeEntregasDto } from 'types/dtos/relatorios/logistica.dto';
import { formatarDecimal } from 'utils/formatters';
import { percentualOuTraco } from 'utils/relatorios/logistica';

defineProps<{ relatorio: PontualidadeEntregasDto }>();
</script>

<style scoped>
.metricas {
  display: grid;
  gap: var(--spacing-4);
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  margin-bottom: var(--spacing-5);
}
</style>
