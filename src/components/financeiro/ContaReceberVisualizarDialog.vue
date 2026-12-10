<template>
  <q-dialog v-model="aberto">
    <q-card class="conta-receber-visualizar">
      <q-card-section>
        <h4 class="conta-receber-visualizar__titulo">Visualizar conta a receber</h4>
      </q-card-section>
      <q-card-section v-if="conta">
        <q-form class="agro-formulario agro-formulario--bloqueado">
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6">
              <q-input :model-value="conta.clienteNome ?? ''" outlined label="Cliente" readonly />
            </div>
            <div class="col-12 col-md-3">
              <q-input :model-value="String(conta.parcela)" outlined label="Parcela" readonly />
            </div>
            <div class="col-12 col-md-3">
              <q-input :model-value="formatarData(conta.vencimento)" outlined label="Vencimento" readonly />
            </div>
            <div class="col-12 col-md-4">
              <q-input :model-value="formatarMoeda(conta.valor)" outlined label="Valor" readonly input-class="text-metric" />
            </div>
            <div class="col-12 col-md-4">
              <q-input :model-value="rotuloFormaPagamento(conta.formaPagamento)" outlined label="Forma de pagamento" readonly />
            </div>
            <div class="col-12 col-md-4">
              <q-input :model-value="rotuloContaReceberStatus(conta.status)" outlined label="Status" readonly />
            </div>
            <div v-if="conta.descricao" class="col-12">
              <q-input :model-value="conta.descricao" outlined label="Descrição" readonly />
            </div>
          </div>
          <div class="agro-form-actions">
            <agro-btn flat label="Fechar" descricao="Fechar" @click="aberto = false" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import type { ContaReceberDto } from 'types/dtos/financeiro.dto';
import { formatarData, formatarMoeda } from 'utils/formatters';
import { rotuloContaReceberStatus, rotuloFormaPagamento } from 'utils/pedido-venda.helpers';

const aberto = defineModel<boolean>({ required: true });

defineProps<{ conta: ContaReceberDto | null }>();
</script>

<style scoped>
.conta-receber-visualizar {
  min-width: min(560px, 94vw);
}

.conta-receber-visualizar__titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
</style>
