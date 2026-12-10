<template>
  <q-input
    v-model="quantidade"
    outlined
    type="number"
    min="1"
    :max="MAXIMO_PARCELAS_BOLETO"
    step="1"
    label="Quantidade de parcelas"
    class="field-required"
    aria-required="true"
    hint="Um boleto a cada 30 dias; o 1º vence em 30 dias"
    :rules="[obrigatorio, parcelasValidas]"
    :readonly="readonly"
  />
</template>

<script setup lang="ts">
import { MAXIMO_PARCELAS_BOLETO } from 'constants/enums';
import { obrigatorio } from 'utils/validators';

defineProps<{ readonly?: boolean }>();

const quantidade = defineModel<string>({ required: true });

function parcelasValidas(valor: string | number): true | string {
  const n = Number(valor);
  return (Number.isInteger(n) && n >= 1 && n <= MAXIMO_PARCELAS_BOLETO)
    || `Informe de 1 a ${MAXIMO_PARCELAS_BOLETO} parcelas`;
}
</script>
