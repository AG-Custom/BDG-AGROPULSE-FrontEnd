<template>
  <q-dialog :model-value="modelValue" persistent @update:model-value="emit('update:modelValue', $event)">
    <q-card class="emitir-dialog">
      <q-card-section>
        <h3 class="emitir-dialog__titulo">Emitir boleto</h3>
        <p class="emitir-dialog__texto">Escolha a conta a receber com forma de pagamento Boleto que será cobrada.</p>
        <q-select
          v-model="contaReceberId"
          outlined
          emit-value
          map-options
          label="Conta a receber em aberto"
          :options="opcoes"
          :loading="carregando"
        />
      </q-card-section>
      <q-card-actions align="right">
        <agro-btn flat label="Cancelar" descricao="Cancelar emissão" @click="fechar" />
        <agro-btn
          color="primary"
          unelevated
          label="Emitir"
          descricao="Emitir boleto"
          :loading="salvando"
          :disable="!contaReceberId"
          @click="confirmar"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { useClientes } from 'composables/useClientes';
import { useContasReceber } from 'composables/useContasReceber';
import { ContaReceberStatus, FormaPagamento } from 'constants/enums';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { computed, ref, watch } from 'vue';

const props = defineProps<{ modelValue: boolean; salvando: boolean }>();
const emit = defineEmits<{
  'update:modelValue': [valor: boolean];
  emitir: [contaReceberId: string];
}>();

const { contas, carregando, carregar } = useContasReceber();
const { clientes, carregar: carregarClientes } = useClientes();
const contaReceberId = ref('');

const opcoes = computed(() =>
  contas.value
    .filter(
      (c) =>
        c.formaPagamento === FormaPagamento.Boleto &&
        (c.status === ContaReceberStatus.Aberta || c.status === ContaReceberStatus.ParcialmentePaga),
    )
    .map((c) => ({
      value: c.id,
      label: `${nomeCliente(c.clienteId)} — parcela ${c.parcela} — saldo ${formatarMoeda(c.saldo)} — venc. ${formatarData(c.vencimento)}`,
    })),
);

function nomeCliente(id: string): string {
  const cliente = clientes.value.find((c) => c.id === id);
  return cliente?.nomeFantasia || cliente?.nomeRazao || 'Cliente não identificado';
}

function fechar(): void {
  emit('update:modelValue', false);
}

function confirmar(): void {
  if (contaReceberId.value) emit('emitir', contaReceberId.value);
}

watch(
  () => props.modelValue,
  (aberto) => {
    if (!aberto) return;
    contaReceberId.value = '';
    void carregarClientes();
    void carregar();
  },
);
</script>

<style scoped>
.emitir-dialog {
  width: 100%;
  max-width: 520px;
}
.emitir-dialog__titulo {
  margin: 0 0 var(--spacing-2);
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
}
.emitir-dialog__texto {
  margin: 0 0 var(--spacing-4);
  color: var(--color-text-secondary);
}
</style>
