<template>
  <agro-card>
    <div v-if="!caixa" class="caixa-painel caixa-painel--fechado">
      <div>
        <h3 class="caixa-painel__titulo">Caixa fechado</h3>
        <p class="caixa-painel__texto">Abra o caixa informando o dinheiro de troco na gaveta para começar a vender.</p>
      </div>
      <q-form class="caixa-painel__abrir" @submit.prevent="abrir">
        <agro-money-input v-model="saldoInicial" label="Saldo inicial (troco)" dense />
        <agro-btn
          color="primary"
          unelevated
          icon="lock_open"
          label="Abrir caixa"
          descricao="Abrir o caixa do PDV"
          type="submit"
          :loading="salvando"
        />
      </q-form>
    </div>

    <div v-else class="caixa-painel">
      <div class="caixa-painel__resumo">
        <metric-tile label="Dinheiro na gaveta" :value="formatarMoeda(caixa.saldoDinheiroEsperado)" icon="payments" accent />
        <metric-tile label="Vendas no caixa" :value="formatarMoeda(caixa.totalVendas)" icon="point_of_sale" />
        <metric-tile label="Quantidade de vendas" :value="caixa.quantidadeVendas" icon="receipt_long" />
        <metric-tile label="Aberto em" :value="formatarDataHora(caixa.sessao.abertaEm)" icon="schedule" />
      </div>
      <div class="caixa-painel__acoes">
        <agro-btn flat icon="add_circle" label="Suprimento" descricao="Colocar dinheiro no caixa" @click="dialogo = 'suprimento'" />
        <agro-btn flat icon="remove_circle" label="Sangria" descricao="Retirar dinheiro do caixa" @click="dialogo = 'sangria'" />
        <agro-btn
          color="negative"
          unelevated
          icon="lock"
          label="Fechar caixa"
          descricao="Conferir e fechar o caixa"
          @click="dialogo = 'fechar'"
        />
      </div>
    </div>

    <caixa-lancamento-dialog
      :model-value="dialogo === 'suprimento' || dialogo === 'sangria'"
      :titulo="dialogo === 'sangria' ? 'Sangria' : 'Suprimento'"
      :descricao="dialogo === 'sangria' ? 'Retirada de dinheiro do caixa.' : 'Reforço de dinheiro no caixa.'"
      :rotulo-confirmar="dialogo === 'sangria' ? 'Registrar sangria' : 'Registrar suprimento'"
      :loading="salvando"
      @update:model-value="fecharDialogo"
      @confirmar="lancar"
    />
    <fechar-caixa-dialog
      :model-value="dialogo === 'fechar'"
      :esperado="caixa?.saldoDinheiroEsperado ?? 0"
      :loading="salvando"
      @update:model-value="fecharDialogo"
      @confirmar="emit('fechar', $event)"
    />
  </agro-card>
</template>

<script setup lang="ts">
import AgroCard from 'components/ui/AgroCard.vue';
import AgroMoneyInput from 'components/ui/AgroMoneyInput.vue';
import MetricTile from 'components/ui/MetricTile.vue';
import CaixaLancamentoDialog from 'components/pdv/CaixaLancamentoDialog.vue';
import FecharCaixaDialog from 'components/pdv/FecharCaixaDialog.vue';
import type { FecharCaixaPayload, LancamentoCaixaPayload, ResumoCaixaDto } from 'types/dtos/caixa-pdv.dto';
import { formatarDataHora, formatarMoeda, parseMascaraMoeda } from 'utils/formatters';
import { ref, watch } from 'vue';

type Dialogo = 'suprimento' | 'sangria' | 'fechar' | null;

const props = defineProps<{
  caixa: ResumoCaixaDto | null;
  salvando: boolean;
}>();

const emit = defineEmits<{
  abrir: [saldoInicial: number];
  suprimento: [payload: LancamentoCaixaPayload];
  sangria: [payload: LancamentoCaixaPayload];
  fechar: [payload: FecharCaixaPayload];
}>();

const saldoInicial = ref('');
const dialogo = ref<Dialogo>(null);

watch(
  () => props.caixa,
  () => {
    dialogo.value = null;
  },
);

function fecharDialogo(aberto: boolean): void {
  if (!aberto) {
    dialogo.value = null;
  }
}

function abrir(): void {
  emit('abrir', parseMascaraMoeda(saldoInicial.value) ?? 0);
}

function lancar(payload: LancamentoCaixaPayload): void {
  if (dialogo.value === 'sangria') {
    emit('sangria', payload);
  } else {
    emit('suprimento', payload);
  }
}
</script>

<style scoped>
.caixa-painel {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}
.caixa-painel--fechado {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}
.caixa-painel__titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
}
.caixa-painel__texto {
  margin: var(--spacing-1) 0 0;
  color: var(--color-text-secondary);
}
.caixa-painel__abrir {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}
.caixa-painel__resumo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--spacing-3);
}
.caixa-painel__acoes {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--spacing-2);
}
</style>
