<template>
  <q-form greedy class="agro-formulario" @submit.prevent="emit('salvar', certificado)">
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6">
        <q-toggle v-model="modelo.sicoobHabilitado" color="primary" label="Integração Sicoob habilitada" />
      </div>
      <div class="col-12 col-md-6">
        <q-toggle
          v-model="modelo.sicoobHomologacao"
          color="primary"
          label="Ambiente de testes (sandbox)"
        />
      </div>
      <div class="col-12 col-md-6">
        <q-input v-model="modelo.sicoobClientId" outlined label="Client ID" />
      </div>
      <div class="col-12 col-md-6">
        <q-input
          v-if="modelo.sicoobHomologacao"
          v-model="modelo.sicoobToken"
          outlined
          type="password"
          autocomplete="new-password"
          label="Token do sandbox"
          :hint="possuiToken ? 'Token já cadastrado — informe para substituir' : undefined"
        />
        <q-file
          v-else
          v-model="certificado"
          outlined
          accept=".pfx,.p12"
          label="Certificado digital (.pfx)"
          :hint="hintCertificado"
        />
      </div>
      <div v-if="!modelo.sicoobHomologacao" class="col-12 col-md-6">
        <q-input
          v-model="modelo.sicoobCertificadoSenha"
          outlined
          type="password"
          autocomplete="new-password"
          label="Senha do certificado"
        />
      </div>
      <div class="col-12 col-md-6">
        <q-input
          v-model="modelo.sicoobNumeroCliente"
          outlined
          label="Número do cliente"
          inputmode="numeric"
          hint="Código de beneficiário na cooperativa. Obrigatório só para boletos"
        />
      </div>
      <div class="col-12 col-md-6">
        <q-input v-model="modelo.sicoobNumeroContaCorrente" outlined label="Conta corrente" inputmode="numeric" />
      </div>
      <div class="col-12 col-md-6">
        <q-input v-model="modelo.sicoobChavePix" outlined label="Chave Pix (opcional)" />
      </div>
      <div class="col-12 col-md-6">
        <q-select
          v-model="modelo.sicoobContaBancariaId"
          outlined
          emit-value
          map-options
          clearable
          label="Conta bancária do Sicoob no sistema"
          hint="Usada no extrato e nas baixas automáticas de boletos"
          :options="contaOpcoes"
        />
      </div>
    </div>
    <div class="agro-form-actions">
      <agro-btn
        color="primary"
        unelevated
        type="submit"
        label="Salvar configuração"
        descricao="Salvar configuração financeira"
        :loading="salvando"
      />
    </div>
  </q-form>
</template>

<script setup lang="ts">
import type { ConfiguracaoFinanceiraFormModel } from 'types/dtos/financeiro-gestao.dto';
import { formatarData } from 'utils/formatters';
import { computed, ref } from 'vue';

const props = defineProps<{
  salvando: boolean;
  possuiToken: boolean;
  possuiCertificado: boolean;
  contaOpcoes: { label: string; value: string }[];
  certificadoValidoAte: string | null;
}>();
const emit = defineEmits<{ salvar: [certificado: File | null] }>();
const modelo = defineModel<ConfiguracaoFinanceiraFormModel>({ required: true });

const certificado = ref<File | null>(null);

const hintCertificado = computed(() => {
  if (!props.possuiCertificado) return undefined;
  const validade = props.certificadoValidoAte ? ` (válido até ${formatarData(props.certificadoValidoAte)})` : '';
  return `Certificado já cadastrado${validade} — envie outro para substituir`;
});
</script>
