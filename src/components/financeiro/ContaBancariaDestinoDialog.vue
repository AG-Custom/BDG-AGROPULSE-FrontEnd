<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="$emit('update:modelValue', $event)">
    <q-card class="dialog">
      <q-card-section>
        <h4 class="titulo">{{ titulo }}</h4>
        <p class="mensagem">{{ mensagem }}</p>
      </q-card-section>
      <q-card-section>
        <q-form greedy class="agro-formulario" @submit.prevent="confirmar">
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-7">
              <agro-select-cadastro
                v-model="contaBancariaId"
                entidade="contaBancaria"
                clearable
                label="Conta bancária"
                :class="{ 'field-required': obrigatoria }"
                :options="contaOpcoes"
                :rules="obrigatoria ? [obrigatorio] : []"
                @atualizar="$emit('atualizarContas')"
              />
            </div>
            <div class="col-12 col-md-5">
              <q-input v-model="data" outlined type="date" :label="rotuloData" stack-label />
            </div>
          </div>
          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Fechar" @click="$emit('update:modelValue', false)" />
            <agro-btn
              color="primary"
              unelevated
              :label="textoConfirmar"
              :descricao="textoConfirmar"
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
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { obrigatorio } from 'utils/validators';
import { ref, watch } from 'vue';
import { hojeIso } from 'utils/formatters';

const props = defineProps<{
  modelValue: boolean;
  titulo: string;
  mensagem: string;
  textoConfirmar: string;
  rotuloData: string;
  obrigatoria?: boolean;
  contaOpcoes: Array<{ label: string; value: string }>;
  loading?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  confirmar: [payload: { contaBancariaId: string | null; data: string | null }];
  atualizarContas: [];
}>();

const contaBancariaId = ref<string | null>(null);
const data = ref('');

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    contaBancariaId.value = null;
    data.value = hojeIso();
  },
);

function confirmar(): void {
  emit('confirmar', { contaBancariaId: contaBancariaId.value || null, data: data.value || null });
}
</script>

<style scoped>
.dialog {
  min-width: min(560px, 94vw);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.mensagem {
  margin: var(--spacing-2) 0 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
</style>
