<template>
  <div class="boleto-acoes">
    <agro-btn
      v-if="registrado && podeEditar"
      flat
      dense
      icon="sync"
      label="Atualizar"
      descricao="Consultar situação no banco"
      :disable="salvando"
      @click="emit('sincronizar')"
    />
    <agro-btn
      v-if="temPdf"
      flat
      dense
      icon="picture_as_pdf"
      label="PDF"
      descricao="Baixar PDF do boleto"
      :disable="salvando"
      @click="emit('pdf')"
    />
    <agro-btn
      v-if="boleto.pixCopiaECola"
      flat
      dense
      icon="pix"
      label="Pix"
      descricao="Copiar Pix copia e cola"
      @click="emit('copiar', boleto.pixCopiaECola, 'Pix copia e cola')"
    />
    <agro-btn
      v-if="boleto.linhaDigitavel"
      flat
      dense
      icon="content_copy"
      label="Linha"
      descricao="Copiar linha digitável"
      @click="emit('copiar', boleto.linhaDigitavel, 'Linha digitável')"
    />
    <agro-btn
      v-if="enviavel && podeEditar"
      flat
      dense
      icon="mail"
      :label="boleto.emailEnviadoEm ? 'Reenviar' : 'E-mail'"
      :descricao="descreverEnvioEmail(boleto)"
      :color="boleto.erroEnvioEmail && !boleto.emailEnviadoEm ? 'warning' : undefined"
      :disable="salvando"
      @click="emit('email')"
    />
    <agro-btn
      v-if="registrado && podeEditar"
      flat
      dense
      color="negative"
      icon="block"
      label="Cancelar boleto"
      descricao="Cancelar boleto no banco"
      :disable="salvando"
      @click="emit('baixar')"
    />
  </div>
</template>

<script setup lang="ts">
import { StatusBoleto } from 'constants/enums';
import type { BoletoDto } from 'types/dtos/financeiro-gestao.dto';
import { descreverEnvioEmail } from 'utils/envio-email-cliente';
import { computed } from 'vue';

const props = defineProps<{ boleto: BoletoDto; salvando: boolean; podeEditar: boolean }>();
const emit = defineEmits<{
  sincronizar: [];
  baixar: [];
  pdf: [];
  email: [];
  copiar: [texto: string, descricao: string];
}>();

const temPdf = computed(
  () => props.boleto.provedor === 'Sicoob' && props.boleto.status !== StatusBoleto.Cancelado,
);

const enviavel = computed(() => props.boleto.status === StatusBoleto.Registrado);

const registrado = computed(
  () =>
    props.boleto.status === StatusBoleto.Registrado || props.boleto.status === StatusBoleto.Gerado,
);
</script>

<style scoped>
.boleto-acoes {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--spacing-1);
}
</style>
