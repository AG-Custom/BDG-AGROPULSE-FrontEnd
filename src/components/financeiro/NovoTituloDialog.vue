<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="emit('update:modelValue', $event)">
    <q-card class="novo-titulo">
      <q-card-section>
        <h4 class="novo-titulo__titulo">{{ ehPagar ? 'Nova conta a pagar' : 'Nova conta a receber' }}</h4>
        <p class="novo-titulo__aviso">
          {{ ehPagar
            ? 'Para despesas sem compra registrada: energia, diesel, arrendamento, tarifas.'
            : 'Para receitas que não vieram de pedido ou PDV.' }}
        </p>
      </q-card-section>
      <q-card-section>
        <q-form greedy class="agro-formulario" @submit.prevent="confirmar">
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <agro-select-cadastro
                v-model="form.pessoaId"
                :entidade="ehPagar ? 'fornecedor' : 'cliente'"
                :label="ehPagar ? 'Fornecedor (opcional)' : 'Cliente'"
                :class="{ 'field-required': !ehPagar }"
                :clearable="ehPagar"
                :options="pessoaOpcoes"
                :rules="ehPagar ? [] : [obrigatorio]"
                @atualizar="emit('atualizarPessoas')"
              />
            </div>
            <div class="col-12">
              <q-input
                v-model="form.descricao"
                outlined
                maxlength="500"
                :label="descricaoObrigatoria ? 'Descrição' : 'Descrição (opcional)'"
                :class="{ 'field-required': descricaoObrigatoria }"
                :rules="descricaoObrigatoria ? [obrigatorio] : []"
              />
            </div>
            <div class="col-12 col-md-6">
              <agro-money-input v-model="form.valor" label="Valor" class="field-required" :rules="[obrigatorio]" />
            </div>
            <div class="col-12 col-md-6">
              <q-input
                v-model="form.vencimento"
                outlined
                type="date"
                label="Vencimento"
                class="field-required"
                :rules="[obrigatorio]"
              />
            </div>
            <div class="col-12 col-md-6">
              <q-select
                v-model="form.formaPagamento"
                outlined
                emit-value
                map-options
                :clearable="ehPagar"
                :label="ehPagar ? 'Forma de pagamento (opcional)' : 'Forma de pagamento'"
                :class="{ 'field-required': !ehPagar }"
                :rules="ehPagar ? [] : [obrigatorio]"
                :options="FormaPagamentoOpcoes"
              />
            </div>
            <div class="col-12 col-md-6">
              <q-select
                v-model="form.centroCustoId"
                outlined
                emit-value
                map-options
                clearable
                label="Centro de custo (opcional)"
                :options="centroOpcoes"
              />
            </div>
          </div>
          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Fechar sem lançar" @click="emit('update:modelValue', false)" />
            <agro-btn color="primary" unelevated type="submit" label="Lançar" descricao="Criar o título" :loading="loading" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { FormaPagamentoOpcoes, type FormaPagamentoValor } from 'constants/enums';
import type { NovoTituloPayload } from 'types/dtos/financeiro.dto';
import { parseMascaraMoeda } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { computed, reactive, watch } from 'vue';

type Opcao = { label: string; value: string };

const props = defineProps<{
  modelValue: boolean;
  tipo: 'pagar' | 'receber';
  pessoaOpcoes: Opcao[];
  centroOpcoes: Opcao[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  confirmar: [payload: NovoTituloPayload];
  atualizarPessoas: [];
}>();

const form = reactive({
  pessoaId: '' as string | null,
  descricao: '',
  valor: '',
  vencimento: '',
  formaPagamento: null as FormaPagamentoValor | null,
  centroCustoId: null as string | null,
});

const ehPagar = computed(() => props.tipo === 'pagar');
const descricaoObrigatoria = computed(() => ehPagar.value && !form.pessoaId);

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    form.pessoaId = '';
    form.descricao = '';
    form.valor = '';
    form.vencimento = new Date().toISOString().slice(0, 10);
    form.formaPagamento = null;
    form.centroCustoId = null;
  },
);

function confirmar(): void {
  emit('confirmar', {
    pessoaId: form.pessoaId || null,
    descricao: form.descricao.trim() || null,
    valor: parseMascaraMoeda(form.valor) ?? 0,
    vencimento: form.vencimento,
    formaPagamento: form.formaPagamento,
    centroCustoId: form.centroCustoId,
  });
}
</script>

<style scoped>
.novo-titulo {
  min-width: min(560px, 94vw);
}
.novo-titulo__titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.novo-titulo__aviso {
  margin: var(--spacing-2) 0 0;
  color: var(--color-text-secondary);
}
</style>
