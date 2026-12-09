<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="$emit('update:modelValue', $event)">
    <q-card class="dialog">
      <q-card-section>
        <h4 class="titulo">Base de classificação do produto</h4>
        <p class="text-caption text-secondary">
          Umidade e impureza acima da base reduzem a quantidade líquida da entrega.
        </p>
      </q-card-section>
      <q-card-section>
        <q-form greedy class="agro-formulario" @submit.prevent="confirmar">
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6">
              <q-input
                v-model="form.umidadeBasePct"
                outlined
                label="Umidade base (%)"
                class="field-required"
                type="number"
                step="0.01"
                :rules="[obrigatorio]"
              />
            </div>
            <div class="col-12 col-md-6">
              <q-input
                v-model="form.impurezaBasePct"
                outlined
                label="Impureza base (%)"
                class="field-required"
                type="number"
                step="0.01"
                :rules="[obrigatorio]"
              />
            </div>
          </div>
          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Fechar" @click="$emit('update:modelValue', false)" />
            <agro-btn
              color="primary"
              unelevated
              label="Salvar"
              descricao="Salvar base de classificação"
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
import type { ClassificacaoGraoDto, SalvarClassificacaoGraoPayload } from 'types/dtos/contrato.dto';
import { obrigatorio } from 'utils/validators';
import { reactive, watch } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  classificacao: ClassificacaoGraoDto | null;
  loading?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  confirmar: [payload: SalvarClassificacaoGraoPayload];
}>();

const form = reactive({ umidadeBasePct: '14', impurezaBasePct: '1' });

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    form.umidadeBasePct = String(props.classificacao?.umidadeBasePct ?? 14);
    form.impurezaBasePct = String(props.classificacao?.impurezaBasePct ?? 1);
  },
);

function confirmar(): void {
  emit('confirmar', {
    umidadeBasePct: Number(form.umidadeBasePct),
    impurezaBasePct: Number(form.impurezaBasePct),
  });
}
</script>

<style scoped>
.dialog {
  max-width: 520px;
  width: 100%;
}

.titulo {
  margin: 0;
}
</style>
