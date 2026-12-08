<template>
  <q-select
    :model-value="modelValue || null"
    outlined
    emit-value
    map-options
    clearable
    :label="rotulo"
    :hint="dica"
    :options="opcoes"
    :loading="carregando"
    :disable="!tipo"
    :readonly="readonly"
    @update:model-value="$emit('update:modelValue', $event ?? '')"
  />
</template>

<script setup lang="ts">
import { useContasPagar } from 'composables/useContasPagar';
import { useContasReceber } from 'composables/useContasReceber';
import { ContaPagarStatus, ContaReceberStatus, TipoCheque, type TipoChequeValor } from 'constants/enums';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed, watch } from 'vue';

const props = defineProps<{
  modelValue: string;
  tipo: TipoChequeValor | null;
  readonly?: boolean;
}>();

defineEmits<{ 'update:modelValue': [value: string] }>();

const receber = useContasReceber();
const pagar = useContasPagar();

const recebido = computed(() => props.tipo === TipoCheque.Recebido);
const carregando = computed(() => receber.carregando.value || pagar.carregando.value);
const rotulo = computed(() => (recebido.value ? 'Conta a receber vinculada' : 'Conta a pagar vinculada'));
const dica = computed(() =>
  props.tipo ? 'Na compensação, o título vinculado é baixado.' : 'Escolha o tipo do cheque primeiro.',
);

const opcoes = computed(() =>
  recebido.value
    ? receber.contas.value.map((c) => ({
        value: c.id,
        label: `${c.clienteNome ?? 'Cliente'} — venc. ${formatarData(c.vencimento)} — saldo ${formatarMoeda(c.saldo)}`,
      }))
    : pagar.contas.value.map((c) => ({
        value: c.id,
        label: `${c.fornecedorNome ?? c.descricao ?? 'Fornecedor'} — venc. ${formatarData(c.vencimento)} — saldo ${formatarMoeda(c.saldo ?? c.valor)}`,
      })),
);

watch(
  () => props.tipo,
  async (tipo) => {
    if (!tipo) return;
    if (tipo === TipoCheque.Recebido) {
      const lista: typeof receber.contas.value = [];
      for (const status of [ContaReceberStatus.Aberta, ContaReceberStatus.ParcialmentePaga]) {
        await receber.carregar({ status });
        lista.push(...receber.contas.value);
      }
      receber.contas.value = lista;
      return;
    }
    const lista: typeof pagar.contas.value = [];
    for (const status of [ContaPagarStatus.Aberta, ContaPagarStatus.ParcialmentePaga]) {
      await pagar.carregar({ status });
      lista.push(...pagar.contas.value);
    }
    pagar.contas.value = lista;
  },
  { immediate: true },
);
</script>
