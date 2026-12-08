<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="$emit('update:modelValue', $event)">
    <q-card class="dialog">
      <q-card-section>
        <h4 class="titulo">{{ editando ? 'Editar lançamento recorrente' : 'Novo lançamento recorrente' }}</h4>
      </q-card-section>
      <q-card-section>
        <q-form greedy class="agro-formulario" @submit.prevent="$emit('salvar', form)">
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-8">
              <q-input v-model="form.descricao" outlined label="Descrição" class="field-required" maxlength="500" :rules="[obrigatorio]" />
            </div>
            <div class="col-12 col-md-4">
              <AgroMoneyInput v-model="form.valor" label="Valor" class="field-required" :rules="[obrigatorio]" />
            </div>
            <div class="col-12 col-md-4">
              <q-input
                v-model="form.diaVencimento"
                outlined
                type="number"
                min="1"
                max="31"
                label="Dia do vencimento"
                hint="Em meses curtos, vence no último dia"
                class="field-required"
                :rules="[obrigatorio, diaValido]"
              />
            </div>
            <div class="col-12 col-md-4">
              <q-input v-model="form.vigenciaInicio" outlined type="date" stack-label label="Vigente desde" class="field-required" :rules="[obrigatorio]" />
            </div>
            <div class="col-12 col-md-4">
              <q-input v-model="form.vigenciaFim" outlined type="date" stack-label clearable label="Vigente até" />
            </div>
            <div class="col-12 col-md-6">
              <q-select v-model="form.fornecedorId" outlined emit-value map-options clearable label="Fornecedor" :options="fornecedorOpcoes" />
            </div>
            <div class="col-12 col-md-6">
              <q-select v-model="form.centroCustoId" outlined emit-value map-options clearable label="Centro de custo" :options="centroOpcoes" />
            </div>
            <div class="col-12 col-md-6">
              <q-select v-model="form.formaPagamento" outlined emit-value map-options clearable label="Forma de pagamento" :options="FormaPagamentoOpcoes" />
            </div>
            <div class="col-12 col-md-6 flex items-center">
              <q-toggle v-model="form.custoFixo" label="Custo fixo" />
            </div>
          </div>
          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Fechar" @click="$emit('update:modelValue', false)" />
            <agro-btn color="primary" unelevated label="Salvar" descricao="Salvar lançamento recorrente" type="submit" :loading="loading" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import { FormaPagamentoOpcoes } from 'constants/enums';
import type { LancamentoRecorrenteDto, LancamentoRecorrenteFormModel } from 'types/dtos/financeiro.dto';
import { criarRecorrenteFormVazio, recorrenteParaForm } from 'utils/mappers/lancamento-recorrente.mapper';
import { obrigatorio } from 'utils/validators';
import { computed, ref, watch } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  lancamento: LancamentoRecorrenteDto | null;
  fornecedorOpcoes: Array<{ label: string; value: string }>;
  centroOpcoes: Array<{ label: string; value: string }>;
  loading?: boolean;
}>();

defineEmits<{
  'update:modelValue': [value: boolean];
  salvar: [form: LancamentoRecorrenteFormModel];
}>();

const form = ref<LancamentoRecorrenteFormModel>(criarRecorrenteFormVazio());
const editando = computed(() => !!props.lancamento);

watch(
  () => props.modelValue,
  (aberto) => {
    if (aberto) form.value = props.lancamento ? recorrenteParaForm(props.lancamento) : criarRecorrenteFormVazio();
  },
);

function diaValido(valor: string): true | string {
  const dia = Number(valor);
  return (Number.isInteger(dia) && dia >= 1 && dia <= 31) || 'Informe um dia entre 1 e 31.';
}
</script>

<style scoped>
.dialog {
  min-width: min(720px, 96vw);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
</style>
