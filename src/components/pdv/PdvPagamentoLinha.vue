<template>
  <div class="row q-col-gutter-md pdv-pagamento-linha">
    <div class="col-12 col-md-4">
      <q-select
        v-model="pagamento.formaPagamento"
        outlined
        dense
        label="Forma"
        emit-value
        map-options
        :options="FormaPagamentoPdvOpcoes"
        :rules="[obrigatorio]"
      />
    </div>
    <div class="col-8 col-md-3">
      <AgroMoneyInput
        v-model="pagamento.valor"
        dense
        label="Valor"
        :rules="[obrigatorio]"
        @update:model-value="emit('valor-editado')"
      />
    </div>
    <div v-if="ehBoleto" class="col-12 col-md-3">
      <parcelas-boleto-input v-model="pagamento.numeroParcelas" />
    </div>
    <div class="col-4 col-md-2">
      <agro-btn
        flat
        round
        dense
        icon="delete"
        color="negative"
        descricao="Remover pagamento"
        :disable="!removivel"
        @click="emit('remover')"
      />
    </div>
    <div v-if="ehBoleto && semCliente" class="col-12 pdv-pagamento-linha__aviso">
      Boleto exige cliente cadastrado: selecione o cliente da venda.
    </div>
  </div>
</template>

<script setup lang="ts">
import ParcelasBoletoInput from 'components/financeiro/ParcelasBoletoInput.vue';
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import { FormaPagamento, FormaPagamentoPdvOpcoes } from 'constants/enums';
import type { PdvPagamentoFormModel } from 'types/dtos/pdv.dto';
import { obrigatorio } from 'utils/validators';
import { computed } from 'vue';

defineProps<{
  removivel: boolean;
  semCliente: boolean;
}>();

const emit = defineEmits<{
  'valor-editado': [];
  remover: [];
}>();

const pagamento = defineModel<PdvPagamentoFormModel>({ required: true });

const ehBoleto = computed(() => pagamento.value.formaPagamento === FormaPagamento.Boleto);
</script>

<style scoped>
.pdv-pagamento-linha__aviso {
  color: var(--color-error-500);
  font-size: var(--font-size-sm);
}
</style>
