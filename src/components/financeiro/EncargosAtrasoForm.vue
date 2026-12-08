<template>
  <q-form greedy class="agro-formulario" @submit.prevent="$emit('salvar')">
    <p class="descricao">
      Aplicados automaticamente na baixa de contas a receber em atraso quando juros e multa não são informados.
      A multa incide uma vez sobre o saldo; os juros são mensais, proporcionais aos dias de atraso.
    </p>
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6">
        <q-input
          :model-value="multa"
          outlined
          label="Multa por atraso"
          suffix="%"
          inputmode="decimal"
          :rules="[percentualValido]"
          @update:model-value="$emit('update:multa', String($event ?? ''))"
        />
      </div>
      <div class="col-12 col-md-6">
        <q-input
          :model-value="juros"
          outlined
          label="Juros de mora ao mês"
          suffix="%"
          inputmode="decimal"
          :rules="[percentualValido]"
          @update:model-value="$emit('update:juros', String($event ?? ''))"
        />
      </div>
    </div>
    <div class="agro-form-actions">
      <agro-btn
        color="primary"
        unelevated
        label="Salvar encargos"
        descricao="Salvar multa e juros de atraso"
        type="submit"
        :loading="salvando"
      />
    </div>
  </q-form>
</template>

<script setup lang="ts">
defineProps<{
  multa: string;
  juros: string;
  salvando?: boolean;
}>();

defineEmits<{
  'update:multa': [value: string];
  'update:juros': [value: string];
  salvar: [];
}>();

function percentualValido(valor: string): true | string {
  const texto = (valor ?? '').trim().replace(',', '.');
  if (!texto) return true;
  const numero = Number(texto);
  return (Number.isFinite(numero) && numero >= 0 && numero <= 100) || 'Informe um percentual entre 0 e 100.';
}
</script>

<style scoped>
.descricao {
  margin: 0 0 var(--spacing-4);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
</style>
