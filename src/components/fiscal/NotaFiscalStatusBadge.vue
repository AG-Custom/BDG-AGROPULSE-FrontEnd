<template>
  <agro-badge :label="rotulo" :variant="variant" />
</template>

<script setup lang="ts">
import { varianteStatus } from 'utils/status-badge';
import AgroBadge from 'components/ui/AgroBadge.vue';
import {
  StatusNotaFiscal,
  StatusNotaFiscalOpcoes,
  type StatusNotaFiscalValor,
} from 'constants/enums';
import { computed } from 'vue';

const props = defineProps<{
  valor: string;
}>();

const rotulo = computed(
  () => StatusNotaFiscalOpcoes.find((item) => item.value === props.valor)?.label ?? props.valor,
);

const variant = computed(() => varianteStatus(props.valor));
</script>
