<template>
  <div class="row q-col-gutter-sm">
    <div class="col-6">
      <q-input
        :model-value="vencimentoDe"
        outlined
        dense
        clearable
        type="date"
        label="Vencimento de"
        stack-label
        @update:model-value="atualizar('vencimentoDe', $event)"
      />
    </div>
    <div class="col-6">
      <q-input
        :model-value="vencimentoAte"
        outlined
        dense
        clearable
        type="date"
        label="Vencimento até"
        stack-label
        @update:model-value="atualizar('vencimentoAte', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FiltroVencimento } from 'types/dtos/financeiro.dto';

const props = defineProps<{
  vencimentoDe?: string;
  vencimentoAte?: string;
}>();

const emit = defineEmits<{
  'update:vencimentoDe': [value: string | undefined];
  'update:vencimentoAte': [value: string | undefined];
  alterado: [filtro: FiltroVencimento];
}>();

function atualizar(campo: keyof FiltroVencimento, valor: string | number | null): void {
  const texto = valor ? String(valor) : undefined;
  const filtro: FiltroVencimento = {
    vencimentoDe: props.vencimentoDe,
    vencimentoAte: props.vencimentoAte,
    [campo]: texto,
  };
  if (campo === 'vencimentoDe') emit('update:vencimentoDe', texto);
  else emit('update:vencimentoAte', texto);
  emit('alterado', filtro);
}
</script>
