<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="$emit('update:modelValue', $event)">
    <q-card class="dialog">
      <q-card-section>
        <h4 class="titulo">Registrar baixa — conta a receber</h4>
      </q-card-section>
      <q-card-section>
        <q-form greedy class="agro-formulario" @submit.prevent="confirmar">
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6">
              <AgroMoneyInput
                v-model="form.valor"
                label="Valor total"
                class="field-required"
                :rules="[obrigatorio]"
              />
            </div>
            <div class="col-12 col-md-6">
              <q-input v-model="form.dataPagamento" outlined label="Data pagamento" type="date" />
            </div>
            <div class="col-12 col-md-4">
              <AgroMoneyInput v-model="form.juros" label="Juros" />
            </div>
            <div class="col-12 col-md-4">
              <AgroMoneyInput v-model="form.multa" label="Multa" />
            </div>
            <div class="col-12 col-md-4">
              <AgroMoneyInput v-model="form.desconto" label="Desconto" />
            </div>
            <div v-if="encargos && encargos.diasAtraso > 0" class="col-12">
              <div class="encargos-aviso">
                {{ encargos.diasAtraso }} dia(s) de atraso: multa {{ formatarMoeda(encargos.multa) }} e juros
                {{ formatarMoeda(encargos.juros) }} pela configuração financeira (total {{ formatarMoeda(encargos.saldoComEncargos) }}).
              </div>
            </div>
            <div class="col-12">
              <q-input v-model="form.observacao" outlined label="Observação" type="textarea" autogrow />
            </div>
          </div>

          <div class="formas-header">
            <h5 class="subtitulo">Formas de pagamento</h5>
            <agro-btn flat dense icon="add" label="Adicionar" descricao="Adicionar forma" @click="adicionarForma" />
          </div>

          <div v-for="(linha, index) in form.formas" :key="index" class="forma-linha row q-col-gutter-sm q-mb-sm">
            <div class="col-12 col-md-4">
              <q-select
                v-model="linha.formaPagamento"
                outlined
                dense
                emit-value
                map-options
                label="Forma"
                :options="FormaPagamentoOpcoes"
              />
            </div>
            <div class="col-12 col-md-3">
              <AgroMoneyInput v-model="linha.valor" dense label="Valor" />
            </div>
            <div class="col-12 col-md-4">
              <agro-select-cadastro
                v-model="linha.contaBancariaId"
                entidade="contaBancaria"
                dense
                clearable
                label="Conta"
                :options="contaOpcoes"
                @atualizar="emit('atualizarContas')"
              />
            </div>
            <div class="col-12 col-md-1 flex flex-center">
              <agro-btn
                flat
                round
                dense
                icon="delete"
                color="negative"
                descricao="Remover forma"
                :disable="form.formas.length <= 1"
                @click="removerForma(index)"
              />
            </div>
          </div>

          <div class="agro-form-actions">
            <agro-btn flat label="Cancelar" descricao="Fechar" @click="$emit('update:modelValue', false)" />
            <agro-btn
              color="primary"
              unelevated
              label="Registrar baixa"
              descricao="Confirmar registro da baixa"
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
import AgroSelectCadastro from 'components/ui/AgroSelectCadastro.vue';
import { useBaixasTitulo } from 'composables/useBaixasTitulo';
import { FormaPagamentoOpcoes, type FormaPagamentoValor } from 'constants/enums';
import type {
  BaixaContaReceberFormModel,
  BaixarContaReceberPayload,
  FormaBaixaReceberFormModel,
} from 'types/dtos/financeiro.dto';
import { formatarMoeda, formatarMoedaParaInput, parseMascaraMoeda } from 'utils/formatters';
import { obrigatorio } from 'utils/validators';
import { reactive, watch } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  valorSugerido?: number;
  contaId?: string | null;
  contaOpcoes: Array<{ label: string; value: string }>;
  loading?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  confirmar: [payload: BaixarContaReceberPayload];
  atualizarContas: [];
}>();

function formaVazia(): FormaBaixaReceberFormModel {
  return { formaPagamento: '', valor: '', contaBancariaId: '' };
}

const { encargos, calcularEncargos } = useBaixasTitulo();

const form = reactive<BaixaContaReceberFormModel>({
  valor: '',
  dataPagamento: '',
  juros: '',
  multa: '',
  desconto: '',
  observacao: '',
  formas: [formaVazia()],
});

watch(
  () => props.modelValue,
  (aberto) => {
    if (aberto) {
      form.valor = formatarMoedaParaInput(props.valorSugerido ?? null);
      form.dataPagamento = new Date().toISOString().slice(0, 10);
      form.juros = '';
      form.multa = '';
      form.desconto = '';
      form.observacao = '';
      form.formas = [
        {
          formaPagamento: '',
          valor: form.valor,
          contaBancariaId: '',
        },
      ];
      void sugerirEncargos();
    }
  },
);

watch(
  () => form.dataPagamento,
  (data, anterior) => {
    if (props.modelValue && anterior) void sugerirEncargos(data);
  },
);

async function sugerirEncargos(data?: string): Promise<void> {
  if (!props.contaId) {
    encargos.value = null;
    return;
  }
  const resultado = await calcularEncargos(props.contaId, data || undefined);
  if (!resultado) return;
  form.juros = formatarMoedaParaInput(resultado.juros);
  form.multa = formatarMoedaParaInput(resultado.multa);
  form.valor = formatarMoedaParaInput(resultado.saldoComEncargos);
  if (form.formas.length === 1) form.formas[0]!.valor = form.valor;
}

function adicionarForma(): void {
  form.formas.push(formaVazia());
}

function removerForma(index: number): void {
  if (form.formas.length > 1) {
    form.formas.splice(index, 1);
  }
}

function confirmar(): void {
  emit('confirmar', {
    valor: parseMascaraMoeda(form.valor) ?? undefined,
    dataPagamento: form.dataPagamento || null,
    juros: parseMascaraMoeda(form.juros) ?? 0,
    multa: parseMascaraMoeda(form.multa) ?? 0,
    desconto: parseMascaraMoeda(form.desconto) ?? 0,
    observacao: form.observacao.trim() || null,
    formas: form.formas
      .filter((f) => f.formaPagamento && f.valor)
      .map((f) => ({
        formaPagamento: f.formaPagamento as FormaPagamentoValor,
        valor: parseMascaraMoeda(f.valor) ?? 0,
        contaBancariaId: f.contaBancariaId || null,
      })),
  });
}
</script>

<style scoped>
.dialog {
  min-width: min(640px, 94vw);
}
.titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.subtitulo {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
.encargos-aviso {
  padding: var(--spacing-2) var(--spacing-3);
  border-radius: var(--radius-md);
  background: var(--color-warning-50);
  color: var(--color-warning-700);
  font-size: var(--font-size-sm);
}
.formas-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: var(--spacing-4) 0 var(--spacing-2);
}
</style>
