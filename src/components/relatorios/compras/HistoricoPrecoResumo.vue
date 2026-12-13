<template>
  <div class="row q-col-gutter-md">
    <div class="col-6 col-md-2">
      <metric-tile label="Compras" icon="shopping_cart" :value="resumo.compras" />
    </div>
    <template v-if="verCustos">
      <div class="col-6 col-md-2">
        <metric-tile
          label="Preço médio (R$)"
          icon="payments"
          :value="formatarValorOpcional(resumo.precoMedioBrl, 4, 'R$ ')"
        />
      </div>
      <div class="col-6 col-md-2">
        <metric-tile
          label="Preço médio (US$)"
          icon="currency_exchange"
          :value="formatarValorOpcional(resumo.precoMedioUsd, 4, 'US$ ')"
        />
      </div>
      <div class="col-6 col-md-2">
        <metric-tile
          label="Variação em R$"
          icon="trending_up"
          :value="formatarVariacao(resumo.variacaoBrlPercentual)"
        />
      </div>
      <div class="col-6 col-md-2">
        <metric-tile
          label="Variação em US$"
          icon="trending_up"
          :value="formatarVariacao(resumo.variacaoUsdPercentual)"
        />
      </div>
    </template>
    <div class="col-6 col-md-2">
      <metric-tile label="Sem PTAX" icon="warning_amber" :value="resumo.comprasSemPtax" />
    </div>
  </div>
</template>

<script setup lang="ts">
import MetricTile from 'components/ui/MetricTile.vue';
import type { HistoricoPrecoResumoDto } from 'types/dtos/relatorios/compras.dto';
import { formatarValorOpcional, formatarVariacao } from 'utils/relatorios/compras';

defineProps<{ resumo: HistoricoPrecoResumoDto; verCustos: boolean }>();
</script>
