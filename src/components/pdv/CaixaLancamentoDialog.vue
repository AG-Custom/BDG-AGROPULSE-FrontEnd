<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="emit('update:modelValue', $event)">
    <q-card class="caixa-lancamento">
      <q-card-section>
        <h4 class="caixa-lancamento__titulo">{{ titulo }}</h4>
        <p v-if="descricao" class="caixa-lancamento__descricao">{{ descricao }}</p>
      </q-card-section>
      <q-card-section>
        <q-form greedy class="agro-formulario" @submit.prevent="confirmar">
          <agro-money-input v-model="valor" label="Valor" class="field-required" :rules="[obrigatorio]" autofocus />
          <q-input
            v-model="motivo"
            outlined
            label="Motivo"
            class="field-required"
            maxlength="500"
            :rules="[obrigatorio]"
          />
          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Fechar" @click="emit('update:modelValue', false)" />
            <agro-btn
              color="primary"
              unelevated
              :label="rotuloConfirmar"
              :descricao="rotuloConfirmar"
              type="submit"
              :loading="loading"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import type { LancamentoCaixaPayload } from 'types/dtos/caixa-pdv.dto';
import { parseMascaraMoeda } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { ref, watch } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  titulo: string;
  rotuloConfirmar: string;
  descricao?: string;
  loading?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  confirmar: [payload: LancamentoCaixaPayload];
}>();

const valor = ref('');
const motivo = ref('');

watch(
  () => props.modelValue,
  (aberto) => {
    if (aberto) {
      valor.value = '';
      motivo.value = '';
    }
  },
);

function confirmar(): void {
  emit('confirmar', { valor: parseMascaraMoeda(valor.value) ?? 0, motivo: motivo.value.trim() });
}
</script>

<style scoped>
.caixa-lancamento {
  width: min(420px, 92vw);
}
.caixa-lancamento__titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.caixa-lancamento__descricao {
  margin: var(--spacing-2) 0 0;
  color: var(--color-text-secondary);
}
</style>
