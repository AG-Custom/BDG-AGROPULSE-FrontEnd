<template>
  <div v-if="tiles.length > 0" class="row q-col-gutter-md">
    <div v-for="tile in tiles" :key="tile.label" class="col-6 col-md-4 col-lg-2">
      <metric-tile :label="tile.label" :value="tile.value" :icon="tile.icon" :accent="tile.accent" />
    </div>
  </div>
</template>

<script setup lang="ts">
import MetricTile from 'components/ui/MetricTile.vue';
import { useVerCustos } from 'composables/useVerCustos';
import type { DashboardKpisDto } from 'types/dtos/relatorio.dto';
import { formatarDecimal, formatarMoeda } from 'utils/formatters';
import { computed } from 'vue';

const props = defineProps<{ kpis: DashboardKpisDto }>();

const { verCustos } = useVerCustos();

interface Tile {
  label: string;
  value: string;
  icon: string;
  accent: boolean;
}

const tiles = computed<Tile[]>(() => {
  const d = props.kpis;
  const sufixo = d.acompanhandoVendedor ? ' do vendedor' : '';
  const proprio = d.somenteProprio && !d.acompanhandoVendedor;
  const lista: Tile[] = [];

  if (d.verVendas) {
    lista.push({
      label: proprio ? 'Meu faturamento' : `Faturamento${sufixo}`,
      value: formatarMoeda(d.faturamento ?? 0),
      icon: 'payments',
      accent: false,
    });
    if (verCustos.value && d.margemPercentual != null) {
      lista.push({
        label: 'Margem',
        value: `${formatarDecimal(d.margemPercentual)}%`,
        icon: 'trending_up',
        accent: false,
      });
    }
  }

  if (d.verFinanceiro) {
    lista.push(
      {
        label: 'Inadimplência',
        value: `${formatarDecimal(d.inadimplenciaPercentual ?? 0)}%`,
        icon: 'money_off',
        accent: true,
      },
      {
        label: 'A receber',
        value: formatarMoeda(d.totalAReceber ?? 0),
        icon: 'account_balance_wallet',
        accent: false,
      },
    );
  }

  if (d.verEstoque) {
    lista.push({
      label: 'Alertas de estoque',
      value: String(d.estoqueItensAbaixoMinimo ?? 0),
      icon: 'inventory_2',
      accent: false,
    });
  }

  if (d.verVendas) {
    lista.push({
      label: proprio ? 'Minha meta' : `Meta${sufixo}`,
      value:
        d.metaAtingimentoPercentual != null
          ? `${formatarDecimal(d.metaAtingimentoPercentual)}%`
          : '—',
      icon: 'flag',
      accent: false,
    });
  }

  return lista;
});
</script>
