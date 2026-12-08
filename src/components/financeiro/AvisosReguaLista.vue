<template>
  <q-list separator dense>
    <q-item v-for="aviso in avisos" :key="aviso.id">
      <q-item-section>
        <q-item-label>{{ aviso.mensagem }}</q-item-label>
        <q-item-label caption>{{ rotuloEmail(aviso) }}</q-item-label>
      </q-item-section>
      <q-item-section side>
        <agro-badge :label="rotuloSituacao(aviso)" :variant="varianteSituacao(aviso)" />
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup lang="ts">
import AgroBadge from 'components/ui/AgroBadge.vue';
import type { AvisoCobrancaDto } from 'types/dtos/financeiro-gestao.dto';

defineProps<{ avisos: AvisoCobrancaDto[] }>();

function rotuloEmail(aviso: AvisoCobrancaDto): string {
  if (aviso.emailEnviadoEm) return `E-mail enviado para ${aviso.emailDestino}`;
  if (aviso.erroEnvioEmail) return aviso.erroEnvioEmail;
  return `Aviso interno: ${aviso.destinatarioTipo}`;
}

function rotuloSituacao(aviso: AvisoCobrancaDto): string {
  if (aviso.emailEnviadoEm) return 'E-mail enviado';
  if (aviso.erroEnvioEmail) return 'E-mail não enviado';
  return 'Interno';
}

function varianteSituacao(aviso: AvisoCobrancaDto): 'success' | 'error' | 'default' {
  if (aviso.emailEnviadoEm) return 'success';
  if (aviso.erroEnvioEmail) return 'error';
  return 'default';
}
</script>
