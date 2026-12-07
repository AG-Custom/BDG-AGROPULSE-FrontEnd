<template>
  <q-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)">
    <q-card v-if="cobranca" class="pix-dialog">
      <q-card-section class="pix-dialog__corpo">
        <div class="pix-dialog__topo">
          <h3 class="pix-dialog__titulo">Pagamento via Pix</h3>
          <agro-badge :label="rotuloStatusPix(cobranca.status)" :variant="varianteStatusPix(cobranca.status)" />
        </div>
        <div class="pix-dialog__valor text-metric">{{ formatarMoeda(cobranca.valor) }}</div>

        <template v-if="ativa">
          <img v-if="qrCode" :src="qrCode" alt="QR Code Pix" class="pix-dialog__qr" />
          <p class="pix-dialog__texto">
            Válido até {{ formatarDataHora(cobranca.expiraEm) }}. O banco pode levar alguns minutos para confirmar;
            esta janela atualiza sozinha e a baixa é feita automaticamente mesmo se ela for fechada.
          </p>
        </template>

        <q-icon v-else-if="paga" name="check_circle" size="56px" class="pix-dialog__pago-icone" />

        <p v-else class="pix-dialog__texto">Este Pix não aceita mais pagamento. Gere um novo, se necessário.</p>

        <dl class="pix-dialog__dados">
          <template v-for="linha in detalhes" :key="linha.rotulo">
            <dt>{{ linha.rotulo }}</dt>
            <dd>{{ linha.valor }}</dd>
          </template>
        </dl>
      </q-card-section>

      <q-card-actions align="right">
        <agro-btn
          v-if="ativa && podeCancelar"
          flat
          color="negative"
          label="Cancelar Pix"
          descricao="Cancelar este QR Code no banco"
          :loading="cancelando"
          @click="emit('cancelar')"
        />
        <agro-btn
          v-if="ativa"
          flat
          icon="content_copy"
          label="Copiar código"
          descricao="Copiar Pix copia e cola"
          @click="emit('copiar')"
        />
        <agro-btn color="primary" unelevated label="Fechar" descricao="Fechar janela do Pix" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import QRCode from 'qrcode';
import AgroBadge from 'components/ui/AgroBadge.vue';
import { StatusCobrancaPix } from 'constants/enums';
import type { CobrancaPixDto } from 'types/dtos/financeiro-gestao.dto';
import { mascararDocumentoPagador, rotuloStatusPix, varianteStatusPix } from 'utils/cobranca-pix';
import { formatarData, formatarDataHora, formatarMoeda } from 'utils/formatters';
import { computed, ref, watch } from 'vue';

const props = defineProps<{
  modelValue: boolean;
  cobranca: CobrancaPixDto | null;
  podeCancelar?: boolean;
  cancelando?: boolean;
}>();
const emit = defineEmits<{
  'update:modelValue': [valor: boolean];
  copiar: [];
  cancelar: [];
}>();

const qrCode = ref('');
const ativa = computed(() => props.cobranca?.status === StatusCobrancaPix.Ativa);
const paga = computed(() => props.cobranca?.status === StatusCobrancaPix.Paga);

const detalhes = computed(() => {
  const c = props.cobranca;
  if (!c) return [];
  const linhas = [
    { rotulo: 'Identificador', valor: c.txid },
    { rotulo: 'Descrição', valor: c.descricao ?? '—' },
    { rotulo: 'Criado em', valor: formatarDataHora(c.criadaEm) },
  ];
  if (!paga.value) return linhas;
  return [
    ...linhas,
    { rotulo: 'Pago em', valor: c.pagoEm ? formatarDataHora(c.pagoEm) : formatarData(c.dataPagamento) },
    { rotulo: 'Valor pago', valor: formatarMoeda(c.valorPago ?? c.valor) },
    { rotulo: 'Pagador', valor: c.pagadorNome ?? '—' },
    { rotulo: 'CPF/CNPJ do pagador', valor: mascararDocumentoPagador(c.pagadorDocumento) },
    { rotulo: 'ID da transação', valor: c.endToEndId ?? '—' },
  ];
});

watch(
  () => props.cobranca?.copiaECola,
  async (codigo) => {
    qrCode.value = codigo ? await QRCode.toDataURL(codigo, { width: 240, margin: 1 }) : '';
  },
  { immediate: true },
);
</script>

<style scoped>
.pix-dialog {
  width: 100%;
  max-width: 420px;
}
.pix-dialog__corpo {
  display: grid;
  justify-items: center;
  gap: var(--spacing-3);
  text-align: center;
}
.pix-dialog__topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: var(--spacing-2);
}
.pix-dialog__titulo {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--font-size-md);
}
.pix-dialog__valor {
  font-size: var(--font-size-xl);
}
.pix-dialog__qr {
  width: 240px;
  height: 240px;
}
.pix-dialog__texto {
  margin: 0;
  color: var(--color-text-secondary);
}
.pix-dialog__dados {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--spacing-1) var(--spacing-3);
  width: 100%;
  margin: 0;
  font-size: var(--font-size-sm);
  text-align: left;
}
.pix-dialog__dados dt {
  color: var(--color-text-secondary);
}
.pix-dialog__dados dd {
  margin: 0;
  word-break: break-all;
}
.pix-dialog__pago-icone {
  color: var(--color-success-500);
}
</style>
