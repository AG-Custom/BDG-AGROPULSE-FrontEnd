<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="emit('update:modelValue', $event)">
    <q-card class="fechar-caixa">
      <q-card-section>
        <h4 class="fechar-caixa__titulo">Fechar caixa</h4>
        <p class="fechar-caixa__descricao">
          Conte o dinheiro da gaveta e informe o valor. Dinheiro esperado:
          <strong>{{ formatarMoeda(esperado) }}</strong>
        </p>
      </q-card-section>
      <q-card-section>
        <q-form greedy class="agro-formulario" @submit.prevent="confirmar">
          <agro-money-input
            v-model="contado"
            label="Dinheiro contado"
            class="field-required"
            :rules="[obrigatorio]"
            autofocus
          />
          <p v-if="diferenca !== null && diferenca !== 0" class="fechar-caixa__diferenca">
            {{ diferenca > 0 ? 'Sobra' : 'Falta' }} de {{ formatarMoeda(Math.abs(diferenca)) }}
          </p>
          <q-input v-model="observacao" outlined label="Observação" type="textarea" autogrow maxlength="500" />
          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Fechar" @click="emit('update:modelValue', false)" />
            <agro-btn
              color="primary"
              unelevated
              label="Fechar caixa"
              descricao="Confirmar o fechamento do caixa"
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
import type { FecharCaixaPayload } from 'types/dtos/caixa-pdv.dto';
import { formatarMoeda, parseMascaraMoeda } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { computed, ref, watch } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  esperado: number;
  loading?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  confirmar: [payload: FecharCaixaPayload];
}>();

const contado = ref('');
const observacao = ref('');

const diferenca = computed(() => {
  const valor = parseMascaraMoeda(contado.value);
  return valor === null ? null : Math.round((valor - props.esperado) * 100) / 100;
});

watch(
  () => props.modelValue,
  (aberto) => {
    if (aberto) {
      contado.value = '';
      observacao.value = '';
    }
  },
);

function confirmar(): void {
  emit('confirmar', {
    saldoInformado: parseMascaraMoeda(contado.value) ?? 0,
    observacao: observacao.value.trim() || null,
  });
}
</script>

<style scoped>
.fechar-caixa {
  width: min(440px, 92vw);
}
.fechar-caixa__titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.fechar-caixa__descricao {
  margin: var(--spacing-2) 0 0;
  color: var(--color-text-secondary);
}
.fechar-caixa__diferenca {
  margin: 0 0 var(--spacing-3);
  color: var(--color-warning-700);
  font-weight: var(--font-weight-semibold);
}
</style>
