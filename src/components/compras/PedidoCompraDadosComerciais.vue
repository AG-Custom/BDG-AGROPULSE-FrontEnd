<template>
  <div class="row q-col-gutter-md q-mb-md">
    <div class="col-12 col-md-3">
      <q-input
        :model-value="modelValue.previsaoEntrega"
        outlined
        type="date"
        label="Previsão de entrega"
        @update:model-value="atualizar('previsaoEntrega', $event ? String($event) : '')"
      />
    </div>
    <div class="col-12 col-md-5">
      <q-input
        :model-value="modelValue.condicaoPagamento"
        outlined
        maxlength="200"
        label="Condição de pagamento"
        hint="Ex.: 30/60 dias, à vista no boleto"
        @update:model-value="atualizar('condicaoPagamento', $event ? String($event) : '')"
      />
    </div>
    <div class="col-12 col-md-4">
      <q-select
        :model-value="modelValue.responsavelUsuarioId"
        outlined
        emit-value
        map-options
        clearable
        label="Comprador responsável"
        :options="responsavelOpcoes"
        @update:model-value="atualizar('responsavelUsuarioId', $event ?? null)"
      />
    </div>
    <div class="col-12 col-md-4">
      <q-select
        :model-value="modelValue.tipoFrete"
        outlined
        emit-value
        map-options
        clearable
        label="Frete"
        :options="TipoFretePedidoCompraOpcoes"
        @update:model-value="atualizar('tipoFrete', $event ?? null)"
      />
    </div>
    <div class="col-12 col-md-3">
      <agro-money-input
        :model-value="modelValue.valorFrete"
        label="Valor do frete"
        :disable="modelValue.tipoFrete !== 'Fob'"
        @update:model-value="atualizar('valorFrete', $event ?? '')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import { TipoFretePedidoCompraOpcoes } from 'constants/enums';
import type { TipoFretePedidoCompraValor } from 'types/dtos/compras.dto';

export interface DadosComerciaisForm {
  previsaoEntrega: string;
  condicaoPagamento: string;
  tipoFrete: TipoFretePedidoCompraValor | null;
  valorFrete: string;
  responsavelUsuarioId: string | null;
}

const props = defineProps<{
  modelValue: DadosComerciaisForm;
  responsavelOpcoes: { label: string; value: string }[];
}>();

const emit = defineEmits<{
  'update:modelValue': [valor: DadosComerciaisForm];
}>();

function atualizar<K extends keyof DadosComerciaisForm>(campo: K, valor: DadosComerciaisForm[K]): void {
  const proximo = { ...props.modelValue, [campo]: valor };
  if (campo === 'tipoFrete' && valor !== 'Fob') proximo.valorFrete = '';
  emit('update:modelValue', proximo);
}
</script>
